import { execFile } from 'node:child_process';
import { join } from 'node:path';
import {
  GitLabError, exchangePassword, fetchWhoAmI, httpRequest, normalizeBaseURL, readBody, refreshOAuth,
} from './gitlab.js';

const RECORD_KEY = 'dev-zhoubao/gitlab';
const RECORD_FORMAT = 'dev-zhoubao.gitlab.v1';
/** Refresh this many seconds before expiry so a request never races the clock. */
const REFRESH_MARGIN_SECONDS = 60;

function protectWithWindows(operation, bytes) {
  if (process.platform !== 'win32') {
    throw new GitLabError('credential-store-unavailable', '此连接需要伊甸 Windows 版的本机凭据存储');
  }
  const shell = join(process.env.SystemRoot ?? 'C:\\Windows', 'System32/WindowsPowerShell/v1.0/powershell.exe');
  const script = [
    "$ErrorActionPreference = 'Stop'",
    'Add-Type -AssemblyName System.Security',
    '$bytes = [Convert]::FromBase64String([Console]::In.ReadToEnd())',
    "$entropy = [Text.Encoding]::UTF8.GetBytes('eden/dev-zhoubao/gitlab/v1')",
    '$scope = [Security.Cryptography.DataProtectionScope]::CurrentUser',
    '$result = [Security.Cryptography.ProtectedData]::' + operation + '($bytes, $entropy, $scope)',
    '[Console]::Out.Write([Convert]::ToBase64String($result))',
  ].join('\n');
  return new Promise((resolve, reject) => {
    const child = execFile(shell, ['-NoProfile', '-NonInteractive', '-Command', script], {
      windowsHide: true, timeout: 12_000, maxBuffer: 64 * 1024,
    }, (error, stdout) => {
      const result = stdout.trim();
      if (error || !/^[A-Za-z0-9+/]+=*$/u.test(result)) {
        reject(new GitLabError('credential-store-unavailable', '无法使用当前 Windows 用户的本机凭据存储'));
        return;
      }
      resolve(Buffer.from(result, 'base64'));
    });
    child.stdin.on('error', () => {});
    child.stdin.end(bytes.toString('base64'));
  });
}

export const windowsCredentialProtection = {
  async seal(value) {
    return (await protectWithWindows('Protect', Buffer.from(value, 'utf8'))).toString('base64');
  },
  async open(value) {
    return (await protectWithWindows('Unprotect', Buffer.from(value, 'base64'))).toString('utf8');
  },
};

/**
 * Owns the GitLab connection: the sealed grant record, token refresh and the
 * single authenticated request path both the panel and the tools use. Tokens
 * never leave this module; callers only receive display state.
 */
