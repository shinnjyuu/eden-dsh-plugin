import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { JenkinsClient, JenkinsError, normalizeConnection } from './jenkins.js';

const RECORD_KEY = 'jenkins-panel/default';
const RECORD_FORMAT = 'jenkins-panel.dpapi.v1';

function protectWithWindows(operation, bytes) {
  if (process.platform !== 'win32') {
    throw new JenkinsError('credential-store-unavailable', '此连接需要伊甸 Windows 版的本机凭据存储');
  }
  const shell = join(process.env.SystemRoot ?? 'C:\\Windows', 'System32/WindowsPowerShell/v1.0/powershell.exe');
  const script = [
    "$ErrorActionPreference = 'Stop'",
    'Add-Type -AssemblyName System.Security',
    '$bytes = [Convert]::FromBase64String([Console]::In.ReadToEnd())',
    "$entropy = [Text.Encoding]::UTF8.GetBytes('eden/jenkins-panel/connection/v1')",
    '$scope = [Security.Cryptography.DataProtectionScope]::CurrentUser',
    '$result = [Security.Cryptography.ProtectedData]::' + operation + '($bytes, $entropy, $scope)',
    '[Console]::Out.Write([Convert]::ToBase64String($result))',
  ].join('\n');
  return new Promise((resolve, reject) => {
    const child = execFile(shell, ['-NoProfile', '-NonInteractive', '-Command', script], {
      windowsHide: true, timeout: 12_000, maxBuffer: 4 * 1024 * 1024,
    }, (error, stdout) => {
      const result = stdout.trim();
      if (error || !/^[A-Za-z0-9+/]+=*$/.test(result)) {
        reject(new JenkinsError('credential-store-unavailable', '无法使用当前 Windows 用户的本机凭据存储'));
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

/** A captured snapshot represents the exact connection a pending construction approval was issued for. */
export function createConnections(credentials, protection = windowsCredentialProtection) {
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
      if (typeof data.id !== 'string' || !data.id) throw new Error('Missing connection identity');
      current = Object.freeze({ ...normalizeConnection(data), id: data.id });
    } catch {
      recoveryMessage = '无法恢复已保存的 Jenkins 连接，请重新连接';
    }
  })();

  async function status() {
    await load;
    if (!current) return { configured: false, recoveryMessage };
    return { configured: true, id: current.id, baseURL: current.baseURL, username: current.username, authMode: current.authMode };
  }

  return {
    status,
    async get() {
      await load;
      if (!current) throw new JenkinsError('not-configured', recoveryMessage || '请先连接 Jenkins');
      return current;
    },
    isCurrent(snapshot) {
      return current === snapshot;
    },
    save(input, signal) {
      const change = write.then(async () => {
        await load;
        const proposed = normalizeConnection(input);
        await new JenkinsClient(proposed, signal).verifyConnection();
        const sameIdentity = current?.baseURL === proposed.baseURL && current.username === proposed.username;
        const candidate = Object.freeze({ ...proposed, id: sameIdentity ? current.id : randomUUID() });
        const value = await protection.seal(JSON.stringify(candidate));
        signal?.throwIfAborted();
        try {
          await credentials.modifyRecord(RECORD_KEY, async () => ({ kind: 'grant', payload: { format: RECORD_FORMAT, value } }));
        } catch {
          throw new JenkinsError('save-failed', '无法保存 Jenkins 连接，请检查本机凭据存储');
        }
        current = candidate;
        recoveryMessage = '';
        return status();
      });
      write = change.catch(() => {});
      return change;
    },
  };
}
