import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import { apply } from '../index.js';

const owner = { principal: { kind: 'owner' } };
const exec = () => ({ agent: { session: { id: 'fixture' } }, callId: randomUUID(), signal: new AbortController().signal });

function host(credentials) {
  const tools = new Map();
  const commands = new Map();
  const sections = [];
  let route;
  apply({
    effect: fn => fn(),
    inject: (_names, callback) => callback({
      effect: fn => fn(),
      systemPrompt: {
        section(section) {
          sections.push(section);
          return () => {};
        },
      },
    }),
    skills: { register(skill) { sections.push(skill); } },
    credentials,
    webServer: {
      register(value) {
        route = value;
        return () => {};
      },
    },
    tools: {
      register(definition) {
        tools.set(definition.name, definition);
        return () => {};
      },
    },
    commands: {
      register(definition) {
        commands.set(definition.name, definition);
        return () => {};
      },
    },
  });
  return {
    tools,
    commands,
    sections,
    route,
    auth: route.auth,
    async request(action, args = {}, peer = owner) {
      const request = Readable.from([Buffer.from(JSON.stringify({ action, args }))]);
      request.method = 'POST';
      request.headers = { 'content-type': 'application/json' };
      const response = new EventEmitter();
      response.setHeader = () => {};
      response.end = value => {
        response.body = JSON.parse(value);
        response.writableFinished = true;
      };
      await route.handler(request, response, peer);
      return { status: response.statusCode, ...response.body };
    },
  };
}

function memoryStore() {
  return {
    stored: undefined,
    async readRecord() {
      return this.stored;
    },
    async modifyRecord(_key, mutate) {
      this.stored = await mutate(this.stored);
      return this.stored;
    },
    async deleteRecord() {
      this.stored = undefined;
    },
  };
}

function commit(seed, title, email = 'huang@example.com') {
  return {
    id: seed.repeat(40),
    title,
    message: title + '\n\nwith a body',
    author_email: email,
    authored_date: '2026-12-02T03:00:00.000Z',
    web_url: 'https://gitlab.example.com/commit/' + seed,
  };
}

/** A stand-in GitLab that answers the endpoints the report uses. */
function createGitLab(t) {
  const state = {
    requests: [],
    projects: [],
    commits: new Map(),
    diffs: [],
    fileText: '',
    failProjects: new Set(),
    unauthorized: false,
  };
  t.mock.method(globalThis, 'fetch', async (url, options = {}) => {
    const target = new URL(String(url));
    state.requests.push({ path: target.pathname, search: target.search, headers: options.headers ?? {} });
    if (target.pathname === '/oauth/token') {
      return Response.json({
        access_token: 'access-token-fixture',
        refresh_token: 'refresh-token-fixture',
        token_type: 'bearer',
        expires_in: 7200,
        created_at: Math.floor(Date.now() / 1000),
        scope: 'read_api',
      });
    }
    if (state.unauthorized) return Response.json({ message: '401 Unauthorized' }, { status: 401 });
    if (target.pathname === '/api/v4/user') {
      return Response.json({ username: 'huangyuefeng', name: '黄悦峰', commit_email: 'huang@example.com' });
    }
    if (target.pathname === '/api/v4/projects') return Response.json(state.projects);
    const commits = /^\/api\/v4\/projects\/(\d+)\/repository\/commits$/u.exec(target.pathname);
    if (commits) {
      const id = Number(commits[1]);
      if (state.failProjects.has(id)) return Response.json({ message: 'boom' }, { status: 500 });
      return Response.json(state.commits.get(id) ?? []);
    }
    if (/\/repository\/commits\/[^/]+\/diff$/u.test(target.pathname)) return Response.json(state.diffs);
    if (/\/repository\/files\/.+\/raw$/u.test(target.pathname)) return new Response(state.fileText, { status: 200 });
    return Response.json({ message: 'not found' }, { status: 404 });
  });
  return state;
}

