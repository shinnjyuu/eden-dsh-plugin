import { stripVTControlCharacters } from 'node:util';

const ITEM_FIELDS = 'name,fullName,displayName,url,_class,color,buildable,jobs[name]{0,1}';
const BUILD_FIELDS = 'number,queueId,building,result,timestamp,duration,estimatedDuration';
const PARAMETER_FIELDS = 'name,_class,type,description,choices,defaultParameterValue[value]';
const JOB_FIELDS = ITEM_FIELDS + ',builds[' + BUILD_FIELDS + ']{0,30},'
  + 'property[parameterDefinitions[' + PARAMETER_FIELDS + ']],'
  + 'actions[parameterDefinitions[' + PARAMETER_FIELDS + ']]';
const REQUEST_TIMEOUT = 12_000;

export class JenkinsError extends Error {
  constructor(code, message, status) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

function invalid(message) {
  return new JenkinsError('bad-request', message);
}

export function normalizeConnection(input) {
  let url;
  try { url = new URL(String(input.baseURL ?? '').trim()); } catch { throw invalid('请输入完整的 Jenkins 地址'); }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw invalid('请输入 HTTP 或 HTTPS 地址，可包含 Jenkins 的子路径');
  }
  const username = String(input.username ?? '').trim();
  if (!username || /[:\u0000-\u001f\u007f]/.test(username)) throw invalid('请输入有效的 Jenkins 用户名');
  const authMode = input.authMode;
  if (authMode !== 'password' && authMode !== 'token') throw invalid('请选择连接方式');
  const secret = input.secret;
  if (typeof secret !== 'string' || !secret || secret.length > 4096) throw invalid('请输入密码或 API Token');
  if (authMode === 'token' && !secret.trim()) throw invalid('请输入 API Token');
  url.pathname = url.pathname.replace(/\/+$/, '') + '/';
  return { baseURL: url.href, username, authMode, secret: authMode === 'token' ? secret.trim() : secret };
}

function pathPart(value) {
  if (typeof value !== 'string' || !value.trim() || value === '.' || value === '..' || /[/\\\u0000-\u001f\u007f]/.test(value)) {
    throw invalid('任务或视图名称无效');
  }
  return encodeURIComponent(value);
}

export function positiveInteger(value, label) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1) throw invalid(label + '必须是正整数');
  return value;
}

function readUpstreamError(response) {
  const status = response.status;
  if (status === 401 || status === 302 || status === 303) return new JenkinsError('login-required', 'Jenkins 登录信息无效或已过期', status);
  if (status === 403) return new JenkinsError('forbidden', 'Jenkins 拒绝了这次操作，请检查当前账号权限或登录状态', status);
  if (status === 404) return new JenkinsError('not-found', 'Jenkins 中找不到这条记录', status);
  return new JenkinsError('upstream-error', 'Jenkins 请求失败（HTTP ' + status + '）', status);
}

/** Retain at most limit bytes. Log readers drain the response while keeping its tail. */
async function readText(response, limit, tail = false) {
  if (!response.body) return { text: '', truncated: false };
  const reader = response.body.getReader();
  const chunks = [];
  let length = 0;
  let truncated = false;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      chunks.push(Buffer.from(value));
      length += value.byteLength;
      if (length <= limit) continue;
      if (!tail) {
        await reader.cancel();
        throw new JenkinsError('response-too-large', 'Jenkins 返回的数据过多，请缩小查询范围');
      }
      truncated = true;
      while (length - chunks[0].length >= limit) length -= chunks.shift().length;
      if (length > limit) {
        chunks[0] = chunks[0].subarray(length - limit);
        length = limit;
      }
    }
  } finally {
    reader.releaseLock();
  }
  return { text: Buffer.concat(chunks, length).toString('utf8'), truncated };
}

function isContainer(item) {
  return Array.isArray(item.jobs) || /(?:Folder|MultiBranchProject)$/.test(String(item._class ?? ''));
}

