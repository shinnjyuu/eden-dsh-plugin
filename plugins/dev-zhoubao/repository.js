const DEFAULT_TIMEOUT_MS = 30_000;

export class RepositoryError extends Error {
  constructor(code, message, options) {
    super(message, options);
    this.name = 'RepositoryError';
    this.code = code;
  }
}

export function normalizeBaseURL(value, label = 'GitLab') {
  const raw = String(value ?? '').trim();
  if (!raw) throw new RepositoryError('bad-request', `请填写 ${label} 地址`);
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new RepositoryError('bad-request', `${label} 地址不是有效的 URL`);
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new RepositoryError('bad-request', `${label} 地址必须以 http:// 或 https:// 开头`);
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new RepositoryError('bad-request', `${label} 地址不能包含账号、查询参数或片段`);
  }
  const path = url.pathname.replace(/\/+$/u, '');
  return url.origin + path;
}

export async function readBody(response, as = 'json', label = 'GitLab', maxBytes = 16 * 1024 * 1024) {
  if (!response.ok) {
    // Release the response stream before the caller retries or moves to another source.
    await response.body?.cancel();
    if (response.status >= 300 && response.status < 400) {
      throw new RepositoryError('redirect', `${label} 入口发生了跳转，请填写 API 的实际地址`);
    }
    const remaining = response.headers.get('x-ratelimit-remaining');
    const retry = response.headers.get('retry-after');
    if (response.status === 429 || (response.status === 403 && (remaining === '0' || retry))) {
      const reset = response.headers.get('x-ratelimit-reset');
      let wait = '请稍后再试';
      if (retry && /^\d+$/u.test(retry)) wait = '请在 ' + retry + ' 秒后重试';
      else {
        const time = new Date(retry || Number(reset) * 1000);
        if ((retry || reset) && Number.isFinite(time.getTime())) wait = '请在 ' + time.toISOString() + ' 后重试';
      }
      throw new RepositoryError('rate-limited', label + ' 请求达到限额，' + wait);
    }
    if (response.status === 401) throw new RepositoryError('login-required', `${label} 登录信息无效或已过期`);
    if (response.status === 403) throw new RepositoryError('forbidden', `当前 ${label} 账号没有读取该内容的权限`);
    if (response.status === 404) throw new RepositoryError('not-found', `${label} 上不存在该资源`);
    throw new RepositoryError('upstream', `${label} 返回 HTTP ${response.status}`);
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body ?? []) {
    size += chunk.byteLength;
    if (size > maxBytes) throw new RepositoryError('too-large', label + ' 返回的内容超过读取上限');
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  if (as === 'text') return text;
  if (text === '') return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new RepositoryError('upstream', `${label} 返回的内容不是有效 JSON`);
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
    label = 'GitLab', extraHeaders = {},
  } = options;
  const headers = { accept: as === 'json' ? 'application/json' : 'text/plain', ...extraHeaders };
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
    if (error?.name === 'TimeoutError') throw new RepositoryError('timeout', label + ' 响应超时，请稍后再试');
    if (error?.name === 'AbortError') throw new RepositoryError('cancelled', label + ' 请求已取消');
    throw new RepositoryError('unreachable', '无法连接 ' + label + '，请检查服务器地址和网络');
  }
  return response;
}


export function stringList(value, separator) {
  return [...new Set((Array.isArray(value) ? value : String(value ?? '').split(separator))
    .map(item => String(item).trim()).filter(Boolean))];
}

export function commitRow(sha, title, message, authoredDate, webUrl, limits) {
  const clean = (value, length) => String(value ?? '').replace(/\s+/gu, ' ').trim().slice(0, length);
  return { sha, shortId: sha.slice(0, 8), title: clean(title, 200), message: clean(message, limits.messageChars),
    authoredDate: authoredDate ?? null, webUrl: webUrl ?? null };
}

export function sourceFailure(error, repository) {
  return { repository, code: error.code ?? 'unavailable',
    message: error instanceof RepositoryError ? error.message : '仓库读取失败，请检查连接后重试' };
}
