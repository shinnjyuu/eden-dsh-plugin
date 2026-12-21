import assert from 'node:assert/strict';
import childProcess, { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import { cp, mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, parse } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { createConnections, windowsCredentialProtection } from '../connection.js';
import { browseDirectories, collectLocal, coversRepository, gitCommand, originPath, parseWslPath, scanLocalRoots } from '../local-git.js';
import { exec, host, memoryStore } from './host.mjs';

const run = promisify(execFile);
const range = { since: '2026-11-30', until: '2026-12-04' };
const now = '2026-12-02T12:00:00+08:00';
const repo = 'team/project';
const sha = 'a'.repeat(40);
const fixtureProtection = {
  seal: text => Buffer.from(text).toString('base64'),
  open: text => Buffer.from(text, 'base64').toString('utf8'),
};

function serverFixture(t, approval) {
  // Exercise the normal proxy and tool entry points on non-Windows CI as well.
  // The separate proxy suite exercises Windows DPAPI itself.
  for (const key of ['seal', 'open']) t.mock.method(windowsCredentialProtection, key, fixtureProtection[key]);
  const credentials = memoryStore();
  const server = host(credentials, approval);
  return { ...server, credentials, async call(action, args) {
    const result = await server.request(action, args);
    assert.equal(result.ok, true, result.message);
    return result.value;
  } };
}

async function tempDirectory(t) {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'dev-zhoubao-')));
  t.after(() => rm(root, { recursive: true, force: true, maxRetries: 3 }));
  return root;
}

async function fixtureRepo(folder, origin, email) {
  await mkdir(folder, { recursive: true });
  const git = (...args) => run('git', args, { cwd: folder, timeout: 15000, windowsHide: true });
  await git('init', '-q');
  if (origin) await git('remote', 'add', 'origin', origin);
  if (email) await git('config', 'user.email', email);
  return git;
}

test('WSL paths parse both UNC prefixes and normalize the Linux path on Windows', () => {
  const checkout = '\\\\wsl.localhost\\Ubuntu\\home\\user\\repo';
  for (const [path, linuxPath] of [
    [checkout, '/home/user/repo'],
    ['\\\\wsl$\\Ubuntu\\repo', '/repo'],
    ['\\\\wsl.localhost\\Ubuntu', '/'],
    ['//WSL.LOCALHOST/Ubuntu//home\\user///my repo/', '/home/user/my repo'],
  ]) {
    assert.deepEqual(parseWslPath(path, 'win32'), { distro: 'Ubuntu', linuxPath });
  }
  for (const path of ['\\\\wsl$\\-bad\\repo', '\\\\wsl$\\\\repo', '\\\\wsl$\\Ub\tuntu\\repo', 'D:\\project\\repo', null]) {
    assert.equal(parseWslPath(path, 'win32'), null);
  }
  assert.equal(parseWslPath(checkout, 'linux'), null);
});

test('Git commands pass literal arguments and read-only settings into WSL', () => {
  const args = ['log', '--author=<dev@example.org>', '--', 'file name.txt'];
  const gitArgs = ['--no-pager', '--literal-pathspecs', '-c', 'log.showSignature=false', ...args];
  assert.deepEqual(gitCommand('\\\\wsl$\\Ubuntu\\home\\user\\my repo', args, 'win32'), {
    file: 'wsl.exe',
    args: ['-d', 'Ubuntu', '--cd', '/home/user/my repo', '--shell-type', 'none', '--', 'env',
      'GIT_NO_LAZY_FETCH=1', 'GIT_ALLOW_PROTOCOL=', 'GIT_TERMINAL_PROMPT=0', 'git', ...gitArgs],
  });
  assert.deepEqual(gitCommand('D:\\project\\repo', args, 'win32'), { file: 'git', args: gitArgs });
  assert.deepEqual(gitCommand('/home/user/repo', args, 'linux'), { file: 'git', args: gitArgs });
});

test('source coverage treats WSL UNC prefixes as aliases and respects scope', () => {
  const source = { localPaths: ['\\\\wsl$\\Ubuntu\\home\\u\\proj'], repos: [], maxDepth: 1 };
  const folder = '\\\\wsl.localhost\\Ubuntu\\home\\u\\proj\\repo';
  assert.equal(coversRepository(source, folder, repo, 'win32'), true);
  assert.equal(coversRepository({ ...source, repos: ['repo'] }, folder, repo, 'win32'), true);
  assert.equal(coversRepository({ ...source, repos: ['other'] }, folder, repo, 'win32'), false);
  assert.equal(coversRepository(source, folder + '\\nested', repo, 'win32'), false);
  assert.equal(coversRepository(source, folder.replace('Ubuntu', 'Debian'), repo, 'win32'), false);
  assert.equal(coversRepository(source, folder.replace('\\proj\\', '\\Proj\\'), repo, 'win32'), false);
});