function summarizeBuild(build) {
  positiveInteger(build?.number, '构建号');
  const running = build.building === true;
  const status = running ? 'running' : ({
    SUCCESS: 'success', FAILURE: 'failure', UNSTABLE: 'unstable', ABORTED: 'cancelled', NOT_BUILT: 'not-built',
  })[build.result] ?? 'unknown';
  return {
    number: build.number,
    queueId: Number.isSafeInteger(build.queueId) && build.queueId > 0 ? build.queueId : null,
    status,
    timestamp: Number.isFinite(build.timestamp) ? build.timestamp : null,
    duration: Number.isFinite(build.duration) ? build.duration : null,
    estimatedDuration: Number.isFinite(build.estimatedDuration) && build.estimatedDuration >= 0 ? build.estimatedDuration : null,
  };
}

function parameterDefinitions(job) {
  const fields = [...(Array.isArray(job.property) ? job.property : []), ...(Array.isArray(job.actions) ? job.actions : [])];
  const definitions = fields.flatMap(field => Array.isArray(field?.parameterDefinitions) ? field.parameterDefinitions : []);
  const parameters = new Map();
  const unsupported = new Set();
  for (const definition of definitions) {
    const name = definition?.name;
    if (typeof name !== 'string' || !name) continue;
    const type = String(definition._class ?? definition.type ?? '').split('.').pop();
    const description = typeof definition.description === 'string' ? definition.description : '';
    const value = definition.defaultParameterValue?.value;
    if (type === 'StringParameterDefinition' || type === 'TextParameterDefinition') {
      parameters.set(name, { name, type: type === 'TextParameterDefinition' ? 'text' : 'string', description, defaultValue: typeof value === 'string' ? value : '' });
    } else if (type === 'BooleanParameterDefinition') {
      parameters.set(name, { name, type: 'boolean', description, defaultValue: value === true || value === 'true' });
    } else if (type === 'ChoiceParameterDefinition' && Array.isArray(definition.choices) && definition.choices.length > 0 && definition.choices.every(choice => typeof choice === 'string')) {
      parameters.set(name, { name, type: 'choice', description, choices: definition.choices, defaultValue: definition.choices.includes(value) ? value : definition.choices[0] });
    } else {
      unsupported.add(name);
    }
  }
  return { parameters: [...parameters.values()], unsupported: [...unsupported] };
}

export function validateParameters(job, input = {}) {
  if (!job.buildable || job.folder) throw new JenkinsError('not-buildable', '请选择可构建的任务或具体分支');
  if (job.unsupported.length > 0) throw new JenkinsError('unsupported-parameters', '请在 Jenkins 页面填写此任务的参数并构建');
  if (input === null || typeof input !== 'object' || Array.isArray(input)) throw invalid('构建参数必须是对象');
  for (const key of Object.keys(input)) {
    if (!job.parameters.some(parameter => parameter.name === key)) throw invalid('包含 Jenkins 未定义的构建参数');
  }
  return Object.fromEntries(job.parameters.map(parameter => {
    const value = Object.hasOwn(input, parameter.name) ? input[parameter.name] : parameter.defaultValue;
    if (parameter.type === 'boolean' && typeof value === 'boolean') return [parameter.name, value];
    if (parameter.type === 'choice' && parameter.choices.includes(value)) return [parameter.name, value];
    if ((parameter.type === 'string' || parameter.type === 'text') && typeof value === 'string' && value.length <= 12_000) {
      return [parameter.name, value];
    }
    throw invalid('构建参数的值无效：' + parameter.name);
  }));
}

export class JenkinsClient {
  constructor(connection, signal) {
    this.base = new URL(connection.baseURL);
    this.connection = connection;
    this.signal = signal;
    this.authorization = 'Basic ' + Buffer.from(connection.username + ':' + connection.secret).toString('base64');
  }

