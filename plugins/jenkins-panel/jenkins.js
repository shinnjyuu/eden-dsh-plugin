import { stripVTControlCharacters } from 'node:util';
import { extendedChoiceClass, staticCheckboxChoices, inspectConfiguration } from './parameter-config.js';

const ITEM_FIELDS = 'name,fullName,displayName,url,_class,color,buildable,jobs[name]{0,1}';
const SERVICE_FIELDS = 'actions[parameters[name,value]]';
const BUILD_FIELDS = 'number,queueId,building,result,timestamp,duration,estimatedDuration,'
  + 'actions[parameters[_class,name,value],causes[userName,shortDescription]],changeSets[items[commitId,msg]{0,3}]';
const PARAMETER_FIELDS = 'name,_class,type,description,choices,defaultParameterValue[value]';
const JOB_FIELDS = ITEM_FIELDS + ',builds[' + BUILD_FIELDS + ']{0,30}';
const JOB_PARAMETERS = ',property[parameterDefinitions[' + PARAMETER_FIELDS + ']],'
  + 'actions[parameterDefinitions[' + PARAMETER_FIELDS + ']]';
const OVERVIEW_FIELDS = ITEM_FIELDS + ',definition[scriptPath,scm[branches[name]]],inQueue,builds[' + BUILD_FIELDS + ']{0,10}';
const PANEL_CACHE_TTL = 25_000;
const PANEL_ITEM_FIELDS = 'name,fullName,displayName,url,_class';
const PANEL_BUILD_FIELDS = 'number,result,building,timestamp,duration,displayName,'
  + 'actions[causes[userName,shortDescription],parameters[_class,name,value]],changeSets[items[commitId,msg]{0,3}]';
const PANEL_STATUS_TABS = ['all', 'running', 'failure', 'success'];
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

function selectedServices(actions) {
  const parameters = Array.isArray(actions) ? actions.flatMap(action => action?.parameters ?? []) : [];
  const selection = parameters.find(parameter => parameter?.name === 'SERVICE');
  const value = selection?.value;
  const services = typeof value === 'string' ? value.replace(/^"|"$/g, '').split(',') : value;
  return Array.isArray(services)
    ? services.flatMap(service => typeof service === 'string' && service.trim() ? [service.trim().slice(0, 128)] : []).slice(0, 64)
    : [];
}

function summarizeBuild(build) {
  positiveInteger(build?.number, '构建号');
  const running = build.building === true;
  const status = running ? 'running' : ({
    SUCCESS: 'success', FAILURE: 'failure', UNSTABLE: 'unstable', ABORTED: 'cancelled', NOT_BUILT: 'not-built',
  })[build.result] ?? 'unknown';
  const actions = Array.isArray(build.actions) ? build.actions : [];
  const parameters = actions.flatMap(action => action?.parameters ?? []).filter(p => typeof p?.name === 'string')
    .map(p => ({ name: p.name, value: /secret|password|credential|token/i.test(p.name + ' ' + p._class)
      ? '••••' : String(p.value ?? '').slice(0, 512) }));
  const trigger = actions.flatMap(action => action?.causes ?? [])[0];
  const changes = (build.changeSets ?? []).flatMap(set => set.items ?? []).slice(0, 3)
    .map(item => [item.commitId?.slice(0, 8), item.msg].filter(Boolean).join(' · '));
  return {
    parameters, changes, trigger: trigger?.userName ?? trigger?.shortDescription ?? '',
    branch: parameters.find(p => /^(branch|git_branch)$/i.test(p.name))?.value ?? '',
    number: build.number,
    queueId: Number.isSafeInteger(build.queueId) && build.queueId > 0 ? build.queueId : null,
    status,
    timestamp: Number.isFinite(build.timestamp) ? build.timestamp : null,
    duration: Number.isFinite(build.duration) ? build.duration : null,
    estimatedDuration: Number.isFinite(build.estimatedDuration) && build.estimatedDuration >= 0 ? build.estimatedDuration : null,
    services: selectedServices(build.actions),
  };
}

function definitionsOf(job) {
  const fields = [...(Array.isArray(job.property) ? job.property : []), ...(Array.isArray(job.actions) ? job.actions : [])];
  return fields.flatMap(field => Array.isArray(field?.parameterDefinitions) ? field.parameterDefinitions : []);
}