test('Windows local Git operations, scanning and browsing use WSL UNC paths',
  { skip: process.platform !== 'win32' }, async t => {
    const home = '\\\\wsl.localhost\\Ubuntu\\home';
    const user = join(home, 'dev');
    const code = join(user, 'code');
    const checkout = join(code, 'project');
    const checkoutAlias = checkout.replace('wsl.localhost', 'wsl$');
    const priority = '\\\\wsl$\\Debian\\srv\\priority';
    const directories = new Map([
      [home, ['dev', '.hidden']], [user, ['code']], [code, ['project']],
      [checkout, ['.git']], [checkoutAlias, ['.git']], [priority, ['.git']],
    ]);
    const missing = Object.assign(new Error('missing fixture directory'), { code: 'ENOENT' });
    const mocks = [
      t.mock.method(fs, 'access', async path => { if (!directories.has(path)) throw missing; }),
      t.mock.method(fs, 'stat', async path => {
        if (!directories.has(path)) throw missing;
        return { isDirectory: () => true };
      }),
      t.mock.method(fs, 'realpath', async path => {
        if (!directories.has(path)) throw missing;
        return path;
      }),
      t.mock.method(fs, 'readdir', async path => {
        if (!directories.has(path)) throw missing;
        return directories.get(path).map(name => ({ name, isDirectory: () => true, isSymbolicLink: () => false }));
      }),
    ];
    const email = 'wsl-user@example.org';
    const filename = 'file name.txt';
    const execute = t.mock.fn(async (file, args) => {
      let stdout = '';
      if (file === 'powershell.exe') stdout = parse(homedir()).root + '\r\n';
      if (file === 'wsl.exe' && args[0] === '-l') {
        stdout = '\uFEFFUbuntu\0\r\nDocker-Desktop\r\nDocker-Desktop_data\r\n-bad\r\nbad/name\r\nFedora\r\n';
      }
      if (args.includes('user.email')) stdout = email + '\n';
      if (args.includes('--all')) stdout = [sha, email, now, 'Change', 'Change', ''].join('\0');
      if (args.includes('--name-status')) stdout = ['A', filename, ''].join('\0');
      if (args.includes('--patch')) stdout = '+line\n';
      if (args.includes('rev-parse')) stdout = sha + '\n';
      if (args.includes('cat-file')) stdout = 'blob\n';
      if (args.includes('show') && args.includes('--no-textconv') && args.includes(sha + ':' + filename)) stdout = 'line\n';
      return { stdout };
    });
    const original = childProcess.execFile;
    childProcess.execFile = Object.assign(() => {}, { [promisify.custom]: execute });
    syncBuiltinESMExports();
    try {
      const local = await import('../local-git.js?wsl-fixture');
      assert.deepEqual(local.normalizeLocalPaths([checkout, checkoutAlias]), [checkout]);
      const scan = await local.scanLocalRoots([], 2, undefined, { priorityPaths: [priority], timeoutMs: 20000 });
      assert.deepEqual(scan.repositories.map(row => [row.folder, row.gitEmail]), [
        [priority, email], [checkout, email],
      ]);
      const view = await local.browseDirectories(user);
      assert.deepEqual(view.roots.filter(root => root.label.startsWith('WSL: ')), [{ label: 'WSL: Ubuntu', path: home }]);
      const wslCalls = execute.mock.calls.map(call => call.arguments).filter(([file]) => file === 'wsl.exe');
      const listing = wslCalls.filter(([, args]) => args[0] === '-l');
      assert.equal(listing.length, 2);
      for (const [, args, options] of listing) {
        assert.deepEqual(args, ['-l', '-q', '--running']);
        assert.equal(options.encoding, 'utf16le');
      }
      const git = wslCalls.filter(([, args]) => args.includes('git'));
      assert.equal(git.length, 6);
      for (const [, , options] of git) {
        assert.equal(Object.hasOwn(options, 'cwd'), false);
        assert.equal(options.timeout, 5000);
      }

      const scanCalls = execute.mock.callCount();
      const source = { localPaths: [checkout, checkoutAlias], maxDepth: 1, repos: [], commitEmails: [] };
      const limits = { messageChars: 400, diffChars: 4096, diffFiles: 10, fileBytes: 4096 };
      const collected = await local.collectLocal(source, { author: [], ...range }, limits);
      assert.equal(collected.checked, 1);
      assert.deepEqual(collected.failed, []);
      const [repository] = collected.repositories;
      assert.deepEqual(repository.commits.map(commit => commit.sha), [sha]);
      const folder = await local.localDirectory(source, repository.id);
      assert.equal(folder, checkout);
      const [change] = await local.localDiff(folder, { sha }, limits);
      assert.equal(change.new_path, filename);
      assert.equal(change.diff, '+line\n');
      assert.equal(await local.localFile(folder, { ref: 'HEAD', path: filename }, limits), 'line\n');
      const reads = execute.mock.calls.slice(scanCalls).map(call => call.arguments);
      assert.ok(reads.every(([file, , options]) => file === 'wsl.exe' && !Object.hasOwn(options, 'cwd')));
      assert.ok(reads.some(([, args]) => args.includes('--author=<' + email + '>')));
    } finally {
      childProcess.execFile = original;
      for (const mock of mocks) mock.mock.restore();
      syncBuiltinESMExports();
    }
  });