  /** Constrain Jenkins API URLs and Location headers to the configured controller and context path. */
  resolve(target, parent = this.base) {
    const url = new URL(target, parent);
    if (url.origin !== this.base.origin || !url.pathname.startsWith(this.base.pathname) || url.username || url.password || url.hash) {
      throw new JenkinsError('invalid-jenkins-url', 'Jenkins 返回了超出当前连接的地址');
    }
    return url;
  }

  jobURL(fullName) {
    if (typeof fullName !== 'string' || fullName.length > 2048) throw invalid('请输入 Jenkins 任务全名');
    return this.resolve(fullName.split('/').map(part => 'job/' + pathPart(part)).join('/') + '/');
  }

  async request(endpoint, { method = 'GET', headers, body } = {}) {
    this.signal?.throwIfAborted();
    const target = this.resolve(endpoint);
    const requestHeaders = new Headers(headers);
    requestHeaders.set('authorization', this.authorization);
    const deadline = AbortSignal.timeout(REQUEST_TIMEOUT);
    const signal = this.signal ? AbortSignal.any([this.signal, deadline]) : deadline;
    return fetch(target, { method, headers: requestHeaders, body, redirect: 'manual', signal });
  }

  async json(endpoint, tree) {
    const url = this.resolve(endpoint);
    if (tree) url.searchParams.set('tree', tree);
    const response = await this.request(url, { headers: { accept: 'application/json' } });
    if (!response.ok) {
      await response.body?.cancel();
      throw readUpstreamError(response);
    }
    if (!/\bjson\b/i.test(response.headers.get('content-type') ?? '')) {
      await response.body?.cancel();
      throw new JenkinsError('unexpected-response', 'Jenkins 返回了网页，请检查连接地址和认证方式');
    }
    const { text } = await readText(response, 2 * 1024 * 1024);
    try {
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error();
      return data;
    } catch {
      throw new JenkinsError('unexpected-response', '无法解析 Jenkins 的响应');
    }
  }

  async verifyConnection() {
    const identity = await this.json('whoAmI/api/json', 'authenticated,name');
    if (identity.authenticated !== true) throw new JenkinsError('login-required', 'Jenkins 未接受这组登录信息');
    await this.json('api/json', 'jobs[name]{0,1}');
  }

  item(data, parentName = '') {
    const fullName = data.fullName ?? (parentName ? parentName + '/' + data.name : data.name);
    const expected = this.jobURL(fullName);
    const url = this.resolve(data.url ?? expected);
    if (url.pathname.replace(/\/?$/, '/') !== expected.pathname || url.search) {
      throw new JenkinsError('invalid-jenkins-url', 'Jenkins 返回的任务地址与任务全名不一致');
    }
    return {
      fullName,
      name: typeof data.displayName === 'string' ? data.displayName : String(data.name ?? fullName),
      url: expected.href,
      folder: isContainer(data),
      color: typeof data.color === 'string' ? data.color : '',
      buildable: data.buildable === true && !isContainer(data),
    };
  }

  async list({ view = '', folder = '', query = '' } = {}) {
    const scope = folder ? this.jobURL(folder) : view ? this.resolve('view/' + pathPart(view) + '/') : this.base;
    const data = await this.json(new URL('api/json', scope), 'jobs[' + ITEM_FIELDS + '],views[name]');
    const text = String(query).trim().toLowerCase();
    const jobs = (Array.isArray(data.jobs) ? data.jobs : []).map(item => this.item(item, folder))
      .filter(item => !text || (item.fullName + ' ' + item.name).toLowerCase().includes(text));
    return {
      jobs,
      views: (Array.isArray(data.views) ? data.views : []).flatMap(view => typeof view?.name === 'string' ? [view.name] : []),
    };
  }

  async job(fullName) {
    const data = await this.json(new URL('api/json', this.jobURL(fullName)), JOB_FIELDS);
    const item = this.item({ ...data, fullName: data.fullName ?? fullName });
    if (item.fullName !== fullName) throw new JenkinsError('mismatched-job', 'Jenkins 返回了不同的任务');
    return {
      ...item,
      ...parameterDefinitions(data),
      builds: (Array.isArray(data.builds) ? data.builds : []).slice(0, 30).map(summarizeBuild),
    };
  }

