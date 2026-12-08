import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdir, realpath } from 'node:fs/promises';
import { basename, isAbsolute, join } from 'node:path';
import { promisify } from 'node:util';
import { RepositoryError, commitRow, sourceFailure } from './repository.js';

const exec = promisify(execFile);
const skip = new Set(['.git', 'node_modules', '.dev', 'target', 'dist', 'build', '.venv']);

async function git(cwd, args, signal, { maxBuffer = 8 * 1024 * 1024, optional = false, truncate = false } = {}) {
  try {
    const { stdout } = await exec('git', ['--no-pager', '--literal-pathspecs', '-c', 'log.showSignature=false', ...args], {
      cwd, signal, windowsHide: true, timeout: 15000, maxBuffer,
      env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_ALLOW_PROTOCOL: '', GIT_TERMINAL_PROMPT: '0' },
    });
    return stdout;
  } catch (error) {
    signal?.throwIfAborted();
    if (error.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER') {
      if (truncate) return error.stdout;
      throw new RepositoryError('too-large', 'Git 内容超过读取上限');
    }
    if (optional && typeof error.code === 'number' && !error.killed) return '';
    throw new RepositoryError('git-error', error.killed ? '本机 Git 响应超时' : '无法读取本机 Git 仓库，请检查 Git、仓库及引用');
  }
}

export async function validatePaths(paths, signal) {
  if (!paths.length) throw new RepositoryError('bad-request', '请填写本机仓库或扫描目录的绝对路径');
  for (const path of paths) {
    signal?.throwIfAborted();
    if (!isAbsolute(path)) throw new RepositoryError('bad-request', '扫描目录必须是绝对路径');
    try { await readdir(path); } catch { throw new RepositoryError('bad-request', '无法读取扫描目录：' + path); }
  }
}

export function originPath(origin, folder) {
  const url = origin.trim();
  let path;
  if (/^[\w+.-]+:\/\//u.test(url)) {
    try { path = new URL(url).pathname; } catch { /* Fall back to the checkout name. */ }
  } else {
    path = /^(?:[^@/]+@)?[\w.-]+:(?![\\/])(.+)$/u.exec(url)?.[1];
  }
  const name = path?.replace(/^\/+|\/+$/gu, '').replace(/\.git$/iu, '');
  return name?.includes('/') ? name : basename(folder);
}

async function discover(source, signal) {
  const found = new Map();
  const walked = new Map();
  const failed = [];
  async function visit(directory, remaining) {
    signal?.throwIfAborted();
    try {
      const folder = await realpath(directory);
      if ((walked.get(folder) ?? -1) >= remaining) return;
      walked.set(folder, remaining);
      const entries = await readdir(folder, { withFileTypes: true });
      if (entries.some(e => e.name === '.git' && (e.isDirectory() || e.isFile())) && !found.has(folder)) {
        const origin = await git(folder, ['remote', 'get-url', 'origin'], signal, { optional: true });
        const path = originPath(origin, folder);
        if (!source.repos.length || source.repos.includes(path) || source.repos.includes(basename(folder))) {
          const id = 'local-' + createHash('sha256').update(folder).digest('hex');
          found.set(folder, { id, path, folder });
        }
      }
      if (remaining > 0) {
        for (const entry of entries) {
          if (entry.isDirectory() && !entry.isSymbolicLink() && !skip.has(entry.name)) {
            await visit(join(folder, entry.name), remaining - 1);
          }
        }
      }
    } catch (error) {
      signal?.throwIfAborted();
      failed.push(sourceFailure(error, directory));
    }
  }
  for (const path of source.localPaths) await visit(path, source.maxDepth);
  return { repos: [...found.values()], failed };
}

export async function collectLocal(source, query, limits, signal) {
  const { repos, failed } = await discover(source, signal);
  const repositories = [];
  for (const { id, path, folder } of repos) {
    try {
      const configured = query.author.length ? query.author : source.commitEmails;
      const emails = configured.length ? configured : [(await git(folder, ['config', '--get', 'user.email'], signal, { optional: true })).trim()];
      if (!emails[0]) throw new RepositoryError('commit-email-missing', '请填写提交邮箱或设置 git config user.email');
      const accepted = new Set(emails.map(value => value.toLowerCase()));
      const log = await git(folder, ['log', '--all', '--no-color', '--no-notes', '--since=' + query.since, '--until=' + query.until,
        '--fixed-strings', '--regexp-ignore-case', ...emails.map(email => '--author=<' + email + '>'),
        '-z', '--format=%H%x00%ae%x00%aI%x00%s%x00%B', '--'], signal);
      const fields = log.split('\0');
      const commits = [];
      for (let i = 0; i + 4 < fields.length; i += 5) {
        const [sha, email, date, title, message] = fields.slice(i, i + 5);
        if (accepted.has(email.toLowerCase())) commits.push(commitRow(sha, title, message, date, null, limits));
      }
      if (commits.length) repositories.push({ id, path, commits });
    } catch (error) {
      signal?.throwIfAborted();
      failed.push(sourceFailure(error, path));
    }
  }
  return { repositories, checked: repos.length, failed };
}

export async function localDirectory(source, repo, signal) {
  const { repos } = await discover(source, signal);
  const matches = repos.filter(item => item.id === repo || item.path === repo);
  if (matches.length > 1) throw new RepositoryError('bad-request', '目录中有多个同名仓库，请使用采集结果的 repositories[].id');
  if (!matches.length) throw new RepositoryError('not-found', '该仓库不在已配置的扫描目录中');
  return matches[0].folder;
}

export async function localDiff(folder, args, limits, signal) {
  const show = ['show', '--no-color', '--no-ext-diff', '--no-textconv', '--format=', '--first-parent', '-M'];
  const names = await git(folder, [...show, '--name-status', '-z', args.sha, '--'], signal);
  const parts = names.split('\0');
  const files = [];
  let remaining = limits.diffChars;
  let selected = 0;
  for (let i = 0; i < parts.length && parts[i];) {
    const mode = parts[i++][0];
    const oldPath = parts[i++];
    const newPath = mode === 'R' || mode === 'C' ? parts[i++] : oldPath;
    const file = { old_path: oldPath, new_path: newPath, new_file: mode === 'A', deleted_file: mode === 'D', renamed_file: mode === 'R' };
    if (!args.file || args.file === oldPath || args.file === newPath) {
      if (++selected <= limits.diffFiles && !args.pathsOnly && remaining > 0) {
        file.diff = await git(folder, [...show, '--patch', args.sha, '--', ...new Set([oldPath, newPath])], signal,
          { maxBuffer: 4 * remaining + 16, truncate: true });
        remaining -= file.diff.length;
      }
    }
    files.push(file);
  }
  return files;
}

export async function localFile(folder, { ref, path }, limits, signal) {
  if (ref.startsWith('-') || ref.includes(':') || ref.includes('\0')) {
    throw new RepositoryError('bad-request', 'ref 必须是提交 SHA、标签或分支名');
  }
  const commit = await git(folder, ['rev-parse', '--verify', '--end-of-options', ref + '^{commit}'], signal);
  const object = commit.trim() + ':' + path;
  const type = await git(folder, ['cat-file', '-t', object], signal);
  if (type.trim() !== 'blob') throw new RepositoryError('bad-request', '请选择仓库内的文件');
  return git(folder, ['show', '--no-textconv', object], signal, { maxBuffer: limits.fileBytes });
}