test('the proxy is owner-only, sealed at rest, and groups commits into shares', {
  skip: process.platform !== 'win32',
}, async t => {
  const gitlab = createGitLab(t);
  const credentials = memoryStore();
  let server = host(credentials);

  await t.test('anonymous and non-owner callers never reach GitLab', async () => {
    assert.equal(server.auth, 'required');
    for (const principal of [null, { principal: { kind: 'guest' } }]) {
      assert.equal((await server.request('collect', {}, principal)).status, 403);
      const saved = await server.request('saveConnection', {
        baseURL: 'https://gitlab.example.com', account: 'x', secret: 'y',
      }, principal);
      assert.equal(saved.status, 403);
    }
    assert.equal(gitlab.requests.length, 0);
    assert.equal((await server.request('connection')).value.configured, false);
    assert.equal((await server.request('collect', { since: '2026-11-30', until: '2026-12-04' })).code, 'not-configured');
    assert.equal(server.commands.size, 0);
  });

  await t.test('HTTP password sign-in needs confirmation and stores no plaintext', async () => {
    const refused = await server.request('saveConnection', {
      baseURL: 'http://gitlab.example.com', account: 'huangyuefeng', secret: 'secret-pass', authMode: 'oauth',
    });
    assert.equal(refused.code, 'insecure');
    assert.equal(credentials.stored, undefined);

    const saved = await server.request('saveConnection', {
      baseURL: 'http://gitlab.example.com', account: 'huangyuefeng', secret: 'secret-pass',
      authMode: 'oauth', allowInsecure: true,
    });
    assert.equal(saved.ok, true, saved.message);
    assert.equal(saved.value.commitEmail, 'huang@example.com');
    assert.equal(saved.value.authMode, 'oauth');
    const exposed = JSON.stringify(saved) + JSON.stringify(credentials.stored);
    assert.ok(!exposed.includes('secret-pass'));
    assert.ok(!exposed.includes('access-token-fixture'));

    // A restarted host restores the same sealed grant.
    server = host(credentials);
    assert.equal((await server.request('checkConnection')).value.status, 'ready');
  });

  await t.test('a failing sign-in keeps the working connection', async () => {
    const previous = credentials.stored;
    gitlab.unauthorized = true;
    const failed = await server.request('saveConnection', {
      baseURL: 'http://gitlab.example.com', account: 'huangyuefeng', secret: 'wrong-pass',
      authMode: 'oauth', allowInsecure: true,
    });
    gitlab.unauthorized = false;
    assert.equal(failed.ok, false);
    assert.equal(failed.code, 'login-required');
    assert.equal(credentials.stored, previous);
    assert.equal((await server.request('connection')).value.account, 'huangyuefeng');
  });

  await t.test('collect groups logical projects, drops idle repositories and allocates 5% units', async () => {
    gitlab.projects = [
      { id: 11, path_with_namespace: 'spom-ai/spom-magic-cube', last_activity_at: '2026-12-03T10:00:00.000Z' },
      { id: 12, path_with_namespace: 'buildo/xbuilder-service', last_activity_at: '2026-12-02T10:00:00.000Z' },
      { id: 13, path_with_namespace: 'other/idle-repo', last_activity_at: '2026-10-01T10:00:00.000Z' },
    ];
    gitlab.commits = new Map([
      [11, [commit('a', 'feat: 消息中心'), commit('b', 'fix: 预览', 'someone@example.com')]],
      [12, [commit('c', 'chore: 网关'), commit('d', 'test: 权限')]],
    ]);
    const result = await server.request('collect', { since: '2026-11-30', until: '2026-12-04' });
    assert.equal(result.ok, true, result.message);
    const value = result.value;
    assert.equal(value.complete, true);
    assert.equal(value.totalCommits, 3);
    const shares = Object.fromEntries(value.projects.map(project => [project.name, project.percentage]));
    assert.deepEqual(shares, { 魔方: 35, buildo: 65 });
    assert.equal(Object.values(shares).reduce((left, right) => left + right, 0), 100);
    assert.deepEqual(value.inactiveProjects, ['桥梁工作台']);
    assert.deepEqual(value.unmatchedRepositories, []);
    const magic = value.projects.find(project => project.name === '魔方');
    assert.equal(magic.commits, 1);
    assert.equal(magic.repositories[0].commits[0].shortId, 'aaaaaaaa');
    assert.ok(!gitlab.requests.some(request => request.path.includes('/projects/13/')), 'idle repository was queried');
  });

  await t.test('an ungrouped repository is reported and a failure marks the run incomplete', async () => {
    gitlab.projects = [
      { id: 21, path_with_namespace: 'spom-ai/spom-magic-cube', last_activity_at: '2026-12-03T10:00:00.000Z' },
      { id: 22, path_with_namespace: 'loose/repo', last_activity_at: '2026-12-03T10:00:00.000Z' },
    ];
    gitlab.commits = new Map([
      [21, [commit('e', 'feat: 桥梁智能体')]],
      [22, [commit('f', 'docs: 说明')]],
    ]);
    const ok = await server.request('collect', { since: '2026-11-30', until: '2026-12-04' });
    assert.deepEqual(ok.value.unmatchedRepositories, ['loose/repo']);
    assert.equal(ok.value.projects.find(project => project.name === 'loose/repo').mapped, false);

    gitlab.failProjects = new Set([21]);
    const partial = await server.request('collect', { since: '2026-11-30', until: '2026-12-04' });
    gitlab.failProjects = new Set();
    assert.equal(partial.value.complete, false);
    assert.equal(partial.value.failedRepositories[0].repository, 'spom-ai/spom-magic-cube');
    assert.ok(!partial.value.inactiveProjects.includes('魔方'), 'a failed project must not read as inactive');
  });

  await t.test('diff and file reads are bounded and shaped for the panel', async () => {
    gitlab.diffs = [{ old_path: 'src/app.js', new_path: 'src/app.js', new_file: false, diff: '@@ -1 +1 @@\n-old\n+new' }];
    const paths = await server.request('diff', { projectId: 11, sha: 'a'.repeat(40), pathsOnly: true });
    assert.equal(paths.value.files[0].newPath, 'src/app.js');
    assert.equal(paths.value.files[0].diff, undefined);
    const file = await server.request('diff', { projectId: 11, sha: 'a'.repeat(40), file: 'src/app.js' });
    assert.match(file.value.files[0].diff, /\+new/u);
    assert.equal((await server.request('diff', { projectId: 11, sha: 'not-a-sha' })).code, 'bad-request');

    gitlab.fileText = 'line1\nline2\nline3\nline4\n';
    const slice = await server.request('file', {
      projectId: 11, ref: 'a'.repeat(40), path: 'src/app.js', startLine: 2, endLine: 3,
    });
    assert.equal(slice.value.content, '2: line2\n3: line3');
    assert.equal(slice.value.totalLines, 5);
    assert.equal((await server.request('file', { projectId: 11, ref: 'a'.repeat(40), path: 'src/app.js', startLine: 9, endLine: 4 })).code, 'bad-request');
  });

  await t.test('render tool output is the text the report is copied from', async () => {
    const tool = server.tools.get('weekly_render');
    const rendered = await tool.execute({
      since: '2026-11-30',
      until: '2026-12-04',
      projects: [
        { name: '魔方', commits: 3, items: ['通用对话：补齐消息引导'] },
        { name: 'buildo', commits: 2, items: ['消息中心：增加站内通知'] },
      ],
      inactive_projects: ['桥梁工作台'],
    }, exec());
    assert.match(rendered.report, /^魔方 · 3 个提交 · 60%$/mu);
    assert.match(rendered.report, /^buildo · 2 个提交 · 40%$/mu);
    assert.match(rendered.report, /^① 通用对话：补齐消息引导$/mu);
    assert.match(rendered.report, /台账请自行填写/u);
  });

  await t.test('logging out drops the grant and the tools stop working', async () => {
    assert.equal((await server.request('logout')).value.configured, false);
    assert.equal(credentials.stored, undefined);
    assert.equal((await server.request('collect', { since: '2026-11-30', until: '2026-12-04' })).code, 'not-configured');
    await assert.rejects(server.tools.get('gitlab_collect').execute({}, exec()), { code: 'not-configured' });
  });

  await t.test('the weekly workflow registers its skill and read tools', async () => {
    assert.ok(server.sections.some(section => section.name === 'gitlab-weekly-report'));
    assert.deepEqual([...server.tools.keys()].sort(), [
      'gitlab_collect', 'gitlab_commit_diff', 'gitlab_file_slice', 'weekly_render',
    ]);
    assert.deepEqual([...server.commands.keys()], []);
  });
});

test('request guards reject bad shapes before any work', {
  skip: process.platform !== 'win32',
}, async t => {
  const gitlab = createGitLab(t);
  const server = host(memoryStore());

  /** Raw requests bypass the JSON helper so content-type and method are testable. */
  async function raw(method, contentType, body) {
    const route = server.route;
    const request = Readable.from([Buffer.from(body)]);
    request.method = method;
    request.headers = { 'content-type': contentType };
    const response = new EventEmitter();
    response.setHeader = () => {};
    response.end = value => {
      response.body = JSON.parse(value);
      response.writableFinished = true;
    };
    await route.handler(request, response, owner);
    return { status: response.statusCode, ...response.body };
  }

  assert.equal((await raw('GET', 'application/json', '{}')).status, 405);
  assert.equal((await raw('POST', 'text/plain', '{}')).status, 415);
  assert.equal((await raw('POST', 'application/json', 'not json')).status, 400);
  assert.equal((await raw('POST', 'application/json', '{"action":"nope"}')).code, 'bad-request');
  assert.equal(gitlab.requests.length, 0);
});