  async queue(fullName) {
    const expected = this.jobURL(fullName).pathname;
    const data = await this.json('queue/api/json', 'items[id,why,inQueueSince,task[url]]');
    return (Array.isArray(data.items) ? data.items : []).filter(item => this.isTask(item?.task, expected))
      .map(item => ({
        id: positiveInteger(item.id, '队列号'),
        reason: typeof item.why === 'string' ? item.why : '',
        queuedAt: Number.isFinite(item.inQueueSince) ? item.inQueueSince : null,
      }));
  }

  isTask(task, pathname) {
    if (typeof task?.url !== 'string') return false;
    try { return this.resolve(task.url).pathname.replace(/\/?$/, '/') === pathname; } catch { return false; }
  }

  async status(job, { buildNumber, queueId } = {}) {
    if (buildNumber !== undefined && queueId !== undefined) throw invalid('请指定构建号或队列号');
    const jobURL = this.jobURL(job.fullName);
    if (queueId !== undefined) {
      positiveInteger(queueId, '队列号');
      let queued;
      try {
        queued = await this.json('queue/item/' + queueId + '/api/json', 'id,why,cancelled,task[url],executable[number,url]');
      } catch (error) {
        if (error.code !== 'not-found') throw error;
        const match = job.builds.find(build => build.queueId === queueId);
        if (!match) return { state: 'unknown', queueId };
        buildNumber = match.number;
      }
      if (queued) {
        if (queued.id !== queueId || !this.isTask(queued.task, jobURL.pathname)) {
          throw new JenkinsError('mismatched-queue', '此队列项不属于所选任务');
        }
        if (queued.cancelled === true) return { state: 'cancelled', queueId };
        if (queued.executable?.number == null) {
          return { state: 'queued', queueId, reason: typeof queued.why === 'string' ? queued.why : '' };
        }
        buildNumber = positiveInteger(queued.executable.number, '构建号');
        if (queued.executable.url && this.resolve(queued.executable.url).pathname.replace(/\/?$/, '/') !== jobURL.pathname + buildNumber + '/') {
          throw new JenkinsError('mismatched-queue', '队列项返回了不同任务的构建');
        }
      }
    }
    buildNumber ??= job.builds[0]?.number;
    if (buildNumber === undefined) return { state: 'no-build' };
    positiveInteger(buildNumber, '构建号');
    const build = summarizeBuild(await this.json(new URL(buildNumber + '/api/json', jobURL), BUILD_FIELDS));
    if (build.number !== buildNumber || (queueId !== undefined && build.queueId !== null && build.queueId !== queueId)) {
      throw new JenkinsError('mismatched-build', 'Jenkins 返回了不同的构建');
    }
    return { state: build.status, build, queueId: queueId ?? build.queueId };
  }

  async stages(fullName, buildNumber) {
    positiveInteger(buildNumber, '构建号');
    try {
      const data = await this.json(new URL(buildNumber + '/wfapi/describe', this.jobURL(fullName)));
      return (Array.isArray(data.stages) ? data.stages : []).flatMap(stage => typeof stage?.name === 'string' ? [{
        name: stage.name,
        status: String(stage.status ?? ''),
        duration: Number.isFinite(stage.durationMillis) ? stage.durationMillis : null,
      }] : []);
    } catch (error) {
      if (['not-found', 'forbidden', 'unexpected-response'].includes(error.code)) return [];
      throw error;
    }
  }

