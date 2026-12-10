import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, constants, readdir, realpath, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import { basename, dirname, isAbsolute, join, parse, posix, resolve, sep, win32 } from 'node:path';
import { promisify } from 'node:util';
import { RepositoryError, commitRow, sourceFailure } from './repository.js';

const exec = promisify(execFile);
const skip = new Set(['.git', 'node_modules', '.dev', 'target', 'dist', 'build', '.venv']);
const scanSkip = new Set([...skip, 'windows', 'program files', 'program files (x86)', 'programdata', 'appdata',
  '$recycle.bin', 'system volume information', 'perflogs', 'recovery', 'msocache', 'windowsapps', 'onedrivetemp',
  '__pycache__', 'library', 'applications']);
const codeFolders = ['code', 'dev', 'Development', 'projects', 'project', 'work', 'workspace', 'workspaces',
  'repos', 'repo', 'src', 'git', 'github', 'gitlab', 'gitee'];
const codeFolderNames = new Set(codeFolders.map(name => name.toLowerCase()));
const windows = process.platform === 'win32';
const gitEnvironment = { GIT_NO_LAZY_FETCH: '1', GIT_ALLOW_PROTOCOL: '', GIT_TERMINAL_PROMPT: '0' };
const maxScanRepos = 200;
const maxScanDirectories = 4000;
const metadataWorkers = 6;
const compareNames = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }) || a.localeCompare(b, 'en');
const validWslDistro = distro => Boolean(distro) && !distro.startsWith('-') && !/[\x00-\x1f\\/]/u.test(distro);
const wslHome = distro => '\\\\wsl.localhost\\' + distro + '\\home';

export function parseWslPath(targetPath, platform = process.platform) {
  if (platform !== 'win32' || typeof targetPath !== 'string') return null;
  const match = /^\\\\(?:wsl\.localhost|wsl\$)\\([^\\]+)(?:\\(.*))?$/isu.exec(targetPath.replaceAll('/', '\\'));
  if (!match || !validWslDistro(match[1])) return null;
  const [, distro, subpath = ''] = match;
  const linuxPath = ('/' + subpath.replaceAll('\\', '/')).replace(/\/+/gu, '/').replace(/\/$/u, '') || '/';
  return { distro, linuxPath };
}

function pathKey(path) {
  if (!windows) return path;
  const wsl = parseWslPath(path);
  return wsl ? '\\\\wsl.localhost\\' + wsl.distro.toLowerCase() + wsl.linuxPath.replaceAll('/', '\\') : path.toLowerCase();
}

export function normalizeLocalPaths(paths) {
  const unique = new Map();
  for (const input of paths) {
    if (typeof input !== 'string' || !isAbsolute(input) || input.includes('\0')) {
      throw new RepositoryError('bad-request', '扫描目录必须是有效的绝对路径');
    }
    const path = resolve(input);
    const key = pathKey(path);
    if (!unique.has(key)) unique.set(key, path);
  }
  return [...unique.values()];
}

async function readDirectory(path, signal) {
  signal?.throwIfAborted();
  try {
    const entries = await readdir(path, { withFileTypes: true });
    signal?.throwIfAborted();
    return entries;
  } catch {
    signal?.throwIfAborted();
    throw new RepositoryError('bad-request', '无法读取目录：' + path);
  }
}

async function readableDirectory(path) {
  try {
    await access(path, constants.R_OK | constants.X_OK);
    return (await stat(path)).isDirectory();
  } catch {
    return false;
  }
}

async function runningWslDistros(signal) {
  if (!windows) return [];
  signal?.throwIfAborted();
  try {
    const { stdout } = await exec('wsl.exe', ['-l', '-q', '--running'], {
      encoding: 'utf16le', signal, windowsHide: true, timeout: 1000,
    });
    signal?.throwIfAborted();
    return stdout.replace(/[\uFEFF\0]/gu, '').split(/\r?\n/u).map(line => line.trim())
      .filter(distro => validWslDistro(distro) && !/^docker-desktop(?:$|[-_])/iu.test(distro));
  } catch {
    signal?.throwIfAborted();
    return [];
  }
}