test('the owner can browse directories, navigate ancestors, and identify Git markers', async t => {
  const root = await tempDirectory(t);
  await mkdir(join(root, 'zeta', '.git'), { recursive: true });
  await mkdir(join(root, 'Beta'));
  await mkdir(join(root, 'alpha'));
  await writeFile(join(root, 'alpha', '.git'), 'gitdir: ../zeta/.git/worktrees/alpha');
  await mkdir(join(root, '.hidden', 'explicit'), { recursive: true });
  await writeFile(join(root, 'file.txt'), 'not a directory');
  const server = serverFixture(t);
  const view = await server.call('browseDirectories', { path: root });
  assert.equal(view.current, root);
  assert.equal(view.parent, dirname(root));
  assert.deepEqual(view.breadcrumbs.slice(-2).map(item => item.path), [view.parent, root]);
  assert.deepEqual(view.entries, [
    { name: 'alpha', path: join(root, 'alpha'), isGitRepo: true },
    { name: 'Beta', path: join(root, 'Beta'), isGitRepo: false },
    { name: 'zeta', path: join(root, 'zeta'), isGitRepo: true },
  ]);
  const drive = parse(root).root;
  assert.ok(view.roots.some(item => item.path.toLowerCase() === drive.toLowerCase()));
  const atRoot = await browseDirectories(drive);
  assert.equal(atRoot.parent, null);
  assert.deepEqual(atRoot.breadcrumbs, [{ label: drive, path: drive }]);
  assert.equal((await browseDirectories()).current.toLowerCase(), homedir().toLowerCase());
  assert.deepEqual((await browseDirectories(join(root, '.hidden'))).entries.map(row => row.name), ['explicit']);
  for (const path of [join(root, 'missing'), join(root, 'file.txt'), 123]) {
    assert.equal((await server.request('browseDirectories', { path })).status, 400);
  }
  assert.equal((await server.request('browseDirectories', { path: root }, { principal: { kind: 'guest' } })).status, 403);
  await assert.rejects(browseDirectories(root, AbortSignal.abort()), { name: 'AbortError' });
  assert.deepEqual(await server.call('list', { includePathStyle: true }), {
    sources: [], windowsPaths: process.platform === 'win32',
  });
});

test('read-only local scanning lists repos, worktrees, providers and email suggestions', async t => {
  const root = await tempDirectory(t);
  const gitHub = join(root, 'team', 'github');
  const gitLab = join(root, 'gitlab');
  const worktree = join(root, 'team', 'worktree');
  const git = await fixtureRepo(gitHub, 'https://fixture:do-not-return@github.com/team/web.git', 'Dev@example.org');
  await git('-c', 'user.name=Fixture', '-c', 'commit.gpgSign=false', 'commit', '--allow-empty', '-qm', 'Fixture');
  const lastCommitDate = (await git('log', '-1', '--format=%cI')).stdout.trim();
  assert.match(lastCommitDate, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/u);
  await git('worktree', 'add', '--detach', worktree, 'HEAD');
  await fixtureRepo(gitLab, 'git@gitlab.example.org:team/api.git', 'dev@example.org');
  await fixtureRepo(join(root, '.hidden'), 'https://gitea.com/team/hidden', 'hidden@example.org');
  const server = serverFixture(t);
  const shallowSource = await server.call('saveSource', { provider: 'local', name: 'Shallow', localPaths: [root], maxDepth: 1 });
  const byRemote = await server.call('saveSource', { provider: 'local', name: 'Web', localPaths: [root],
    repos: ['team/web'], commitEmails: ['Dev@example.org'] });
  const byName = await server.call('saveSource', { provider: 'local', name: 'Worktree', localPaths: [dirname(worktree)],
    repos: ['worktree'], enabled: false });
  const saved = server.credentials.stored;
  const result = await server.tools.get('zhoubao_scan_local').execute({ paths: [root, gitHub], maxDepth: 2 }, exec());
  assert.deepEqual(result.repositories, [
    { repoPath: 'team/api', folder: gitLab, inferredProvider: 'gitlab', gitEmail: 'dev@example.org',
      lastCommitDate: null, coveredBy: [shallowSource.id] },
    { repoPath: 'team/web', folder: gitHub, inferredProvider: 'github', gitEmail: 'Dev@example.org',
      lastCommitDate, coveredBy: [byRemote.id] },
    { repoPath: 'team/web', folder: worktree, inferredProvider: 'github', gitEmail: 'Dev@example.org',
      lastCommitDate, coveredBy: [byRemote.id, byName.id] },
  ]);
  assert.deepEqual(result.existingLocalSources, [
    { id: shallowSource.id, name: 'Shallow', enabled: true, localPaths: [root], maxDepth: 1, repos: [], commitEmails: [] },
    { id: byRemote.id, name: 'Web', enabled: true, localPaths: [root], maxDepth: 2, repos: ['team/web'], commitEmails: ['dev@example.org'] },
    { id: byName.id, name: 'Worktree', enabled: false, localPaths: [dirname(worktree)], maxDepth: 2, repos: ['worktree'], commitEmails: [] },
  ]);
  assert.deepEqual(result.suggestedRoots, [root, dirname(gitHub)]);
  assert.deepEqual(result.detectedEmails, ['dev@example.org']);
  assert.deepEqual(result.scannedPaths, [root, gitHub]);
  assert.deepEqual(result.warnings, []);
  assert.equal(result.partial, false);
  assert.equal(result.partialReason, null);
  assert.doesNotMatch(JSON.stringify(result), /do-not-return/u);
  assert.equal(server.credentials.stored, saved);
  const shallow = await scanLocalRoots([root, join(root, 'missing')], -1);
  assert.deepEqual(shallow.repositories.map(row => row.folder), [gitLab]);
  assert.deepEqual(shallow.scannedPaths, [root]);
  assert.equal(shallow.warnings.length, 1);
  await assert.rejects(scanLocalRoots([root], 2, AbortSignal.abort()), { name: 'AbortError' });
});

test('discovery prunes checkouts and noisy directories while collection still reads nested repositories', async t => {
  const root = await tempDirectory(t);
  const outer = join(root, 'outer');
  const nested = join(outer, 'nested');
  for (const folder of [outer, nested, ...['AppData', 'WINDOWS', 'Node_Modules', '.hidden'].map(name => join(root, name, 'repo'))]) {
    await fixtureRepo(folder);
  }
  const scan = await scanLocalRoots([root], 4);
  assert.deepEqual(scan.repositories.map(row => row.folder), [outer]);
  const collected = await collectLocal({ localPaths: [outer], maxDepth: 2, repos: [], commitEmails: ['dev@example.org'] },
    { author: [], ...range }, {});
  assert.equal(collected.checked, 2);
  assert.deepEqual(collected.failed, []);
});

