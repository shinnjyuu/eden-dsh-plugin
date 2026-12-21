import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { exchangePassword, refreshOAuth } from './gitlab.js';
import { RepositoryError, normalizeBaseURL, stringList } from './repository.js';

import { identity, providerInfo, remoteRequest } from './providers.js';
import { normalizeLocalPaths, validatePaths } from './local-git.js';

const RECORD_KEY = 'dev-zhoubao/sources';
const RECORD_FORMAT = 'dev-zhoubao.sources.v2';
const LOCAL_RECORD_FORMAT = 'dev-zhoubao.sources.local.v1';
const LEGACY_KEY = 'dev-zhoubao/gitlab';
/** Refresh this many seconds before expiry so a request never races the clock. */
const REFRESH_MARGIN_SECONDS = 60;

function protectWithWindows(operation, bytes) {
  if (process.platform !== 'win32') {
    throw new RepositoryError('credential-store-unavailable', '此连接需要伊甸 Windows 版的本机凭据存储');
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
      windowsHide: true, timeout: 12_000, maxBuffer: 8 * 1024 * 1024,
    }, (error, stdout) => {
      const result = stdout.trim();
      if (error || !/^[A-Za-z0-9+/]+=*$/u.test(result)) {
        reject(new RepositoryError('credential-store-unavailable', '无法使用当前 Windows 用户的本机凭据存储'));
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

function view(source) {
  const { id, name, provider, enabled, baseURL, localPaths, maxDepth, account, username, commitEmails, repos, authMode, commitEmail } = source;
  return {
    id,
    name,
    provider,
    enabled,
    ...(baseURL !== undefined ? { baseURL } : {}),
    localPaths: [...(localPaths ?? [])],
    ...(maxDepth !== undefined ? { maxDepth } : {}),
    ...(account !== undefined ? { account } : {}),
    ...(username !== undefined ? { username } : {}),
    commitEmails: [...commitEmails],
    repos: [...repos],
    ...(authMode !== undefined ? { authMode } : {}),
    ...(commitEmail !== undefined ? { commitEmail } : {}),
    hasSecret: Boolean(source.accessToken),
  };
}

export function createConnections(credentials, protection = windowsCredentialProtection, options = {}) {
  const fetchImpl = options.fetch ?? ((...args) => globalThis.fetch(...args));
  const localStorage = protection === windowsCredentialProtection && process.platform !== 'win32';
  let sources = [];
  let revision = 0;
  let queue = Promise.resolve();

  async function persist(next, changed = true) {
    const localOnly = localStorage && next.every(source => source.provider === 'local');
    const format = localOnly ? LOCAL_RECORD_FORMAT : RECORD_FORMAT;
    const json = JSON.stringify(next);
    const value = localOnly ? json : await protection.seal(json);
    try {
      await credentials.modifyRecord(RECORD_KEY, () => ({ kind: 'grant', payload: { format, value } }));
    } catch {
      throw new RepositoryError('save-failed', '无法保存仓库配置，请检查本机凭据存储');
    }
    sources = next;
    if (changed) revision++;
  }

  async function unpack(record, format) {
    if (record.kind !== 'grant' || record.payload?.format !== format || typeof record.payload.value !== 'string') {
      throw new Error('Unknown credential format');
    }
    return JSON.parse(format === LOCAL_RECORD_FORMAT ? record.payload.value : await protection.open(record.payload.value));
  }

  async function load() {
    const record = await credentials.readRecord(RECORD_KEY);
    if (record != null) {
      const localOnly = record.payload?.format === LOCAL_RECORD_FORMAT;
      const data = await unpack(record, localOnly ? LOCAL_RECORD_FORMAT : RECORD_FORMAT);
      if (!Array.isArray(data) || data.some(s => !s.id || !Object.hasOwn(providerInfo, s.provider)
        || !Array.isArray(s.commitEmails) || !Array.isArray(s.repos)
        || (localOnly && (s.provider !== 'local' || s.accessToken || s.refreshToken)))) throw new Error('Invalid sources');
      sources = data;
      return;
    }
    const legacy = await credentials.readRecord(LEGACY_KEY);
    if (legacy == null) return;
    const old = await unpack(legacy, 'dev-zhoubao.gitlab.v1');
    if (!old.baseURL || !old.accessToken) throw new Error('Invalid legacy connection');
    await persist([{ ...old, id: 'gitlab-legacy', name: 'GitLab', provider: 'gitlab', enabled: true,
      commitEmails: stringList(old.commitEmail, ','), repos: [] }]);
    await credentials.deleteRecord(LEGACY_KEY);
  }

  // A failed read never authorizes overwriting a saved credential.
  let loading;
  async function ready() {
    loading ??= load().catch(() => {
      loading = undefined;
      throw new RepositoryError('credential-store-unavailable', '无法恢复已保存的仓库配置，请检查本机凭据存储后重试');
    });
    return loading;
  }

  function serialized(work) {
    const next = queue.then(ready).then(work);
    queue = next.catch(() => {});
    return next;
  }
  function find(id) {
    const source = sources.find(s => s.id === id);
    if (!source) throw new RepositoryError('not-found', '仓库源不存在');
    return source;
  }
  function replace(source, changed = true) {
    return persist(sources.some(s => s.id === source.id)
      ? sources.map(s => s.id === source.id ? source : s) : [...sources, source], changed);
  }
  function needsRefresh(source) {
    return source.authMode === 'oauth' && source.expiresAt && source.expiresAt <= Date.now() / 1000 + REFRESH_MARGIN_SECONDS;
  }

  // All refreshes and edits use the same writer. A concurrent reader can reuse a rotated token.
  async function rotate(snapshot, signal) {
    const current = find(snapshot.id);
    if (snapshot !== current) {
      if (snapshot.baseURL !== current.baseURL || snapshot.account !== current.account || snapshot.provider !== current.provider
        || !current.enabled) throw new RepositoryError('changed', '仓库配置已更改，请重新读取');
      return current;
    }
    if (!current.refreshToken) throw new RepositoryError('login-required', '登录已过期，请重新登录 GitLab');
    const grant = await refreshOAuth(current.baseURL, current.refreshToken, { fetchImpl, signal });
    const next = { ...current, ...grant, refreshToken: grant.refreshToken || current.refreshToken };
    await replace(next, false);
    return next;
  }
  async function authenticated(source, path, opts, rotateGrant) {
    let current = needsRefresh(source) ? await rotateGrant(source, opts.signal) : source;
    try {
      return await remoteRequest(current, path, opts, fetchImpl);
    } catch (error) {
      if (error.code !== 'login-required' || current.authMode !== 'oauth' || !current.refreshToken) throw error;
      current = await rotateGrant(current, opts.signal);
      return remoteRequest(current, path, opts, fetchImpl);
    }
  }

  function assertRevision(expected) {
    if (expected !== revision) throw new RepositoryError('changed', '仓库配置已更改，请重新读取');
  }

  async function api(id, path, opts = {}, expected = revision) {
    await ready();
    assertRevision(expected);
    const value = await authenticated(find(id), path, opts, (source, signal) => serialized(() => {
      assertRevision(expected);
      return rotate(source, signal);
    }));
    assertRevision(expected);
    return value;
  }

  async function testSource(id, signal) {
    await ready();
    const source = find(id);
    if (source.provider === 'local') await validatePaths(source.localPaths, signal);
    else await identity(source.provider, (path, opts) => api(id, path, opts), signal);
    return view(find(id));
  }

  function saveSource(input, signal, expectedRevision) {
    return serialized(async () => {
      if (expectedRevision !== undefined) assertRevision(expectedRevision);
      const old = input.id ? find(input.id) : null;
      const provider = input.provider ?? old?.provider;
      if (!Object.hasOwn(providerInfo, provider)) throw new RepositoryError('bad-request', '请选择仓库类型');
      const info = providerInfo[provider];
      const source = { id: old?.id ?? randomUUID(), provider,
        name: String(input.name ?? old?.name ?? '').trim() || info.name,
        enabled: input.enabled ?? old?.enabled ?? true,
        repos: stringList(input.repos ?? old?.repos, /\r?\n/u),
        commitEmails: stringList(input.commitEmails ?? input.commitEmail ?? old?.commitEmails, ',').map(s => s.toLowerCase()) };
      if (typeof source.enabled !== 'boolean') throw new RepositoryError('bad-request', '启用状态无效');
      if (source.commitEmails.some(s => !/^[^\s@]+@[^\s@]+$/u.test(s))) throw new RepositoryError('bad-request', '提交邮箱格式无效');
      if (provider === 'local') {
        const paths = input.localPaths ?? old?.localPaths;
        source.localPaths = normalizeLocalPaths(Array.isArray(paths) ? paths : stringList(paths, /\r?\n/u));
        source.maxDepth = Math.max(1, Math.min(4, Number(input.maxDepth ?? old?.maxDepth ?? 2)));
        if (!Number.isInteger(source.maxDepth)) throw new RepositoryError('bad-request', '扫描深度必须是整数');
        await validatePaths(source.localPaths, signal);
      } else {
        const sameProvider = provider === old?.provider;
        let url = normalizeBaseURL(input.baseURL ?? (sameProvider && old.baseURL || info.url), info.name);
        if (info.prefix && url.endsWith(info.prefix)) url = url.slice(0, -info.prefix.length);
        if (provider === 'github' && new URL(url).pathname === '/' && url !== info.url) url += '/api/v3';
        const authMode = provider === 'gitlab' ? input.authMode ?? (sameProvider && old.authMode || 'oauth') : 'pat';
        if (!['pat', 'oauth'].includes(authMode)) throw new RepositoryError('bad-request', '认证方式无效');
        const account = String(input.account ?? (sameProvider && old.account || '')).trim();
        const secret = String(input.secret ?? '');
        Object.assign(source, { baseURL: url, account, authMode });
        const request = (path, opts) => remoteRequest(source, path, opts, fetchImpl);
        let me;
        if (!secret) {
          if (!old?.accessToken || !sameProvider || old.baseURL !== url || old.authMode !== authMode || old.account !== account) {
            throw new RepositoryError('bad-request', '请为此地址和账号填写凭据');
          }
          me = await identity(provider, (path, opts) => authenticated(old, path, opts, rotate), signal);
          const { accessToken, refreshToken, expiresAt, scope } = find(old.id);
          Object.assign(source, { accessToken, refreshToken, expiresAt, scope });
        } else {
          if (authMode === 'oauth') {
            if (!account) throw new RepositoryError('bad-request', '请填写 GitLab 账号');
            if (url.startsWith('http:') && input.allowInsecure !== true) {
              throw new RepositoryError('insecure', '请确认可信内网后再通过 HTTP 传输密码');
            }
            Object.assign(source, await exchangePassword(url, { username: account, password: secret }, { signal, fetchImpl }));
          } else source.accessToken = secret;
          me = await identity(provider, request, signal);
        }
        Object.assign(source, me);
        source.account ||= me.username;
      }
      signal?.throwIfAborted();
      await replace(source);
      return view(source);
    });
  }

  // Start migration when the host loads. A later read retries transient storage failures.
  void ready().catch(() => {});
  return {
    list: async () => { await ready(); return sources.map(view); },
    get: async id => { await ready(); return view(find(id)); },
    snapshot: async () => { await ready(); return { sources: sources.map(view), revision }; },
    assertRevision,
    api, saveSource, testSource,
    toggleSource: (id, enabled) => serialized(async () => {
      if (typeof enabled !== 'boolean') throw new RepositoryError('bad-request', '启用状态无效');
      const source = { ...find(id), enabled };
      await replace(source);
      return view(source);
    }),
    deleteSource: id => serialized(async () => {
      find(id);
      await persist(sources.filter(s => s.id !== id));
      return { deleted: true };
    }),
  };
}