  async log(fullName, buildNumber, start = 0, limit = 64 * 1024) {
    positiveInteger(buildNumber, '构建号');
    if (!Number.isSafeInteger(start) || start < 0) throw invalid('日志读取位置无效');
    const buildURL = new URL(buildNumber + '/', this.jobURL(fullName));
    const url = new URL('logText/progressiveText', buildURL);
    url.searchParams.set('start', String(start));
    let response = await this.request(url, { headers: { accept: 'text/plain' } });
    let reset = false;
    if (response.status === 404 || response.status === 405) {
      await response.body?.cancel();
      response = await this.request(new URL('consoleText', buildURL), { headers: { accept: 'text/plain' } });
      reset = true;
    }
    if (!response.ok) {
      await response.body?.cancel();
      throw readUpstreamError(response);
    }
    if (!/^text\/plain\b/i.test(response.headers.get('content-type') ?? '')) {
      await response.body?.cancel();
      throw new JenkinsError('unexpected-response', 'Jenkins 未返回纯文本构建日志');
    }
    const cursor = response.headers.get('x-text-size');
    const next = cursor !== null && /^\d+$/.test(cursor) && Number.isSafeInteger(Number(cursor)) ? Number(cursor) : null;
    const { text, truncated } = await readText(response, limit, true);
    const sanitized = stripVTControlCharacters(text).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '');
    const redact = (value, secret) => secret ? value.split(secret).join('[已遮盖]') : value;
    return {
      text: redact(redact(sanitized, this.authorization), this.connection.secret).replace(
        /(\b(?:password|passwd|api[_ -]?token|access[_ -]?token|secret|authorization)\b\s*[:=]\s*)(?:(?:Basic|Bearer)\s+\S+|"[^"\n]*"|'[^'\n]*'|\S+)/gi,
        '$1[已遮盖]',
      ),
      truncated,
      cursor: next ?? 0,
      reset: reset || next === null || next < start || truncated,
      more: next !== null && response.headers.get('x-more-data') === 'true',
    };
  }

  async crumbHeaders() {
    if (this.connection.authMode === 'token') return {};
    const response = await this.request('crumbIssuer/api/json', { headers: { accept: 'application/json' } });
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status === 404) return {};
      throw readUpstreamError(response);
    }
    const cookies = response.headers.getSetCookie().map(cookie => cookie.split(';', 1)[0].trim())
      .filter(cookie => /^[^\s=;]+=[^;\r\n]*$/.test(cookie));
    const { text } = await readText(response, 16 * 1024);
    let data;
    try { data = JSON.parse(text); } catch { throw new JenkinsError('invalid-crumb', 'Jenkins 未返回有效的构建会话'); }
    const field = data?.crumbRequestField;
    if (typeof field !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(field)
      || /^(authorization|cookie|content-.*|host|connection|transfer-encoding)$/i.test(field)
      || typeof data.crumb !== 'string' || !data.crumb || /[\r\n]/.test(data.crumb)) {
      throw new JenkinsError('invalid-crumb', 'Jenkins 未返回有效的构建会话');
    }
    return { [field]: data.crumb, ...(cookies.length > 0 ? { cookie: cookies.join('; ') } : {}) };
  }

  async start(job, parameters, ensureCurrent) {
    const args = validateParameters(job, parameters);
    const fields = Object.entries(args);
    const url = new URL(fields.length > 0 ? 'buildWithParameters' : 'build', this.jobURL(job.fullName));
    const headers = await this.crumbHeaders();
    this.signal?.throwIfAborted();
    ensureCurrent();
    let response;
    try {
      response = await this.request(url, {
        method: 'POST', headers,
        body: fields.length > 0 ? new URLSearchParams(fields.map(([name, value]) => [name, String(value)])) : undefined,
      });
    } catch {
      return { state: 'uncertain' };
    }
    const location = response.headers.get('location');
    await response.body?.cancel().catch(() => {});
    if (response.status >= 500) return { state: 'uncertain' };
    if (!response.ok) throw readUpstreamError(response);
    try {
      const queueURL = location ? this.resolve(location, url) : null;
      const queueId = Number(queueURL?.pathname.slice(this.base.pathname.length).match(/^queue\/item\/(\d+)\/?$/)?.[1]);
      if (Number.isSafeInteger(queueId) && queueId > 0) return { state: 'queued', queueId };
    } catch {
      // A response may have accepted the request even with a missing or invalid queue location.
    }
    return { state: 'uncertain' };
  }
}