export async function browseDirectories(targetPath, signal) {
  if (targetPath !== undefined && typeof targetPath !== 'string') {
    throw new RepositoryError('bad-request', '目录路径必须是字符串');
  }
  const home = homedir();
  const current = resolve(targetPath || home);
  const children = await readDirectory(current, signal);
  const rootPaths = windows ? await Promise.all(Array.from({ length: 26 }, async (_, index) => {
    const drive = String.fromCharCode(65 + index) + ':\\';
    return await readableDirectory(drive) ? drive : null;
  })) : ['/'];
  const roots = [{ label: basename(home) || home, path: home }];
  for (const path of rootPaths.filter(Boolean)) {
    if (path !== home) roots.push({ label: path, path });
  }
  for (const distro of await runningWslDistros(signal)) {
    const path = wslHome(distro);
    const key = pathKey(path);
    if (!roots.some(root => pathKey(root.path) === key) && await readableDirectory(path)) {
      roots.push({ label: 'WSL: ' + distro, path });
    }
  }
  const breadcrumbs = [];
  for (let path = current; ; path = dirname(path)) {
    breadcrumbs.unshift({ label: basename(path) || path, path });
    if (dirname(path) === path) break;
  }
  const entries = [];
  const candidates = children.filter(entry => !entry.name.startsWith('.') && (entry.isDirectory() || entry.isSymbolicLink()))
    .sort((a, b) => compareNames(a.name, b.name));
  for (let index = 0; index < candidates.length; index += 16) {
    signal?.throwIfAborted();
    const rows = await Promise.all(candidates.slice(index, index + 16).map(async ({ name }) => {
      const path = join(current, name);
      if (!await readableDirectory(path)) return null;
      const marker = await stat(join(path, '.git')).catch(() => null);
      return { name, path, isGitRepo: Boolean(marker && (marker.isDirectory() || marker.isFile())) };
    }));
    entries.push(...rows.filter(Boolean));
  }
  signal?.throwIfAborted();
  return { current, parent: breadcrumbs.at(-2)?.path ?? null, roots, breadcrumbs, entries };
}

export function gitCommand(cwd, args, platform = process.platform) {
  const gitArgs = ['--no-pager', '--literal-pathspecs', '-c', 'log.showSignature=false', ...args];
  const wsl = parseWslPath(cwd, platform);
  if (!wsl) return { file: 'git', args: gitArgs };
  return {
    file: 'wsl.exe',
    args: [
      '-d', wsl.distro, '--cd', wsl.linuxPath,
      // The shell would interpret Git arguments such as --author=<email>.
      '--shell-type', 'none', '--', 'env',
      ...Object.entries(gitEnvironment).map(([name, value]) => name + '=' + value),
      'git', ...gitArgs,
    ],
  };
}