test('an unavailable credential store leaves scan coverage unknown', async t => {
  const root = await tempDirectory(t);
  await fixtureRepo(root);
  const server = serverFixture(t);
  t.mock.method(server.credentials, 'readRecord', () => { throw new Error('private failure'); });
  const result = await server.tools.get('zhoubao_scan_local').execute({ paths: [root] }, exec());
  assert.equal(result.existingLocalSources, null);
  assert.equal(result.repositories[0].coveredBy, null);
  assert.deepEqual(result.warnings, ['无法读取已有本机仓库源，覆盖情况未知']);
  assert.doesNotMatch(JSON.stringify(result), /private failure/u);
});

test('a scan deadline returns repositories discovered before a stalled directory read', async t => {
  const root = await tempDirectory(t);
  const repo = join(root, 'first');
  const stalled = join(root, 'second');
  await mkdir(join(repo, '.git'), { recursive: true });
  await mkdir(stalled);
  const original = fs.readdir;
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  const read = t.mock.method(fs, 'readdir', (path, ...args) => path === stalled ? pending : original(path, ...args));
  syncBuiltinESMExports();
  try {
    const result = await scanLocalRoots([repo, stalled], 2, undefined, { timeoutMs: 250 });
    assert.deepEqual(result.repositories, [
      { repoPath: 'first', folder: repo, inferredProvider: 'local', gitEmail: null, lastCommitDate: null },
    ]);
    assert.deepEqual(result.scannedPaths, [repo]);
    assert.equal(result.partial, true);
    assert.match(result.partialReason, /250/u);
    assert.ok(result.warnings.includes(result.partialReason));
    release([]);
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(result.scannedPaths, [repo]);
  } finally {
    release([]);
    read.mock.restore();
    syncBuiltinESMExports();
  }
});

test('confirming local source configuration persists it and invalidates the collection cache', async t => {
  const root = await tempDirectory(t);
  await fixtureRepo(join(root, 'example'), 'ssh://git@gitea.example.org/team/example.git', 'dev@example.org');
  const approvals = [];
  const reads = [];
  const server = serverFixture(t, { request: async request => {
    approvals.push(request);
    if (approvals.length === 1) {
      assert.deepEqual(await server.call('list'), []);
      assert.deepEqual(reads, [root]);
    }
    return 'allowed-once';
  } });
  const tool = server.tools.get('zhoubao_configure_local_source');
  const execution = { ...exec(), rootCallId: 'root-call' };
  assert.equal(tool.isConcurrencySafe(), false);
  assert.deepEqual(tool.parameters.required, ['name']);
  const original = fs.readdir;
  const read = t.mock.method(fs, 'readdir', (path, ...args) => { reads.push(path); return original(path, ...args); });
  syncBuiltinESMExports();
  let result;
  try {
    result = await tool.execute({ name: 'Project folders', localPaths: [root, join(root, '.')], commitEmails: ['dev@example.org'] }, execution);
  } finally {
    read.mock.restore();
    syncBuiltinESMExports();
  }
  assert.equal(result.ok, true);
  assert.deepEqual(Object.keys(result), ['ok', 'source']);
  assert.equal(result.source.provider, 'local');
  assert.equal(result.source.hasSecret, false);
  assert.deepEqual(result.source.localPaths, [root]);
  assert.deepEqual(await server.call('list'), [JSON.parse(JSON.stringify(result.source))]);
  assert.equal(approvals.length, 1);
  assert.equal(approvals[0].toolName, tool.name);
  assert.equal(approvals[0].callId, execution.rootCallId);
  assert.equal(approvals[0].signal, execution.signal);
  assert.match(approvals[0].displayReason.zh, /新增本机仓库源.*Project folders.*扫描深度 2.*dev@example.org.*仓库 全部.*启用/su);
  assert.match(approvals[0].displayReason.en, /Add local repository source.*Directories.*Scan depth 2.*Commit emails dev@example.org.*Repositories all.*Enabled/su);
  const restarted = host(server.credentials);
  assert.equal((await restarted.request('get', { id: result.source.id })).value.name, 'Project folders');

  assert.equal((await server.call('collect', range)).repositoriesChecked, 1);
  await fixtureRepo(join(root, 'new'), '', 'dev@example.org');
  assert.equal((await server.call('collect', range)).repositoriesChecked, 1);
  const updated = await tool.execute({ id: result.source.id, name: 'Updated' }, exec());
  assert.equal(updated.source.id, result.source.id);
  assert.deepEqual(updated.source.localPaths, [root]);
  assert.deepEqual(updated.source.commitEmails, ['dev@example.org']);
  assert.match(approvals[1].displayReason.en, /Update local repository source "Updated"/u);
  assert.equal((await server.call('collect', range)).repositoriesChecked, 2);
});

test('declined and invalid local source configurations leave storage untouched', async t => {
  const root = await tempDirectory(t);
  let approvals = 0;
  const server = serverFixture(t, { request: async () => { approvals++; return 'denied'; } });
  const tool = server.tools.get('zhoubao_configure_local_source');
  assert.deepEqual(await tool.execute({ name: 'Declined', localPaths: [root] }, exec()), { ok: false, cancelled: true });
  await assert.rejects(tool.execute({ name: 'Outside Work', localPaths: [root] }, {}), { code: 'approval-unavailable' });
  for (const args of [
    { name: 'Missing paths' },
    { name: 'Missing directory', localPaths: [root, join(root, 'missing')] },
    { name: 'Empty selection', localPaths: [] },
    { name: '  ', localPaths: [root] },
  ]) {
    await assert.rejects(tool.execute(args, exec()), { code: 'bad-request' });
  }
  assert.equal(approvals, 1);
  assert.equal(server.credentials.stored, undefined);
  assert.deepEqual(await server.call('list'), []);
});