function isCheckbox(definition) {
  return definition?._class === extendedChoiceClass && definition.type === 'PT_CHECKBOX';
}

function parameterDefinitions(definitions, checkboxes) {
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
    } else if (isCheckbox(definition) && checkboxes.has(name)) {
      parameters.set(name, { name, type: 'checkboxes', description, ...checkboxes.get(name) });
    } else {
      unsupported.add(name);
    }
  }
  return { parameters: [...parameters.values()], unsupported: [...unsupported] };
}

function summarizeQueueItem(item) {
  return {
    id: positiveInteger(item.id, '队列号'),
    reason: typeof item.why === 'string' ? item.why : '',
    queuedAt: Number.isFinite(item.inQueueSince) ? item.inQueueSince : null,
    services: selectedServices(item.actions),
  };
}

export function validateParameters(job, input = {}) {
  if (!job.buildable || job.folder) throw new JenkinsError('not-buildable', '请选择可构建的任务或具体分支');
  if (job.unsupported.length > 0) throw new JenkinsError('unsupported-parameters', '请在 Jenkins 页面填写此任务的参数并构建');
  if (input === null || typeof input !== 'object' || Array.isArray(input)) throw invalid('构建参数必须是对象');
  for (const key of Object.keys(input)) {
    if (!job.parameters.some(parameter => parameter.name === key)) throw invalid('包含 Jenkins 未定义的构建参数');
  }
  const result = {};
  const checkboxNames = [];
  let checkboxSelections = 0;
  for (const parameter of job.parameters) {
    const value = Object.hasOwn(input, parameter.name) ? input[parameter.name] : parameter.defaultValue;
    if (parameter.type === 'boolean' && typeof value === 'boolean') {
      result[parameter.name] = value;
    } else if (parameter.type === 'choice' && parameter.choices.includes(value)) {
      result[parameter.name] = value;
    } else if (parameter.type === 'checkboxes') {
      if (!Array.isArray(value)) throw invalid('构建参数的值无效：' + parameter.name);
      const selected = new Set(value);
      const canonical = parameter.choices.filter(choice => selected.has(choice));
      if (canonical.length !== value.length) throw invalid('请选择 Jenkins 提供的选项：' + parameter.name);
      checkboxNames.push(parameter.name);
      if (canonical.length > 0) checkboxSelections += 1;
      result[parameter.name] = canonical;
    } else if ((parameter.type === 'string' || parameter.type === 'text') && typeof value === 'string' && value.length <= 12_000) {
      result[parameter.name] = value;
    } else {
      throw invalid('构建参数的值无效：' + parameter.name);
    }
  }
  // Jenkins leaves unchecked boxes out of the submission, so a group may be empty.
  // Only require at least one choice across all checkbox groups of the job.
  if (checkboxNames.length > 0 && checkboxSelections === 0) throw invalid('请为 ' + checkboxNames.join('、') + ' 至少选择一项');
  return result;
}

