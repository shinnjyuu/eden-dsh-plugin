import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { createConnections, windowsCredentialProtection } from '../connection.js';
import { originPath } from '../local-git.js';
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

function serverFixture(t) {
  // Exercise the normal proxy and tool entry points on non-Windows CI as well.
  // The separate proxy suite exercises Windows DPAPI itself.
  for (const key of ['seal', 'open']) t.mock.method(windowsCredentialProtection, key, fixtureProtection[key]);
  const server = host(memoryStore());
  return { ...server, async call(action, args) {
    const result = await server.request(action, args);
    assert.equal(result.ok, true, result.message);
    return result.value;
  } };
}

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