export function createConnections(credentials, protection = windowsCredentialProtection, options = {}) {
  const fetchImpl = options.fetch ?? ((...args) => globalThis.fetch(...args));
  let current = null;
  let recoveryMessage = '';
  let write = Promise.resolve();

  const load = (async () => {
    try {
      const record = await credentials.readRecord(RECORD_KEY);
      if (record === undefined) return;
      if (record.kind !== 'grant' || record.payload?.format !== RECORD_FORMAT || typeof record.payload.value !== 'string') {
        throw new Error('Unknown credential format');
      }
      const data = JSON.parse(await protection.open(record.payload.value));
      if (typeof data.baseURL !== 'string' || !data.baseURL || typeof data.accessToken !== 'string' || !data.accessToken) {
        throw new Error('Missing connection identity');
      }
      current = Object.freeze(data);
    } catch {
      recoveryMessage = '无法恢复已保存的 GitLab 连接，请重新登录';
    }
  })();

  async function persist(next) {
    const value = await protection.seal(JSON.stringify(next));
    try {
      await credentials.modifyRecord(RECORD_KEY, async () => ({ kind: 'grant', payload: { format: RECORD_FORMAT, value } }));
    } catch {
      throw new GitLabError('save-failed', '无法保存 GitLab 连接，请检查本机凭据存储');
    }
    current = Object.freeze(next);
    recoveryMessage = '';
  }

  function view(connection) {
    return {
      baseURL: connection.baseURL,
      account: connection.account,
      username: connection.username ?? null,
      commitEmail: connection.commitEmail ?? null,
      authMode: connection.authMode,
    };
  }

  async function status() {
    await load;
    if (!current) return recoveryMessage ? { configured: false, recoveryMessage } : { configured: false };
    return { configured: true, ...view(current) };
  }

  async function refresh(snapshot, signal) {
    if (!snapshot.refreshToken) throw new GitLabError('login-required', '登录已过期，请重新登录 GitLab');
    let tokens;
    try {
      tokens = await refreshOAuth(snapshot.baseURL, snapshot.refreshToken, { signal, fetchImpl });
    } catch (error) {
      if (error instanceof GitLabError && error.code === 'login-required') {
        throw new GitLabError('login-required', '登录已过期，请重新登录 GitLab');
      }
      throw error;
    }
    const next = {
      ...snapshot,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken ?? snapshot.refreshToken,
      expiresAt: tokens.expiresAt,
      scope: tokens.scope ?? snapshot.scope,
    };
    await persist(next);
    return next;
  }

  async function accessToken(snapshot, signal) {
    if (snapshot.authMode === 'pat') return snapshot.accessToken;
    const now = Math.floor(Date.now() / 1000);
    if (!Number.isFinite(snapshot.expiresAt) || snapshot.expiresAt - REFRESH_MARGIN_SECONDS > now) {
      return snapshot.accessToken;
    }
    return (await refresh(snapshot, signal)).accessToken;
  }

  async function send(path, { signal, as = 'json' } = {}) {
    const snapshot = current;
    if (!snapshot) throw new GitLabError('not-configured', recoveryMessage || '请先在开发周报面板登录 GitLab');
    const token = await accessToken(snapshot, signal);
    const response = await httpRequest(snapshot.baseURL, path, {
      token,
      authMode: snapshot.authMode === 'pat' ? 'pat' : 'bearer',
      as,
      signal,
      fetchImpl,
    });
    return readBody(response, as);
  }

  /** Authenticated read; an expired OAuth token refreshes once and retries once. */
  async function api(path, requestOptions = {}) {
    try {
      return await send(path, requestOptions);
    } catch (error) {
      if (!(error instanceof GitLabError) || error.code !== 'login-required') throw error;
      const snapshot = current;
      if (!snapshot || snapshot.authMode === 'pat' || !snapshot.refreshToken) throw error;
      await refresh(snapshot, requestOptions.signal);
      return send(path, requestOptions);
    }
  }

  return {
    status,
    api,
    isCurrent(snapshot) {
      return current === snapshot;
    },
    async get() {
      await load;
      if (!current) throw new GitLabError('not-configured', recoveryMessage || '请先在开发周报面板登录 GitLab');
      return current;
    },
    async clear() {
      await load;
      current = null;
      recoveryMessage = '';
      try {
        await credentials.deleteRecord(RECORD_KEY);
      } catch {
        throw new GitLabError('save-failed', '无法删除本机 GitLab 凭据');
      }
      return { configured: false };
    },
    save(input, signal) {
      const change = write.then(async () => {
        await load;
        const baseURL = normalizeBaseURL(input.baseURL);
        const account = String(input.account ?? '').trim();
        const secret = String(input.secret ?? '');
        const authMode = input.authMode === 'pat' ? 'pat' : 'oauth';
        if (!account) throw new GitLabError('bad-request', '请填写 GitLab 账号');
        if (!secret) throw new GitLabError('bad-request', authMode === 'pat' ? '请填写访问令牌' : '请填写密码');
        if (authMode === 'oauth' && new URL(baseURL).protocol === 'http:' && input.allowInsecure !== true) {
          throw new GitLabError('insecure', '当前地址使用 HTTP，密码会明文过网。改用 HTTPS，或确认这是可信内网后再继续。');
        }
        let candidate;
        if (authMode === 'pat') {
          const me = await fetchWhoAmI(baseURL, { token: secret, authMode: 'pat', fetchImpl, signal });
          candidate = {
            baseURL, authMode, account, accessToken: secret, refreshToken: null, expiresAt: null, scope: null,
            username: me.username, commitEmail: me.commitEmail,
          };
        } else {
          const tokens = await exchangePassword(baseURL, { username: account, password: secret }, { fetchImpl, signal });
          signal?.throwIfAborted();
          const me = await fetchWhoAmI(baseURL, { token: tokens.accessToken, authMode: 'bearer', fetchImpl, signal });
          candidate = {
            baseURL, authMode, account,
            accessToken: tokens.accessToken, refreshToken: tokens.refreshToken,
            expiresAt: tokens.expiresAt, scope: tokens.scope,
            username: me.username, commitEmail: me.commitEmail,
          };
        }
        const override = String(input.commitEmail ?? '').trim();
        if (override) candidate.commitEmail = override;
        await persist(candidate);
        return { configured: true, ...view(candidate) };
      });
      write = change.catch(() => {});
      return change;
    },
  };
}