test('a pending approval cannot replace a source edited during review', async t => {
  const root = await tempDirectory(t);
  let source;
  const server = serverFixture(t, { request: async () => {
    await server.call('saveSource', { id: source.id, name: 'Edited in panel' });
    return 'allowed-once';
  } });
  source = await server.call('saveSource', { provider: 'local', name: 'Original', localPaths: [root] });
  await assert.rejects(server.tools.get('zhoubao_configure_local_source').execute({
    id: source.id, name: 'Pending edit', localPaths: [root],
  }, exec()), { code: 'changed' });
  assert.equal((await server.call('get', { id: source.id })).name, 'Edited in panel');
});

test('a POSIX host restores a local source without Windows credential protection', { skip: process.platform === 'win32' }, async t => {
  const root = await tempDirectory(t);
  const localPaths = [join(root, 'Cases'), join(root, 'cases')];
  // macOS commonly uses a case-insensitive volume, so one directory can satisfy both paths.
  for (const path of localPaths) await mkdir(path, { recursive: true });
  const credentials = memoryStore();
  const server = host(credentials, { request: async () => 'allowed-once' });
  const { source } = await server.tools.get('zhoubao_configure_local_source').execute({
    name: 'Local', localPaths,
  }, exec());
  assert.deepEqual(source.localPaths, localPaths);
  assert.equal(credentials.stored.payload.format, 'dev-zhoubao.sources.local.v1');
  assert.deepEqual((await host(credentials).request('get', { id: source.id })).value.localPaths, localPaths);
});

test('legacy OAuth migrates at first read, rotates once under concurrent requests, and stays deleted', async () => {
  const credentials = memoryStore();
  const old = { baseURL: 'https://gitlab.example', account: 'me', username: 'me', commitEmail: 'dev@example.org',
    authMode: 'oauth', accessToken: 'old-grant', refreshToken: 'old-refresh', expiresAt: 1 };
  await credentials.modifyRecord('dev-zhoubao/gitlab', () => ({ kind: 'grant',
    payload: { format: 'dev-zhoubao.gitlab.v1', value: fixtureProtection.seal(JSON.stringify(old)) } }));
  let rotations = 0;
  const fetch = async (url, opts) => {
    if (url.endsWith('/oauth/token')) {
      rotations++;
      assert.equal(new URLSearchParams(opts.body).get('refresh_token'), 'old-refresh');
      return Response.json({ access_token: 'new-grant', refresh_token: 'new-refresh', expires_in: 7200 });
    }
    assert.equal(opts.headers.authorization, 'Bearer new-grant');
    return Response.json({ username: 'me', commit_email: old.commitEmail });
  };
  const manager = createConnections(credentials, fixtureProtection, { fetch });
  const [source] = await manager.list();
  assert.equal(source.id, 'gitlab-legacy');
  assert.equal(source.enabled, true);
  assert.deepEqual(source.commitEmails, ['dev@example.org']);
  assert.equal(credentials.stored.payload.format, 'dev-zhoubao.sources.v2');
  assert.equal(await credentials.readRecord('dev-zhoubao/gitlab'), undefined);
  assert.equal(rotations, 0);
  await Promise.all([manager.testSource(source.id), manager.testSource(source.id)]);
  assert.equal(rotations, 1);
  const restarted = createConnections(credentials, fixtureProtection, { fetch });
  const edited = await restarted.saveSource({ id: source.id, name: 'Work', secret: '' });
  assert.equal(edited.name, 'Work');
  assert.equal(rotations, 1);
  for (const result of [source, edited, await restarted.get(source.id), credentials.stored]) {
    assert.doesNotMatch(JSON.stringify(result), /old-grant|new-grant|old-refresh|new-refresh|accessToken|refreshToken/u);
  }
  await restarted.deleteSource(source.id);
  assert.deepEqual(await createConnections(credentials, fixtureProtection).list(), []);
});

const providers = [
  ['gitea', 'https://gitea.com', '/api/v1', 50],
  ['github', 'https://api.github.com', '', 100],
  ['gitee', 'https://gitee.com', '/api/v5', 100],
  ['gitcode', 'https://api.gitcode.com', '/api/v5', 100],
  ['gitlab', 'https://gitlab.com', '/api/v4', 100],
];

function remoteCommit(provider, id, email, login = null) {
  if (provider === 'gitlab') return { id, message: 'change', title: 'change', author_email: email, authored_date: now };
  return { sha: id, commit: { message: 'change\nbody', author: { email, date: now } }, author: { login } };
}