async function git(cwd, args, signal, { maxBuffer = 8 * 1024 * 1024, optional = false, truncate = false, timeout = 15000 } = {}) {
  const command = gitCommand(cwd, args);
  try {
    const { stdout } = await exec(command.file, command.args, {
      signal, windowsHide: true, timeout, maxBuffer,
      ...(command.file === 'git' ? { cwd, env: { ...process.env, ...gitEnvironment } } : {}),
    });
    return stdout;
  } catch (error) {
    signal?.throwIfAborted();
    if (command.file === 'wsl.exe' && error.code === 'ENOENT') {
      throw new RepositoryError('git-error', '未检测到 WSL（wsl.exe），无法读取 WSL 仓库');
    }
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
    if (!isAbsolute(path)) throw new RepositoryError('bad-request', '扫描目录必须是绝对路径');
    await readDirectory(path, signal);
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

function inferProvider(origin) {
  let hostname;
  const url = origin.trim();
  if (/^[\w+.-]+:\/\//u.test(url)) {
    try { hostname = new URL(url).hostname; } catch { /* Invalid remote URL. */ }
  } else {
    hostname = /^(?:[^@/]+@)?([\w.-]+):(?![\\/]).+$/u.exec(url)?.[1];
  }
  return hostname?.toLowerCase().split(/[.-]/u)
    .find(part => ['github', 'gitea', 'gitlab', 'gitee', 'gitcode'].includes(part)) ?? 'local';
}

const hasGitMarker = entries => entries.some(entry => entry.name === '.git' && (entry.isDirectory() || entry.isFile()));
const matchesRepoFilter = (source, name, path) =>
  !source.repos.length || source.repos.includes(path) || source.repos.includes(name);

export function coversRepository(source, repoFolder, repoPath, platform = process.platform) {
  const paths = platform === 'win32' ? win32 : posix;
  if (!matchesRepoFilter(source, paths.basename(repoFolder), repoPath)) return false;
  const folder = paths.resolve(repoFolder);
  const wsl = parseWslPath(folder, platform);
  return source.localPaths.some(root => {
    const resolved = paths.resolve(root);
    const wslRoot = parseWslPath(resolved, platform);
    if (wsl?.distro.toLowerCase() !== wslRoot?.distro.toLowerCase()) return false;
    const path = wsl ? posix.relative(wslRoot.linuxPath, wsl.linuxPath) : paths.relative(resolved, folder);
    if (!path) return true;
    const { sep, isAbsolute } = wsl ? posix : paths;
    const parts = path.split(sep);
    const folderParts = (wsl ? wsl.linuxPath : folder).split(sep).slice(-parts.length);
    return !isAbsolute(path) && parts[0] !== '..' && parts.length <= source.maxDepth &&
      folderParts.every(name => !skip.has(name));
  });
}

async function discover(source, signal) {
  const found = new Map();
  const walked = new Map();
  const failed = [];
  async function visit(directory, remaining) {
    signal?.throwIfAborted();
    try {
      const folder = await realpath(directory);
      const key = pathKey(folder);
      if ((walked.get(key) ?? -1) >= remaining) return;
      walked.set(key, remaining);
      const entries = await readDirectory(folder, signal);
      if (hasGitMarker(entries) && !found.has(key)) {
        const origin = await git(folder, ['remote', 'get-url', 'origin'], signal, { optional: true });
        const path = originPath(origin, folder);
        if (matchesRepoFilter(source, basename(folder), path)) {
          const id = 'local-' + createHash('sha256').update(folder).digest('hex');
          found.set(key, { id, path, folder, origin });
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
  for (const path of source.localPaths) {
    await visit(path, source.maxDepth);
  }
  signal?.throwIfAborted();
  return { repos: [...found.values()], failed };
}

function skipScanDirectory(name, atDriveRoot = false) {
  const lower = name.toLowerCase();
  return name.startsWith('.') || scanSkip.has(lower) || (atDriveRoot && lower === 'users');
}

async function fixedDriveRoots(home, signal) {
  try {
    const { stdout } = await exec('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
      '[IO.DriveInfo]::GetDrives() | Where-Object { $_.DriveType -eq [IO.DriveType]::Fixed -and $_.IsReady } | ForEach-Object { $_.RootDirectory.FullName }',
    ], { signal, windowsHide: true, timeout: 2000 });
    const roots = stdout.split(/\r?\n/u).map(line => line.trim()).filter(line => /^[a-z]:\\$/iu.test(line));
    if (roots.length) return normalizeLocalPaths(roots);
  } catch {
    signal.throwIfAborted();
  }
  return [parse(home).root];
}

async function driveFolders(root, signal) {
  try {
    // DIR can filter Windows Hidden and System attributes, which Node's Dirent does not expose.
    const { stdout } = await exec('cmd.exe', ['/d', '/u', '/c', 'dir', '/b', '/a:d-h-s-l'], {
      cwd: root, encoding: 'utf16le', signal, windowsHide: true, timeout: 1000,
    });
    return stdout.split(/\r?\n/u).filter(name => name && !skipScanDirectory(name, true)).sort(compareNames);
  } catch {
    signal.throwIfAborted();
    return [];
  }
}

async function* defaultScanTargets(priorityPaths, depth, signal) {
  const home = homedir();
  const drives = windows ? await fixedDriveRoots(home, signal) : [];
  const fixed = new Set(drives.map(pathKey));
  const seen = new Set();
  function* targets(paths, remaining) {
    for (const path of normalizeLocalPaths(paths)) {
      const key = pathKey(path);
      if (seen.has(key) || (windows && !parseWslPath(path) && !fixed.has(pathKey(parse(path).root)))) continue;
      seen.add(key);
      yield { path, remaining };
    }
  }
  yield* targets(priorityPaths, depth);
  yield* targets([...codeFolders, 'Documents', 'Desktop'].map(name => join(home, name)), depth);
  yield* targets([home], 1);
  for (const distro of await runningWslDistros(signal)) {
    const home = wslHome(distro);
    let users;
    try {
      users = await readDirectory(home, signal);
    } catch {
      signal.throwIfAborted();
      continue;
    }
    for (const user of users.sort((a, b) => compareNames(a.name, b.name))) {
      if (!user.isDirectory() || user.name.startsWith('.')) continue;
      const directory = join(home, user.name);
      yield* targets(codeFolders.map(name => join(directory, name)), depth);
      yield* targets([directory], 1);
    }
  }
  for (const drive of drives) {
    const folders = await driveFolders(drive, signal);
    yield* targets(folders.filter(name => codeFolderNames.has(name.toLowerCase())).map(name => join(drive, name)),
      Math.min(4, depth + 1));
    yield* targets(folders.map(name => join(drive, name)), 1);
  }
  let maintenance = '';
  try {
    maintenance = await git(undefined, ['config', '--global', '--get-all', 'maintenance.repo'], signal,
      { optional: true, timeout: 1000 });
  } catch {
    signal.throwIfAborted();
  }
  yield* targets(maintenance.split(/\r?\n/u).filter(path => isAbsolute(path) && !/[\u0000*?\[\]]/u.test(path)), depth);
  const cwd = process.cwd();
  if (!cwd.slice(parse(cwd).root.length).split(sep).some(name => skipScanDirectory(name))) {
    yield* targets([cwd], depth);
  }
}

async function discoverForScan(targets, explicit, scan, signal) {
  const walked = new Map();
  let visited = 0;
  async function visit(directory, remaining, root = false) {
    signal.throwIfAborted();
    if (++visited > maxScanDirectories) {
      scan.limit = `扫描达到 ${maxScanDirectories} 个目录的上限`;
      return;
    }
    try {
      const folder = await realpath(directory);
      const key = pathKey(folder);
      signal.throwIfAborted();
      if ((walked.get(key) ?? -1) >= remaining) {
        if (root) scan.scannedPaths.push(directory);
        return;
      }
      const entries = await readDirectory(folder, signal);
      walked.set(key, remaining);
      if (root) scan.scannedPaths.push(directory);
      if (hasGitMarker(entries)) {
        if (!scan.candidates.has(key)) scan.candidates.set(key, folder);
        if (scan.candidates.size >= maxScanRepos) scan.limit = `扫描达到 ${maxScanRepos} 个仓库的上限`;
        return;
      }
      if (!remaining) return;
      const atDriveRoot = windows && folder === parse(folder).root;
      for (const entry of entries.sort((a, b) => compareNames(a.name, b.name))) {
        if (entry.isDirectory() && !entry.isSymbolicLink() && !skipScanDirectory(entry.name, atDriveRoot)) {
          await visit(join(folder, entry.name), remaining - 1);
          if (scan.limit) break;
        }
      }
    } catch (error) {
      signal.throwIfAborted();
      if (!root || explicit || !['ENOENT', 'ENOTDIR'].includes(error.code)) {
        scan.warnings.push(`${directory} · 无法读取目录`);
      }
    }
  }
  for await (const { path, remaining } of targets) {
    await visit(path, remaining, true);
    if (scan.limit) break;
  }
}

async function enrichScan(repositories, deadline, warnings, signal) {
  let next = 0;
  async function read(folder, args) {
    signal.throwIfAborted();
    const timeLeft = Math.ceil(deadline - performance.now());
    if (timeLeft <= 0) return '';
    try {
      const timeout = Math.min(parseWslPath(folder) ? 5000 : 2500, timeLeft);
      return (await git(folder, args, signal, { optional: true, timeout })).trim();
    } catch (error) {
      signal.throwIfAborted();
      warnings.push(`${folder} · ${error.message}`);
      return '';
    }
  }
  async function worker() {
    while (!signal.aborted && performance.now() < deadline && next < repositories.length) {
      const repo = repositories[next++];
      const origin = await read(repo.folder, ['remote', 'get-url', 'origin']);
      repo.repoPath = originPath(origin, repo.folder);
      repo.inferredProvider = inferProvider(origin);
      repo.gitEmail = await read(repo.folder, ['config', '--get', 'user.email']) || null;
      repo.lastCommitDate = await read(repo.folder, ['log', '-1', '--format=%cI']) || null;
    }
  }
  await Promise.all(Array.from({ length: Math.min(metadataWorkers, repositories.length) }, worker));
}

// Directory I/O cannot be cancelled. Stop awaiting it and let the signal checks
// discard the result if the pending operation eventually completes.
async function scanUntilAborted(run, signal) {
  if (signal.aborted) return;
  let stop;
  const aborted = new Promise(resolve => { stop = resolve; });
  signal.addEventListener('abort', stop, { once: true });
  try {
    await Promise.race([aborted, run()]);
  } catch (error) {
    if (!signal.aborted) throw error;
  } finally {
    signal.removeEventListener('abort', stop);
  }
}

export async function scanLocalRoots(paths, maxDepth = 2, signal, options = {}) {
  signal?.throwIfAborted();
  const depth = Number.isFinite(maxDepth) ? Math.max(1, Math.min(4, Math.trunc(maxDepth))) : 2;
  const timeoutMs = Number.isFinite(options.timeoutMs) ? Math.max(0, Math.trunc(options.timeoutMs)) : 8000;
  const deadline = performance.now() + timeoutMs;
  const timeout = timeoutMs === 0 ? AbortSignal.abort() : AbortSignal.timeout(timeoutMs);
  const scanSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const explicit = Boolean(paths?.length);
  const targets = explicit ? normalizeLocalPaths(paths).map(path => ({ path, remaining: depth }))
    : defaultScanTargets(options.priorityPaths ?? [], depth, scanSignal);
  const scan = { candidates: new Map(), scannedPaths: [], warnings: [], limit: null };
  await scanUntilAborted(() => discoverForScan(targets, explicit, scan, scanSignal), scanSignal);
  signal?.throwIfAborted();
  const repositories = [...scan.candidates.values()].map(folder =>
    ({ repoPath: basename(folder), folder, inferredProvider: 'local', gitEmail: null, lastCommitDate: null }));
  await scanUntilAborted(() => enrichScan(repositories, deadline, scan.warnings, scanSignal), scanSignal);
  signal?.throwIfAborted();
  const partialReason = scan.limit ?? (timeout.aborted || performance.now() >= deadline ? `扫描达到 ${timeoutMs} 毫秒的时间上限` : null);
  if (partialReason) scan.warnings.push(partialReason);
  const emails = new Map();
  for (const { gitEmail } of repositories) {
    if (gitEmail && !emails.has(gitEmail.toLowerCase())) emails.set(gitEmail.toLowerCase(), gitEmail);
  }
  return { repositories, suggestedRoots: normalizeLocalPaths(repositories.map(repo => dirname(repo.folder))),
    detectedEmails: [...emails.values()], scannedPaths: scan.scannedPaths, warnings: scan.warnings,
    partial: Boolean(partialReason), partialReason };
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
