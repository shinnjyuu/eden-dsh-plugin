import { RepositoryError as GitLabError, httpRequest, readBody } from './repository.js';
export { RepositoryError as GitLabError, normalizeBaseURL, httpRequest, readBody } from './repository.js';

function query(params) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value));
  }
  return search.toString();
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