for (const [provider, baseURL, prefix, size] of providers) {
  test(provider + ' verifies, prunes, filters emails, scopes repository reads and preserves a blank token', async t => {
    const server = serverFixture(t);
    const calls = [];
    const gitlab = provider === 'gitlab';
    const gitea = provider === 'gitea';
    t.mock.method(globalThis, 'fetch', async (url, options) => {
      const u = new URL(url);
      assert.equal(u.origin, baseURL);
      assert.equal(options.redirect, 'manual');
      const auth = options.headers[gitlab ? 'private-token' : 'authorization'];
      assert.equal(auth, (gitlab ? '' : gitea ? 'token ' : 'Bearer ') + 'fixture-secret');
      if (provider === 'github') assert.equal(options.headers['x-github-api-version'], '2022-11-28');
      const path = u.pathname.slice(prefix.length);
      calls.push(path);
      if (path === '/user') return Response.json({ username: 'me', login: 'me', email: 'primary@example.org' });
      if (path === '/user/repos' || path === '/projects') {
        assert.equal(u.searchParams.get(gitea ? 'limit' : 'per_page'), String(size));
        return Response.json([[repo, now], ['team/idle', '2025-01-01'], ['team/ignored', now]].map(([name, date], i) =>
          ({ id: i + 5, full_name: name, path_with_namespace: name, last_activity_at: date, pushed_at: date, updated_at: date })));
      }
      if (path === (gitlab ? '/projects/5/repository/commits' : '/repos/team/project/commits')) {
        assert.equal(u.searchParams.get('since'), range.since + 'T00:00:00.000+08:00');
        assert.equal(u.searchParams.get('until'), range.until + 'T23:59:59.999+08:00');
        return Response.json([remoteCommit(provider, sha, 'ALT@example.org'), remoteCommit(provider, 'b'.repeat(40), 'other@example.org'),
          remoteCommit(provider, 'c'.repeat(40), 'primary@example.org', 'me')]);
      }
      if (gitlab && path.includes('/repository/commits/') && path.endsWith('/diff')) {
        return Response.json([{ old_path: 'a.txt', new_path: 'a.txt', diff: '+added' }]);
      }
      if (path === '/repos/' + repo + (gitea ? '/git' : '') + '/commits/' + sha) {
        if (provider === 'gitcode') assert.equal(u.searchParams.get('show_diff'), 'true');
        return Response.json({ files: [{ filename: 'a.txt', status: 'modified', patch: gitea || provider === 'gitcode' ? undefined : '+added' }] });
      }
      if (path.endsWith('.diff') || provider === 'gitcode' && path.endsWith('/diff')) return new Response('diff --git a/a.txt b/a.txt\n@@ -0,0 +1 @@\n+added');
      if (gitlab && path.endsWith('/raw') || gitea && path.includes('/raw/') || provider === 'github' && path.includes('/contents/')) {
        assert.equal(u.searchParams.get('ref'), sha);
        if (provider === 'github') assert.equal(options.headers.accept, 'application/vnd.github.raw+json');
        return new Response('first\nsecond\nthird');
      }
      if (path.includes('/contents/')) return Response.json({ encoding: 'base64', content: Buffer.from('first\nsecond\nthird').toString('base64') });
      throw Error('Unexpected request ' + path);
    });
    const saved = await server.call('saveSource', { provider, authMode: 'pat', secret: 'fixture-secret',
      repos: repo + '\nteam/idle', commitEmails: 'alt@example.org, other@example.org' });
    assert.equal(saved.baseURL, baseURL);
    assert.equal(saved.hasSecret, true);
    const edited = await server.call('saveSource', { id: saved.id, name: 'Work', secret: '' });
    assert.equal(edited.name, 'Work');
    const attempts = calls.length;
    assert.equal((await server.request('saveSource', { id: saved.id, baseURL: 'https://another.example' })).code, 'bad-request');
    assert.equal(calls.length, attempts);
    const result = await server.tools.get('gitlab_collect').execute({ ...range, sourceId: saved.id }, exec());
    assert.equal(result.totalCommits, 2, JSON.stringify(result.warnings));
    assert.equal(result.incomplete, false);
    assert.deepEqual(result.projects[0].repositories[0].commits.map(c => c.sha), [sha, 'b'.repeat(40)]);
    const target = { sourceId: saved.id, repo };
    const diff = await server.tools.get('gitlab_commit_diff').execute({ ...target, sha }, exec());
    assert.match(diff.files[0].diff, /\+added/u);
    const file = await server.tools.get('gitlab_file_slice').execute({ ...target, ref: sha, path: 'a.txt', startLine: 2, endLine: 2 }, exec());
    assert.equal(file.content, '2: second');
    assert.equal((await server.request('file', { ...target, repo: 'team/ignored', ref: sha, path: 'a.txt' })).code, 'forbidden');
    assert.ok(!calls.some(p => /idle\/commits|ignored\/commits|projects\/[67]\/repository/u.test(p)));
    assert.doesNotMatch(JSON.stringify(await server.call('list')), /fixture-secret|accessToken|refreshToken/u);
  });
}