export class JenkinsClient {
  constructor(connection, signal) {
    this.base = new URL(connection.baseURL);
    this.connection = connection;
    this.signal = signal;
    this.authorization = 'Basic ' + Buffer.from(connection.username + ':' + connection.secret).toString('base64');
    this.panelCache = new Map();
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

  async verifyIdentity() {
    const identity = await this.json('whoAmI/api/json', 'authenticated,name');
    if (identity.authenticated !== true) throw new JenkinsError('login-required', 'Jenkins 未接受这组登录信息');
  }

  async verifyConnection() {
    await this.verifyIdentity();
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

  async list({ view = '', folder = '', query = '' } = {}, overview = false) {
    const scope = folder ? this.jobURL(folder) : view ? this.resolve('view/' + pathPart(view) + '/') : this.base;
    const fields = overview ? OVERVIEW_FIELDS : ITEM_FIELDS;
    const data = await this.json(new URL('api/json', scope), 'jobs[' + fields + '],views[name]');
    const checkedAt = Date.now();
    const text = String(query).trim().toLowerCase();
    const jobs = (Array.isArray(data.jobs) ? data.jobs : []).map(item => ({
      ...this.item(item, folder),
      ...(overview ? {
        inQueue: item.inQueue === true,
        branch: item.definition?.scm?.branches?.[0]?.name ?? '',
        scriptPath: item.definition?.scriptPath ?? '',
        builds: (Array.isArray(item.builds) ? item.builds : []).slice(0, 10).map(summarizeBuild),
      } : {}),
    }))
      .filter(item => !text || (item.fullName + ' ' + item.name).toLowerCase().includes(text));
    return {
      jobs,
      views: (Array.isArray(data.views) ? data.views : []).flatMap(view => typeof view?.name === 'string' ? [view.name] : []),
      checkedAt,
    };
  }

  async overview(args) {
    const [listing, queued] = await Promise.all([
      this.list(args, true),
      this.queueItems().catch(() => {
        this.signal?.throwIfAborted();
        return null;
      }),
    ]);
    const byJob = new Map();
    for (const item of queued ?? []) {
      const path = this.taskPath(item?.task);
      if (!path || !Number.isSafeInteger(item.id) || item.id < 1) continue;
      if (!byJob.has(path)) byJob.set(path, []);
      byJob.get(path).push(summarizeQueueItem(item));
    }
    return {
      ...listing,
      jobs: listing.jobs.map(job => {
        const built = new Set(job.builds.map(build => build.queueId));
        const queue = (byJob.get(new URL(job.url).pathname) ?? []).filter(item => !built.has(item.id));
        return { ...job, queue };
      }),
      queueAvailable: queued !== null,
    };
  }

  async inventory(args = {}) {
    const root = await this.list(args, true);
    const pending = [...root.jobs];
    const jobs = new Map();
    const folders = new Set();
    const failures = [];
    for (let i = 0; i < pending.length; i++) {
      const item = pending[i];
      if (!item.folder) { jobs.set(item.fullName, item); continue; }
      if (folders.has(item.fullName)) continue;
      folders.add(item.fullName);
      if (folders.size > 100) { failures.push(item.fullName); continue; }
      try { pending.push(...(await this.list({ folder: item.fullName }, true)).jobs); }
      catch { this.signal?.throwIfAborted(); failures.push(item.fullName); }
    }
    const releases = Array.from(jobs.values()).flatMap(job => job.builds.map(build => ({ ...build, job: job.fullName })))
      .sort((a, b) => b.timestamp - a.timestamp);
    return { jobs: [...jobs.values()], views: root.views, folders: [...folders], failures, releases };
  }

  async panelCatalog({ view, folder, mode }) {
    const recent = mode === 'recent';
    const scope = folder ? this.jobURL(folder) : view ? this.resolve('view/' + pathPart(view) + '/') : this.base;
    const fields = PANEL_ITEM_FIELDS + (recent ? ',builds[' + PANEL_BUILD_FIELDS + ']{0,3}'
      : ',lastBuild[number,result,building,timestamp],definition[scriptPath,scm[branches[name]]]');
    const tree = `jobs[${fields},jobs[${fields},jobs[${fields}]]],views[name]`;
    const root = await this.json(new URL('api/json', scope), tree);
    const jobs = new Map();
    const folders = new Set();
    const failures = [];
    let pending = [];
    const collect = (entries, parentName) => {
      for (const item of Array.isArray(entries) ? entries : []) {
        const job = this.item(item, parentName);
        if (job.folder) {
          if (folders.has(job.fullName)) continue;
          folders.add(job.fullName);
          if (Array.isArray(item.jobs)) collect(item.jobs, job.fullName);
          else pending.push(job.fullName);
        } else if (recent) {
          const builds = Array.isArray(item.builds) ? item.builds.slice(0, 3).map(summarizeBuild) : [];
          jobs.set(job.fullName, builds.map(build => ({ id: job.fullName + '#' + build.number, job, build })));
        } else {
          const build = item.lastBuild ? summarizeBuild(item.lastBuild) : null;
          const branch = item.definition?.scm?.branches?.[0]?.name ?? '';
          const scriptPath = item.definition?.scriptPath ?? '';
          jobs.set(job.fullName, [{ id: job.fullName, job: { ...job, branch, scriptPath }, build }]);
        }
      }
    };
    collect(root.jobs, folder);
    // Each tree includes two levels of folder contents. Fetch deeper containers in small batches.
    let remaining = 100;
    while (pending.length && remaining > 0) {
      const batch = pending.splice(0, Math.min(4, remaining));
      remaining -= batch.length;
      const results = await Promise.all(batch.map(async fullName => {
        try {
          return (await this.json(new URL('api/json', this.jobURL(fullName)), tree)).jobs;
        } catch (error) {
          this.signal?.throwIfAborted();
          if (error.code === 'login-required') throw error;
          failures.push(fullName);
          return [];
        }
      }));
      for (const [index, entries] of results.entries()) collect(entries, batch[index]);
    }
    failures.push(...pending);
    const rows = [...jobs.values()].flat().sort((a, b) =>
      (recent ? (b.build.timestamp ?? 0) - (a.build.timestamp ?? 0) : 0) || a.id.localeCompare(b.id));
    const views = (Array.isArray(root.views) ? root.views : []).flatMap(item => typeof item?.name === 'string' ? [item.name] : []);
    return { rows, views, folders: [...folders].sort(), failures: failures.sort() };
  }

  async browsePanel({ view = '', folder = '', mode = 'recent', status = 'all', query = '', page = 1, pageSize = 20, refresh } = {}, signal) {
    positiveInteger(page, '页码');
    positiveInteger(pageSize, '每页数量');
    if (pageSize > 200 || !['recent', 'jobs'].includes(mode) || !PANEL_STATUS_TABS.includes(status)
      || typeof view !== 'string' || typeof folder !== 'string' || (view && folder)) throw invalid('列表参数无效');
    signal?.throwIfAborted();
    if (refresh === true) this.panelCache.clear();
    const key = JSON.stringify([mode, view, folder]);
    let entry = this.panelCache.get(key);
    if (!entry || entry.expiresAt <= Date.now()) {
      entry = { expiresAt: Infinity, result: null };
      entry.result = this.panelCatalog({ view, folder, mode }).then(value => {
        entry.expiresAt = Date.now() + PANEL_CACHE_TTL;
        return value;
      }, error => {
        if (this.panelCache.get(key) === entry) this.panelCache.delete(key);
        throw error;
      });
      if (this.panelCache.size >= 16) this.panelCache.delete(this.panelCache.keys().next().value);
      this.panelCache.set(key, entry);
    }
    const { rows, ...metadata } = await entry.result;
    signal?.throwIfAborted();
    const needle = String(query).trim().toLowerCase();
    const matches = rows.filter(({ id, job, build }) =>
      [id, job.name, job.branch, job.scriptPath, build?.branch, build?.services, build?.changes, build?.trigger].join(' ').toLowerCase().includes(needle));
    const counts = Object.fromEntries(PANEL_STATUS_TABS.map(tab => [tab,
      tab === 'all' ? matches.length : matches.filter(row => row.build?.status === tab).length]));
    const filtered = status === 'all' ? matches : matches.filter(row => row.build?.status === status);
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    page = Math.min(page, totalPages);
    return { ...metadata, items: filtered.slice((page - 1) * pageSize, page * pageSize), page, pageSize, total, totalPages, counts };
  }

  async getJobConfigXml(job) {
    const response = await this.request(new URL('config.xml', this.jobURL(job)));
    if (!response.ok) { await response.body?.cancel(); throw readUpstreamError(response); }
    if (!/\bxml\b/i.test(response.headers.get('content-type') ?? '')) {
      await response.body?.cancel();
      throw new JenkinsError('unexpected-response', 'Jenkins 未返回 XML 配置');
    }
    const { text } = await readText(response, 2 * 1024 * 1024);
    return text;
  }

  async saveJobConfigXml(job, xml, original, backup, ensureCurrent) {
    if (typeof xml !== 'string' || Buffer.byteLength(xml) > 2 * 1024 * 1024) throw invalid('XML 配置无效或过大');
    const [old, next] = await Promise.all([inspectConfiguration(original, this.signal), inspectConfiguration(xml, this.signal)])
      .catch(() => { throw invalid('无法解析任务 XML'); });
    if (old.root !== next.root || /<\?xml[^>]+encoding\s*=\s*["'](?!utf-8["'])/i.test(xml)) throw invalid('任务类型或 XML 编码不匹配');
    const backupId = await backup(original);
    const headers = await this.crumbHeaders();
    if (await this.getJobConfigXml(job) !== original) throw invalid('审批期间配置已变化，请重新读取');
    ensureCurrent();
    const response = await this.request(new URL('config.xml', this.jobURL(job)), {
      method: 'POST', body: xml, headers: { ...headers, 'content-type': 'application/xml; charset=UTF-8' },
    });
    await response.body?.cancel();
    if (!response.ok) throw readUpstreamError(response);
    const saved = await this.getJobConfigXml(job);
    const normalize = value => value.replace(/\r\n/g, '\n').trim();
    if (normalize(saved) !== normalize(xml)) {
      const parsed = await inspectConfiguration(saved, this.signal).catch(() => null);
      if (parsed?.fingerprint !== next.fingerprint) {
        throw new JenkinsError('verify-failed', '回读 XML 与提交内容不同，原配置备份 ' + backupId);
      }
    }
    return { job, backupId, verified: true };
  }

  async pipeline(job) {
    try {
      const { repo, branch, scriptPath } = await inspectConfiguration(await this.getJobConfigXml(job), this.signal);
      return { repo: repo?.replace(/(https?:\/\/)[^/]+@/i, '$1'), branch, scriptPath };
    } catch { this.signal?.throwIfAborted(); return {}; }
  }

  async checkboxConfig(fullName) {
    const response = await this.request(new URL('config.xml', this.jobURL(fullName)), { headers: { accept: 'application/xml, text/xml' } });
    if (!response.ok || !/\bxml\b/i.test(response.headers.get('content-type') ?? '')) {
      await response.body?.cancel();
      return new Map();
    }
    const { text, truncated } = await readText(response, 2 * 1024 * 1024);
    return truncated ? new Map() : staticCheckboxChoices(text, this.signal);
  }

  async job(fullName, { includeParameters = true } = {}) {
    const fields = includeParameters ? JOB_FIELDS + JOB_PARAMETERS : JOB_FIELDS;
    const data = await this.json(new URL('api/json', this.jobURL(fullName)), fields);
    const checkedAt = Date.now();
    const item = this.item({ ...data, fullName: data.fullName ?? fullName });
    if (item.fullName !== fullName) throw new JenkinsError('mismatched-job', 'Jenkins 返回了不同的任务');
    const definitions = includeParameters ? definitionsOf(data) : [];
    const checkboxes = definitions.some(isCheckbox) ? await this.checkboxConfig(fullName).catch(() => {
      this.signal?.throwIfAborted();
      return new Map();
    }) : new Map();
    return {
      ...item,
      ...parameterDefinitions(definitions, checkboxes),
      builds: (Array.isArray(data.builds) ? data.builds : []).slice(0, 30).map(summarizeBuild),
      checkedAt,
    };
  }

  async queueItems() {
    const data = await this.json('queue/api/json', 'items[id,why,inQueueSince,task[url],' + SERVICE_FIELDS + ']');
    return Array.isArray(data.items) ? data.items : [];
  }

  async queue(fullName) {
    const expected = this.jobURL(fullName).pathname;
    return (await this.queueItems()).filter(item => this.taskPath(item?.task) === expected).map(summarizeQueueItem);
  }

  taskPath(task) {
    if (typeof task?.url !== 'string') return null;
    try { return this.resolve(task.url).pathname.replace(/\/?$/, '/'); } catch { return null; }
  }

  isTask(task, pathname) {
    return this.taskPath(task) === pathname;
  }

  async status(job, { buildNumber, queueId } = {}) {
    if (buildNumber !== undefined && queueId !== undefined) throw invalid('请指定构建号或队列号');
    const jobURL = this.jobURL(job.fullName);
    if (queueId !== undefined) {
      positiveInteger(queueId, '队列号');
      let queued;
      try {
        queued = await this.json('queue/item/' + queueId + '/api/json', 'id,why,cancelled,task[url],executable[number,url],' + SERVICE_FIELDS);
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
          return { state: 'queued', queueId, services: selectedServices(queued.actions), reason: typeof queued.why === 'string' ? queued.why : '' };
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
    const body = new URLSearchParams();
    for (const [name, value] of Object.entries(args)) {
      for (const item of Array.isArray(value) ? value : [value]) body.append(name, String(item));
    }
    const url = new URL(body.size > 0 ? 'buildWithParameters' : 'build', this.jobURL(job.fullName));
    const headers = await this.crumbHeaders();
    this.signal?.throwIfAborted();
    ensureCurrent();
    let response;
    try {
      response = await this.request(url, {
        method: 'POST', headers,
        body: body.size > 0 ? body : undefined,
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
