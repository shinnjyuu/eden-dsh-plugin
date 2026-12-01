import { setTimeout as delay } from 'node:timers/promises';
import { createConnections } from './connection.js';
import { JenkinsClient, JenkinsError, positiveInteger, validateParameters } from './jenkins.js';

const name = 'jenkins-panel';
const inject = ['webServer', 'credentials', 'commands', 'tools', 'approval'];
const routePath = '/jenkins-api';
const maxRequestBytes = 64 * 1024;
const receiptLifetime = 15 * 60 * 1000;

async function readRequest(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.byteLength;
    if (size > maxRequestBytes) {
      req.resume();
      throw new JenkinsError('bad-request', 'Jenkins 请求体过大');
    }
    chunks.push(chunk);
  }
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch {
    throw new JenkinsError('bad-request', 'Jenkins 请求需要 JSON 数据');
  }
  if (!body || typeof body.action !== 'string'
    || (body.args !== undefined && (!body.args || typeof body.args !== 'object' || Array.isArray(body.args)))) {
    throw new JenkinsError('bad-request', 'Jenkins 请求格式无效');
  }
  return body;
}

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(body));
}

function explain(error) {
  if (error instanceof JenkinsError) return error;
  if (error?.name === 'TimeoutError') return new JenkinsError('timeout', 'Jenkins 响应超时，请稍后再试');
  if (error?.name === 'AbortError') return new JenkinsError('cancelled', 'Jenkins 请求已取消');
  return new JenkinsError('unavailable', '无法读取 Jenkins，请检查服务器地址和网络');
}

function buildCard(connection, job, result) {
  return {
    format: 'jenkins.build',
    version: 1,
    connectionId: connection.id,
    job: job.fullName,
    ...result,
  };
}