test('local Git and remote commits share a SHA, cache, and project group through the tools and panel', async t => {
  const root = await mkdtemp(join(tmpdir(), 'dev-zhoubao-'));
  t.after(() => rm(root, { recursive: true, force: true, maxRetries: 3 }));
  const folder = join(root, 'team', 'checkout');
  await mkdir(folder, { recursive: true });
  const git = async (cwd, ...args) => (await run('git', args, { cwd, timeout: 15000, windowsHide: true,
    env: { ...process.env, GIT_AUTHOR_DATE: now, GIT_COMMITTER_DATE: now } })).stdout.trim();
  await git(folder, 'init', '-q');
  await git(folder, 'config', 'user.email', 'dev@example.org');
  await git(folder, 'config', 'user.name', 'Fixture');
  await git(folder, 'remote', 'add', 'origin', 'git@host.example:team/project.git');
  await writeFile(join(folder, 'weekly file.txt'), 'first\nsecond\nthird\n');
  await git(folder, 'add', '--', 'weekly file.txt');
  await git(folder, '-c', 'commit.gpgSign=false', 'commit', '-qm', 'Local evidence');
  const id = await git(folder, 'rev-parse', 'HEAD');
  assert.equal(originPath('ssh://git@host:22/group/sub/repo.git', folder), 'group/sub/repo');
  assert.equal(originPath('https://user:password@host/team/project.git', folder), repo);
  assert.equal(originPath('', folder), 'checkout');
  await mkdir(join(root, 'node_modules'));
  await cp(folder, join(root, 'node_modules', 'skip-this-repo'), { recursive: true });
  const server = serverFixture(t);
  const calls = [];
  let failure = 0;
  t.mock.method(globalThis, 'fetch', async (url) => {
    const path = new URL(url).pathname;
    calls.push(path);
    if (path === '/user') return Response.json({ login: 'me' });
    if (path === '/user/repos') {
      if (failure === -1) throw new TypeError('offline');
      if (failure) return new Response(null, { status: failure, headers: { 'retry-after': '60', 'x-ratelimit-remaining': '0' } });
      return Response.json([{ full_name: repo, pushed_at: now }, { full_name: 'team/idle', pushed_at: '2025-01-01' }]);
    }
    if (path.endsWith('/project/commits')) return Response.json([remoteCommit('github', id, 'hidden', 'me'),
      remoteCommit('github', 'b'.repeat(40), 'dev@example.org', 'me')]);
    throw Error('Unexpected request');
  });
  assert.equal((await server.request('saveSource', { provider: 'local', localPaths: [join(root, 'missing')] })).code, 'bad-request');
  const local = await server.call('saveSource', { provider: 'local', localPaths: [root], repos: repo });
  assert.equal(local.maxDepth, 2);
  assert.equal(local.hasSecret, false);
  await server.call('testSource', { id: local.id });
  await server.call('saveSource', { id: local.id, maxDepth: 1 });
  assert.equal((await server.call('collect', range)).repositoriesChecked, 0);
  await server.call('saveSource', { id: local.id, maxDepth: 2, localPaths: [root, folder] });
  const single = await server.call('collect', range);
  assert.equal(single.totalCommits, 1, JSON.stringify(single.warnings));
  assert.equal(single.repositoriesChecked, 1);
  const checkout = single.projects[0].repositories[0];
  assert.equal(checkout.path, repo);
  assert.equal(checkout.commits[0].sha, id);
  const detail = await server.call('diff', { sourceId: local.id, repo: checkout.id, sha: id });
  assert.equal(detail.files[0].newPath, 'weekly file.txt');
  assert.match(detail.files[0].diff, /\+second/u);
  assert.equal((await server.call('file', { repo, ref: 'HEAD', path: 'weekly file.txt', startLine: 2, endLine: 2 })).content, '2: second');
  assert.equal((await server.request('file', { repo, ref: '--help', path: 'weekly file.txt' })).code, 'bad-request');
  assert.equal((await server.request('file', { repo: root, ref: 'HEAD', path: 'weekly file.txt' })).ok, false);
  assert.deepEqual(calls, []);
  const remote = await server.call('saveSource', { provider: 'github', secret: 'pat' });
  const both = await server.call('collect', range);
  assert.equal(both.totalCommits, 2);
  assert.deepEqual(both.sources.map(s => s.commits), [1, 1]);
  assert.deepEqual(both.projects.map(p => p.percentage), [100]);
  const hits = () => calls.filter(p => p === '/user/repos').length;
  const before = hits();
  assert.deepEqual(await server.tools.get('gitlab_collect').execute(range, exec()), both);
  assert.equal(hits(), before);
  await server.call('collect', { ...range, refresh: true });
  assert.equal(hits(), before + 1);
  const filtered = await server.call('collect', { ...range, author: 'alt@example.org' });
  assert.equal(filtered.totalCommits, 0);
  await server.call('saveSource', { id: remote.id, name: 'Work' });
  await server.call('collect', range);
  assert.equal(hits(), before + 3);
  for (failure of [429, 403, -1]) {
    const partial = await server.call('collect', { ...range, refresh: true });
    assert.equal(partial.incomplete, true);
    assert.equal(partial.totalCommits, 1);
    assert.deepEqual(partial.sources.map(s => s.status), ['ok', 'error']);
    assert.match(partial.warnings[0], failure > 0 ? /限额.*60/u : /网络/u);
    assert.deepEqual(partial.inactiveProjects, []);
  }
  await server.call('toggleSource', { id: remote.id, enabled: false });
  assert.equal((await server.call('collect', range)).incomplete, false);
  assert.equal((await server.request('diff', { sourceId: remote.id, repo, sha: id })).code, 'not-configured');
  await server.call('deleteSource', { id: local.id });
  assert.equal((await server.request('collect', range)).code, 'not-configured');
});

