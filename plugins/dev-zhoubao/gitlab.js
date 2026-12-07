/**
 * Read-only GitLab REST helpers: URL validation, OAuth password/refresh
 * exchange, and the paginated endpoints a weekly report needs. Authentication
 * state lives in connection.js; every function here takes an injected
 * `request` or `fetchImpl` so the rules stay testable without a server.
 */

const DEFAULT_TIMEOUT_MS = 30_000;

export class GitLabError extends Error {
  constructor(code, message, options) {
    super(message, options);
    this.name = 'GitLabError';
    this.code = code;
  }
}

export function normalizeBaseURL(value) {
  const raw = String(value ?? '').trim();
  if (!raw) throw new GitLabError('bad-request', '请填写 GitLab 地址');
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new GitLabError('bad-request', 'GitLab 地址不是有效的 URL');
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new GitLabError('bad-request', 'GitLab 地址必须以 http:// 或 https:// 开头');
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new GitLabError('bad-request', 'GitLab 地址不能包含账号、查询参数或片段');
  }
  const path = url.pathname.replace(/\/+$/u, '');
  return url.origin + path;
}

function query(params) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value));
  }
  return search.toString();
}

export async function readBody(response, as = 'json') {
  if (response.status >= 300 && response.status < 400) {
    throw new GitLabError('redirect', 'GitLab 入口发生了跳转，请填写 API 的实际地址');
  }
  if (response.status === 401) throw new GitLabError('login-required', 'GitLab 登录信息无效或已过期');
  if (response.status === 403) throw new GitLabError('forbidden', '当前 GitLab 账号没有读取该内容的权限');
  if (response.status === 404) throw new GitLabError('not-found', 'GitLab 上不存在该资源');
  if (!response.ok) throw new GitLabError('upstream', `GitLab 返回 HTTP ${response.status}`);
  const text = await response.text();
  if (as === 'text') return text;
  if (text === '') return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new GitLabError('upstream', 'GitLab 返回的内容不是有效 JSON');
  }
}

/**
 * One HTTP round trip with a hard timeout, redirects refused and bounded error
 * text: response bodies never reach the caller unless they parse as JSON.
 */
export async function httpRequest(baseURL, path, options = {}) {
  const {
    method = 'GET', token, authMode = 'bearer', body, contentType,
    as = 'json', signal, fetchImpl = globalThis.fetch, timeoutMs = DEFAULT_TIMEOUT_MS,
  } = options;
  const headers = { accept: as === 'json' ? 'application/json' : 'text/plain' };
  if (token) {
    if (authMode === 'pat') headers['private-token'] = token;
    else headers.authorization = `Bearer ${token}`;
  }
  if (contentType) headers['content-type'] = contentType;
  const timeout = AbortSignal.timeout(timeoutMs);
  const composed = signal === undefined ? timeout : AbortSignal.any([signal, timeout]);
  let response;
  try {
    response = await fetchImpl(baseURL + path, { method, headers, body, signal: composed, redirect: 'manual' });
  } catch (error) {
    signal?.throwIfAborted();
    if (error?.name === 'TimeoutError') throw new GitLabError('timeout', 'GitLab 响应超时，请稍后再试');
    if (error?.name === 'AbortError') throw new GitLabError('cancelled', 'GitLab 请求已取消');
    throw new GitLabError('unreachable', '无法连接 GitLab，请检查服务器地址和网络');
  }
  return response;
}

export function oauthTokens(data) {
  if (!data || typeof data.access_token !== 'string' || !data.access_token
    || String(data.token_type ?? 'bearer').toLowerCase() !== 'bearer') {
    throw new GitLabError('login-required', 'GitLab 没有返回有效的访问令牌');
  }
  const expiresIn = Number(data.expires_in);
  if (!Number.isFinite(expiresIn) || expiresIn <= 0) {
    throw new GitLabError('login-required', 'GitLab 没有返回令牌有效期');
  }
  const created = Number.isFinite(Number(data.created_at)) ? Number(data.created_at) : Math.floor(Date.now() / 1000);
  return {
    accessToken: data.access_token,
    refreshToken: typeof data.refresh_token === 'string' && data.refresh_token ? data.refresh_token : null,
    expiresAt: created + expiresIn,
    scope: typeof data.scope === 'string' ? data.scope : 'read_api',
  };
}

export async function exchangePassword(baseURL, credentials, options = {}) {
  const form = new URLSearchParams({
    grant_type: 'password',
    username: credentials.username,
    password: credentials.password,
    scope: 'read_api',
  }).toString();
  const response = await httpRequest(baseURL, '/oauth/token', {
    method: 'POST', body: form, contentType: 'application/x-www-form-urlencoded', ...options,
  });
  return oauthTokens(await readBody(response, 'json'));
}

/**
 * GitLab rotates the refresh token on every use; the caller must persist the
 * returned pair before the next request.
 */
export async function refreshOAuth(baseURL, refreshToken, options = {}) {
  const form = new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }).toString();
  const response = await httpRequest(baseURL, '/oauth/token', {
    method: 'POST', body: form, contentType: 'application/x-www-form-urlencoded', ...options,
  });
  return oauthTokens(await readBody(response, 'json'));
}

export async function fetchWhoAmI(baseURL, options = {}) {
  const response = await httpRequest(baseURL, '/api/v4/user', options);
  const user = await readBody(response, 'json');
  if (!user || typeof user.username !== 'string') {
    throw new GitLabError('upstream', 'GitLab 没有返回账号信息');
  }
  const email = [user.commit_email, user.email].find(value => typeof value === 'string' && value !== '') ?? '';
  return {
    username: user.username,
    name: typeof user.name === 'string' ? user.name : user.username,
    commitEmail: email,
  };
}

/** Endpoint table over an injected `request(path, options)` from connection.js. */
export function createEndpoints(request) {
  return {
    whoami: options => request('/api/v4/user', options),
    projects: (params, options) => request('/api/v4/projects?' + query(params), options),
    commits: (projectId, params, options) => request(`/api/v4/projects/${projectId}/repository/commits?` + query(params), options),
    diff: (projectId, sha, params, options) => request(`/api/v4/projects/${projectId}/repository/commits/${encodeURIComponent(sha)}/diff?` + query(params), options),
    rawFile: (projectId, path, params, options) => request(
      `/api/v4/projects/${projectId}/repository/files/${encodeURIComponent(path)}/raw?` + query(params),
      { ...options, as: 'text' },
    ),
  };
}

/**
 * Follows every page of a list endpoint, and fails instead of returning a
 * partial list when the server repeats a page or exceeds the page budget.
 */
export async function collectPages(fetchPage, { pageSize = 100, maxPages = 50 } = {}) {
  const rows = [];
  let previous = null;
  for (let page = 1; page <= maxPages; page += 1) {
    const batch = await fetchPage(page);
    if (!Array.isArray(batch)) throw new GitLabError('upstream', 'GitLab 列表接口没有返回数组');
    const fingerprint = JSON.stringify(batch);
    if (batch.length > 0 && fingerprint === previous) {
      throw new GitLabError('upstream', 'GitLab 重复返回同一页，结果不完整');
    }
    rows.push(...batch);
    if (batch.length < pageSize) return rows;
    previous = fingerprint;
  }
  throw new GitLabError('upstream', 'GitLab 结果页数超出上限，结果不完整');
}