/** Panel proxy, Work tools and slash command share the same credentials and build tracking. */
export function apply(ctx) {
  const connections = createConnections(ctx.credentials);
  const receipts = new Map();

  async function current(args, signal) {
    const connection = await connections.get();
    if (args.connectionId !== undefined && args.connectionId !== connection.id) {
      throw new JenkinsError('connection-changed', 'Jenkins 连接已更改，请重新选择任务');
    }
    return { connection, client: new JenkinsClient(connection, signal) };
  }

  function ensureCurrent(connection) {
    if (!connections.isCurrent(connection)) {
      throw new JenkinsError('connection-changed', 'Jenkins 连接已更改，请重新确认构建');
    }
  }

  function submit(key, connection, client, job, parameters) {
    const now = Date.now();
    for (const [id, entry] of receipts) {
      if (entry.completedAt && entry.completedAt + receiptLifetime < now) receipts.delete(id);
    }
    const signature = JSON.stringify([job.fullName, parameters]);
    const previous = receipts.get(key);
    if (previous) {
      if (previous.connection !== connection || previous.signature !== signature) {
        throw new JenkinsError('bad-request', '这次构建确认已被使用，请重新确认');
      }
      return previous.result;
    }
    const entry = { signature, connection, completedAt: 0 };
    const services = Array.isArray(parameters.SERVICE) ? parameters.SERVICE : [];
    entry.result = client.start(job, parameters, () => ensureCurrent(connection))
      .then(result => buildCard(connection, job, { ...result, services }))
      .finally(() => { entry.completedAt = Date.now(); });
    receipts.set(key, entry);
    return entry.result;
  }

  async function status(args, signal) {
    const { connection, client } = await current(args, signal);
    const job = await client.job(args.job, { includeParameters: false });
    return buildCard(connection, job, await client.status(job, args));
  }

  async function watchBuild(args, signal) {
    if ((args.buildNumber === undefined) === (args.queueId === undefined)) {
      throw new JenkinsError('bad-request', '请指定要跟踪的构建号或队列号');
    }
    const waitSeconds = args.waitSeconds ?? 45;
    if (!Number.isSafeInteger(waitSeconds) || waitSeconds < 1 || waitSeconds > 120) {
      throw new JenkinsError('bad-request', '监控时长须在 1 到 120 秒之间');
    }
    const { connection } = await current(args, signal);
    const limit = AbortSignal.timeout(waitSeconds * 1000);
    const budget = signal ? AbortSignal.any([signal, limit]) : limit;
    let target = { job: args.job, connectionId: connection.id, buildNumber: args.buildNumber, queueId: args.queueId };
    let latest;
    try {
      for (;;) {
        latest = await status(target, budget);
        if (latest.state !== 'queued' && latest.state !== 'running') break;
        if (latest.build) target = { job: args.job, connectionId: connection.id, buildNumber: latest.build.number };
        await delay(4000, undefined, { signal: budget });
      }
    } catch (error) {
      signal?.throwIfAborted();
      if (!limit.aborted || !latest) throw error;
    }
    const result = { ...latest, waitTimedOut: latest.state === 'queued' || latest.state === 'running' };
    if (!latest.build || limit.aborted) return result;
    const { client } = await current({ connectionId: connection.id }, budget);
    const number = latest.build.number;
    const failed = latest.state === 'failure' || latest.state === 'unstable';
    const [stages, log] = await Promise.allSettled([
      client.stages(args.job, number),
      failed ? client.log(args.job, number, 0, 8 * 1024) : undefined,
    ]);
    signal?.throwIfAborted();
    if (stages.status === 'fulfilled') result.stages = stages.value;
    if (log.status === 'fulfilled' && log.value) {
      result.log = log.value.text;
      result.logTruncated = log.value.truncated;
    }
    if (stages.status === 'rejected' || log.status === 'rejected') result.diagnosticsUnavailable = true;
    return result;
  }

  async function checkConnection(signal) {
    const info = await connections.status();
    if (!info.configured) {
      return info.recoveryMessage
        ? { status: 'needs-auth', message: info.recoveryMessage }
        : { status: 'unconfigured' };
    }
    try {
      const { connection, client } = await current({ connectionId: info.id }, signal);
      await client.verifyIdentity();
      if (!connections.isCurrent(connection)) {
        return { status: 'error', message: 'Jenkins 连接已更改，请重试。' };
      }
      return { status: 'ready', connection: info };
    } catch (error) {
      const problem = explain(error);
      const timeout = error.name === 'TimeoutError' || error.cause?.name === 'TimeoutError';
      return {
        status: problem.code === 'login-required' ? 'needs-auth' : 'error',
        connection: info,
        message: timeout ? '连接 Jenkins 超时，请重试。' : problem.message,
      };
    }
  }

  async function panelAction(action, args, signal) {
    if (action === 'connection') return connections.status();
    if (action === 'checkConnection') return checkConnection(signal);
    if (action === 'saveConnection') return connections.save(args, signal);
    if (action === 'status') return status(args, signal);
    const { connection, client } = await current(args, signal);
    switch (action) {
      case 'list': return client.list(args);
      case 'overview': return client.overview(args);
      case 'job': return client.job(args.job);
      case 'queue': return client.queue(args.job);
      case 'stages': return client.stages(args.job, args.buildNumber);
      case 'log': return client.log(args.job, args.buildNumber, args.start);
      case 'start': {
        if (typeof args.requestId !== 'string' || !/^[a-f0-9-]{36}$/i.test(args.requestId)) {
          throw new JenkinsError('bad-request', '请从构建确认面板提交');
        }
        const job = await client.job(args.job);
        const parameters = validateParameters(job, args.parameters);
        if (Object.keys(args.parameters ?? {}).length !== Object.keys(parameters).length) {
          throw new JenkinsError('parameters-changed', 'Jenkins 参数已更改，请刷新任务并重新确认');
        }
        return submit('panel:' + args.requestId, connection, client, job, parameters);
      }
      default: throw new JenkinsError('bad-request', '不支持此 Jenkins 操作');
    }
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: routePath,
    auth: 'required',
    async handler(req, res, peer) {
      if (peer?.principal?.kind !== 'owner') {
        return sendJson(res, 403, { ok: false, code: 'forbidden', message: '当前用户无权访问此 Jenkins 连接' });
      }
      if (req.method !== 'POST') {
        res.setHeader('allow', 'POST');
        return sendJson(res, 405, { ok: false, code: 'bad-request', message: '请使用 POST' });
      }
      if (String(req.headers['content-type']).split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
        return sendJson(res, 415, { ok: false, code: 'bad-request', message: 'Jenkins 请求需要 JSON 数据' });
      }
      const controller = new AbortController();
      res.once('close', () => { if (!res.writableFinished) controller.abort(); });
      try {
        const { action, args = {} } = await readRequest(req);
        const value = await panelAction(action, args, controller.signal);
        if (!res.destroyed) sendJson(res, 200, { ok: true, value });
      } catch (error) {
        if (res.destroyed) return;
        const problem = explain(error);
        sendJson(res, problem.code === 'bad-request' ? 400 : 200, { ok: false, code: problem.code, message: problem.message });
      }
    },
  }), 'jenkins-panel: owner proxy');

  ctx.effect(() => ctx.commands.register({
    name: 'jenkins',
    description: '查看 Jenkins 构建或队列状态，支持指定构建号或队列号',
    input: { hint: '<任务全名> [#构建号 | queue:队列号]' },
    async handler({ rawInput, signal }) {
      try {
        const input = String(rawInput ?? '').trim();
        if (!input) return { kind: 'error', text: '用法 /jenkins 文件夹/任务名 #123 或 /jenkins 文件夹/任务名 queue:456' };
        const match = /^(.+?)\s+(?:#(\d+)|queue:(\d+))$/.exec(input);
        const args = { job: match?.[1] ?? input };
        if (match?.[2] !== undefined) args.buildNumber = Number(match[2]);
        if (match?.[3] !== undefined) args.queueId = Number(match[3]);
        const result = await status(args, signal);
        return { kind: 'success', text: JSON.stringify(result) };
      } catch (error) {
        return { kind: 'error', text: explain(error).message };
      }
    },
  }), 'jenkins-panel: command jenkins');

  const jobParameter = { type: 'string', description: 'Jenkins 任务全名，包含文件夹，来自 jenkins_jobs', required: true };
  const buildNumberParameter = { type: 'integer', description: 'Jenkins 构建号' };
  const queueIdParameter = { type: 'integer', description: 'Jenkins 队列号，由触发请求或 jenkins_queue 返回' };
  const connectionIdParameter = { type: 'string', description: '触发回执或构建卡片中的 Jenkins 连接 ID，用来定位同一连接' };

  function registerTool(toolName, description, parameters, execute, write = false) {
    ctx.effect(() => ctx.tools.register({
      name: toolName, description, parameters,
      output: { schema: { description }, render: (_input, value) => [{ type: 'text', text: JSON.stringify(value) }] },
      async execute(input, exec) {
        try { return await execute(input, exec); } catch (error) { throw explain(error); }
      },
      presentCall: () => ({ card: 'generic', title: description, kind: write ? 'execute' : 'read' }),
      isConcurrencySafe: () => !write,
    }), 'jenkins-panel: ' + toolName);
  }

  registerTool('jenkins_jobs', '查找 Jenkins 任务和构建参数', {
    view: { type: 'string', description: 'Jenkins 视图名称' },
    folder: { type: 'string', description: '文件夹全名' },
    query: { type: 'string', description: '在当前范围搜索任务名' },
    job: { type: 'string', description: '读取指定任务及其参数，提供时优先于列表筛选' },
  }, async (args, exec) => {
    const { client } = await current(args, exec.signal);
    if (args.job) return client.job(args.job);
    const list = await client.list(args);
    return { ...list, jobs: list.jobs.slice(0, 60), truncated: list.jobs.length > 60 };
  });

  registerTool('jenkins_build_status', '查询 Jenkins 构建或排队状态', {
    job: jobParameter, buildNumber: buildNumberParameter, queueId: queueIdParameter, connectionId: connectionIdParameter,
  }, (args, exec) => status(args, exec.signal));

  registerTool('jenkins_watch_build', '跟踪指定 Jenkins 队列或构建直到结束，失败时返回可读取的阶段和日志末段。监控超时仍可用同一个编号继续查询。', {
    job: jobParameter, buildNumber: buildNumberParameter, queueId: queueIdParameter, connectionId: connectionIdParameter,
    waitSeconds: { type: 'integer', description: '单次跟踪秒数，默认 45，最大 120' },
  }, (args, exec) => watchBuild(args, exec.signal));

  registerTool('jenkins_queue', '查询指定 Jenkins 任务的队列', {
    job: jobParameter,
  }, async (args, exec) => {
    const { client } = await current(args, exec.signal);
    return client.queue(args.job);
  });

  registerTool('jenkins_build_log', '读取指定 Jenkins 构建的阶段和日志末段', {
    job: jobParameter, buildNumber: { ...buildNumberParameter, required: true }, connectionId: connectionIdParameter,
  }, async (args, exec) => {
    const { client } = await current(args, exec.signal);
    positiveInteger(args.buildNumber, '构建号');
    const [log, stages] = await Promise.all([
      client.log(args.job, args.buildNumber, 0, 8 * 1024),
      client.stages(args.job, args.buildNumber),
    ]);
    return { job: args.job, buildNumber: args.buildNumber, log: log.text, truncated: log.truncated, stages };
  });

  registerTool('jenkins_start_build', '请求本次 Jenkins 构建并等待用户确认', {
    job: jobParameter,
    parameters: { type: 'object', additionalProperties: true, description: '按任务定义填写构建参数。复选框传字符串数组，SERVICE 要选择这次部署的服务。其余省略项使用 Jenkins 默认值。' },
  }, async (args, exec) => {
    if (!exec.agent || !exec.callId) {
      throw new JenkinsError('approval-unavailable', '请在 Work 会话中发起构建请求并确认');
    }
    const { connection, client } = await current(args, exec.signal);
    const job = await client.job(args.job);
    const parameters = validateParameters(job, args.parameters);
    const summary = job.fullName + ' · ' + JSON.stringify(parameters);
    const decision = await ctx.approval.request({
      agent: exec.agent,
      callId: exec.rootCallId ?? exec.callId,
      toolName: 'jenkins_start_build',
      reason: '确认提交 Jenkins 构建 · ' + summary,
      displayReason: { zh: '确认提交 Jenkins 构建 · ' + summary, en: 'Confirm Jenkins build · ' + summary },
      signal: exec.signal,
    });
    if (decision !== 'allowed-once') throw new JenkinsError('approval-declined', '这次 Jenkins 构建未获确认');
    exec.signal?.throwIfAborted();
    ensureCurrent(connection);
    const fresh = await client.job(job.fullName);
    const checked = validateParameters(fresh, parameters);
    if (JSON.stringify(checked) !== JSON.stringify(parameters)) {
      throw new JenkinsError('parameters-changed', 'Jenkins 参数已更改，请重新发起构建确认');
    }
    return submit('work:' + exec.agent.session.id + ':' + exec.callId, connection, client, fresh, parameters);
  }, true);
}

export { name, inject };