test('Gitea continues unsorted repo pages and keeps earlier commits when a later page is rate limited', async t => {
  const server = serverFixture(t);
  const hits = [];
  t.mock.method(globalThis, 'fetch', async url => {
    const u = new URL(url);
    const page = Number(u.searchParams.get('page'));
    if (u.pathname.endsWith('/user')) return Response.json({ login: 'me' });
    if (u.pathname.endsWith('/user/repos')) {
      if (page === 1) return Response.json(Array.from({ length: 50 }, (_, i) => ({ full_name: 'team/idle' + i, updated_at: '2024-01-01' })));
      return Response.json([{ full_name: repo, updated_at: now }, { full_name: 'team/after', updated_at: now }]);
    }
    hits.push([u.pathname, page]);
    if (page === 1) return Response.json(Array.from({ length: 50 }, (_, i) => remoteCommit('gitea', i.toString(16).padStart(40, '0'), 'a@b.c', 'me')));
    return new Response(null, { status: 403, headers: { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1800000000' } });
  });
  await server.call('saveSource', { provider: 'gitea', secret: 'x' });
  const result = await server.call('collect', range);
  assert.equal(result.totalCommits, 50);
  assert.equal(result.incomplete, true);
  assert.equal(result.sources[0].status, 'partial');
  assert.match(result.warnings[0], /限额/u);
  assert.deepEqual(hits, [[ '/api/v1/repos/' + repo + '/commits', 1 ], [ '/api/v1/repos/' + repo + '/commits', 2 ]]);
});

test('cache expires after one minute and GitHub Enterprise uses its instance API', async t => {
  const server = serverFixture(t);
  let time = Date.now();
  t.mock.method(Date, 'now', () => time);
  let reads = 0;
  t.mock.method(globalThis, 'fetch', async url => {
    const u = new URL(url);
    if (u.pathname === '/api/v3/user') return Response.json({ login: 'me' });
    assert.equal(u.pathname, '/api/v3/user/repos');
    reads++;
    return Response.json([]);
  });
  await server.call('saveSource', { provider: 'github', baseURL: 'https://enterprise.example', secret: 'token' });
  await server.call('collect', range);
  time += 59_999;
  await server.call('collect', range);
  assert.equal(reads, 1);
  time++;
  await server.call('collect', range);
  assert.equal(reads, 2);
});

test('failed legacy migration preserves the old sealed record and retries without credentials', async () => {
  const store = memoryStore();
  const key = 'dev-zhoubao/gitlab';
  await store.modifyRecord(key, () => ({ kind: 'grant', payload: { format: 'dev-zhoubao.gitlab.v1',
    value: fixtureProtection.seal(JSON.stringify({ baseURL: 'https://gitlab.example', accessToken: 'token', authMode: 'pat' })) } }));
  const write = store.modifyRecord;
  let fail = true;
  store.modifyRecord = (...args) => {
    if (fail) throw Error('store unavailable');
    return write(...args);
  };
  const manager = createConnections(store, fixtureProtection);
  await assert.rejects(manager.list(), { code: 'credential-store-unavailable' });
  assert.ok(store.readRecord(key));
  assert.equal(store.stored, undefined);
  fail = false;
  assert.equal((await manager.list())[0].id, 'gitlab-legacy');
  assert.equal(store.readRecord(key), undefined);
});

test('a slower collect cannot overwrite a newer explicit refresh', async t => {
  const server = serverFixture(t);
  let release, started;
  const pause = new Promise(resolve => { release = resolve; });
  const pending = new Promise(resolve => { started = resolve; });
  let lists = 0;
  t.mock.method(globalThis, 'fetch', async url => {
    const path = new URL(url).pathname;
    if (path === '/user') return Response.json({ login: 'me' });
    if (path === '/user/repos') {
      if (++lists === 1) { started(); await pause; return Response.json([]); }
      return Response.json([{ id: 1, full_name: repo, pushed_at: now }]);
    }
    return Response.json([remoteCommit('github', sha, 'me@example.org', 'me')]);
  });
  await server.call('saveSource', { provider: 'github', secret: 'fixture' });
  const older = server.call('collect', range);
  await pending;
  try {
    assert.equal((await server.call('collect', { ...range, refresh: true })).totalCommits, 1);
  } finally { release(); }
  assert.equal((await older).totalCommits, 0);
  assert.equal((await server.call('collect', range)).totalCommits, 1);
  assert.equal(lists, 2);
});

test('single local source tool outputs remain lossless JSON across configure, collect, diff and file slice', async t => {
  const root = await tempDirectory(t);
  const folder = join(root, 'single-local');
  const git = await fixtureRepo(folder, 'https://gitea.example.org/team/single-local.git', 'dev@example.org');
  await git('config', 'user.name', 'Dev');
  await writeFile(join(folder, 'note.txt'), 'line 1\nline 2\n');
  await git('add', 'note.txt');
  await run('git', ['commit', '-q', '-m', 'Add note'], {
    cwd: folder, timeout: 15000, windowsHide: true,
    env: { ...process.env, GIT_AUTHOR_DATE: now, GIT_COMMITTER_DATE: now },
  });
  const head = (await git('rev-parse', 'HEAD')).stdout.trim();

  const server = serverFixture(t, { request: async () => 'allowed-once' });
  const configured = await server.tools.get('zhoubao_configure_local_source').execute(
    { name: 'Single Local', localPaths: [root] },
    exec(),
  );
  assert.equal(configured.ok, true);
  assert.equal(Object.hasOwn(configured.source, 'baseURL'), false);
  assert.equal(Object.hasOwn(configured.source, 'account'), false);

  const collected = await server.tools.get('gitlab_collect').execute(range, exec());
  assert.equal(collected.totalCommits, 1);
  assert.deepEqual(collected.me, { account: null, username: null, email: '' });

  const target = collected.projects[0].repositories[0];
  const diff = await server.tools.get('gitlab_commit_diff').execute(
    { sourceId: target.sourceId, repo: target.id, sha: head },
    exec(),
  );
  assert.equal(Object.hasOwn(diff, 'projectId'), false);
  assert.equal(diff.files.length, 1);

  const slice = await server.tools.get('gitlab_file_slice').execute(
    { sourceId: target.sourceId, repo: target.id, ref: head, path: 'note.txt', startLine: 1, endLine: 2 },
    exec(),
  );
  assert.equal(Object.hasOwn(slice, 'projectId'), false);
  assert.match(slice.content, /1: line 1/u);
});
