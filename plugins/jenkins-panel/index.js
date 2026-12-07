import { setTimeout as delay } from 'node:timers/promises';
import { createHash } from 'node:crypto';
import { createConnections, windowsCredentialProtection } from './connection.js';
import { JenkinsClient, JenkinsError, positiveInteger, validateParameters } from './jenkins.js';

const name = 'jenkins-panel';
const inject = ['webServer', 'credentials', 'skills', 'tools', 'approval'];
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
  const saving = new Set();
  let browser;

  function resetBrowser() {
    browser?.controller.abort();
    browser = undefined;
  }
  ctx.effect(() => resetBrowser, 'jenkins-panel: browse cache');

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
    if (action === 'saveConnection') {
      const saved = await connections.save(args, signal);
      resetBrowser();
      return saved;
    }
    if (action === 'status') return status(args, signal);
    const { connection, client } = await current(args, signal);
    switch (action) {
      case 'browse': {
        if (browser?.connection !== connection) {
          resetBrowser();
          const controller = new AbortController();
          browser = { connection, controller, client: new JenkinsClient(connection, controller.signal) };
        }
        return browser.client.browsePanel(args, signal);
      }
      case 'inventory': return client.inventory(args);
      case 'pipeline': return client.pipeline(args.job);
      case 'list': return client.list(args);
      case 'overview': return client.overview(args);
      case 'job': return client.job(args.job);
      case 'queue': return client.queue(args.job);
      case 'stages': return client.stages(args.job, args.buildNumber);
      case 'log': return client.log(args.job, args.buildNumber, args.start);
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

  ctx.effect(() => ctx.skills.register({
    name: 'jenkins-ops', source: 'runtime', description: '查看 Jenkins 服务、诊断或跟踪构建，以及经审批部署或调整流水线。',
    content: [
      '先用 jenkins_jobs 或 jenkins_recent_releases 读取任务全名和真实参数。分析构建使用指定的队列号或构建号。',
      '用户明确要求部署后调用 jenkins_start_build，核对本次参数并等待审批。密码认证的写入由宿主获取 crumb 并保持同一 Cookie。',
      '用 jenkins_watch_build 从 queueId 跟踪到 executable 的构建号，超时继续同一编号，直到结束。受理不明时先核对队列，避免重复触发。',
      '结合阶段与 jenkins_build_log 定位错误。修改配置前读取 jenkins_job_config，只改指定字段；用原配置摘要调用 jenkins_save_job_config，经审批后备份、验证 XML 并回读。',
    ].join('\n'),
  }), 'Jenkins workflow');

  const jobParameter = { type: 'string', description: 'Jenkins 任务全名，包含文件夹，来自 jenkins_jobs' };
  const buildNumberParameter = { type: 'integer', description: 'Jenkins 构建号' };
  const queueIdParameter = { type: 'integer', description: 'Jenkins 队列号，由触发请求或 jenkins_queue 返回' };
  const connectionIdParameter = { type: 'string', description: '触发回执或构建卡片中的 Jenkins 连接 ID，用来定位同一连接' };

  function registerTool(toolName, description, parameters, execute, write = false) {
    ctx.effect(() => ctx.tools.register({
      name: toolName, description, parameters,
      output: { schema: toolName === 'jenkins_queue' ? { type: 'array', items: { type: 'object' } } : { type: 'object' }, render: (_input, value) => [{ type: 'text', text: JSON.stringify(value) }] },
      async execute(input, exec) {
        try { return await execute(input, exec); } catch (error) { throw explain(error); }
      },
      presentCall: () => ({ card: 'generic', title: description, kind: write ? 'execute' : 'read' }),
      isConcurrencySafe: () => !write,
    }), 'jenkins-panel: ' + toolName);
  }

  registerTool('jenkins_jobs', '查找 Jenkins 任务和构建参数', {
    type: 'object',
    properties: {
      view: { type: 'string', description: 'Jenkins 视图名称' },
      folder: { type: 'string', description: '文件夹全名' },
      query: { type: 'string', description: '在当前范围搜索任务名' },
      job: { type: 'string', description: '读取指定任务及其参数，提供时优先于列表筛选' },
    },
  }, async (args, exec) => {
    const { client } = await current(args, exec.signal);
    if (args.job) return client.job(args.job);
    const list = await client.list(args);
    return { ...list, jobs: list.jobs.slice(0, 60), truncated: list.jobs.length > 60 };
  });

  registerTool('jenkins_recent_releases', '按时间列出指定视图或文件夹的近期构建', {
    type: 'object', properties: { view: { type: 'string' }, folder: { type: 'string' } },
  }, async (args, exec) => {
    const { client } = await current(args, exec.signal);
    const { releases, failures } = await client.inventory(args);
    return { releases: releases.slice(0, 80), total: releases.length, failures };
  });

  const digest = text => createHash('sha256').update(text).digest('hex');
  const backupKey = (connection, job, hash) => 'jenkins-panel/xml/' + digest(connection.id + ':' + job) + '/' + hash;
  registerTool('jenkins_job_config', '读取当前任务 XML 和摘要，或按备份摘要读取原配置', {
    type: 'object', properties: { job: jobParameter, backupId: { type: 'string' } }, required: ['job'],
  }, async (args, exec) => {
    const { client, connection } = await current(args, exec.signal);
    let xml;
    if (args.backupId) {
      if (!/^[a-f0-9]{64}$/.test(args.backupId)) throw new JenkinsError('bad-request', '无效备份摘要');
      const record = await ctx.credentials.readRecord(backupKey(connection, args.job, args.backupId));
      if (!record?.payload?.value) throw new JenkinsError('not-found', '未找到配置备份');
      xml = await windowsCredentialProtection.open(record.payload.value);
    } else xml = await client.getJobConfigXml(args.job);
    return { job: args.job, xml, sha256: digest(xml) };
  });

  registerTool('jenkins_save_job_config', '备份并更新任务 XML，回读验证', {
    type: 'object', properties: { job: jobParameter, xml: { type: 'string' }, originalSha256: { type: 'string' } },
    required: ['job', 'xml', 'originalSha256'],
  }, async ({ job, xml, originalSha256 }, exec) => {
    if (!exec.agent || !exec.callId) throw new JenkinsError('approval-unavailable', '需要在 Work 会话中确认');
    const { connection, client } = await current({}, exec.signal);
    const original = await client.getJobConfigXml(job);
    if (digest(original) !== originalSha256) throw new JenkinsError('config-changed', '请重新读取当前任务配置');
    const key = backupKey(connection, job, originalSha256);
    const lock = JSON.stringify([connection.baseURL, job]);
    const decision = await ctx.approval.request({ agent: exec.agent, callId: exec.rootCallId ?? exec.callId,
      toolName: 'jenkins_save_job_config', reason: '更新 ' + job + ' 的任务 XML，原配置摘要 ' + originalSha256 + '，新摘要 ' + digest(xml), signal: exec.signal });
    if (decision !== 'allowed-once') throw new JenkinsError('approval-declined', '配置更新未获确认');
    ensureCurrent(connection);
    if (saving.has(lock)) throw new JenkinsError('busy', '任务配置正在更新');
    saving.add(lock);
    try {
      return await client.saveJobConfigXml(job, xml, original, async value => {
        const sealed = await windowsCredentialProtection.seal(value);
        await ctx.credentials.modifyRecord(key, () => ({ kind: 'grant', payload: { value: sealed } }));
        return originalSha256;
      }, () => ensureCurrent(connection));
    } finally { saving.delete(lock); }
  }, true);

  registerTool('jenkins_build_status', '查询 Jenkins 构建或排队状态', {
    type: 'object',
    properties: { job: jobParameter, buildNumber: buildNumberParameter, queueId: queueIdParameter, connectionId: connectionIdParameter },
    required: ['job'],
  }, (args, exec) => status(args, exec.signal));

  registerTool('jenkins_watch_build', '跟踪指定 Jenkins 队列或构建直到结束，失败时返回可读取的阶段和日志末段。监控超时仍可用同一个编号继续查询。', {
    type: 'object',
    properties: {
      job: jobParameter,
      buildNumber: buildNumberParameter,
      queueId: queueIdParameter,
      connectionId: connectionIdParameter,
      waitSeconds: { type: 'integer', description: '单次跟踪秒数，默认 45，最大 120' },
    },
    required: ['job'],
  }, (args, exec) => watchBuild(args, exec.signal));

  registerTool('jenkins_queue', '查询指定 Jenkins 任务的队列', {
    type: 'object',
    properties: { job: jobParameter },
    required: ['job'],
  }, async (args, exec) => {
    const { client } = await current(args, exec.signal);
    return client.queue(args.job);
  });

  registerTool('jenkins_build_log', '读取指定 Jenkins 构建的阶段和日志末段', {
    type: 'object',
    properties: { job: jobParameter, buildNumber: buildNumberParameter, connectionId: connectionIdParameter },
    required: ['job', 'buildNumber'],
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
    type: 'object',
    properties: {
      job: jobParameter,
      parameters: { type: 'object', additionalProperties: true, description: '按任务定义填写构建参数。复选框传字符串数组，SERVICE 要选择这次部署的服务。其余省略项使用 Jenkins 默认值。' },
    },
    required: ['job'],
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
