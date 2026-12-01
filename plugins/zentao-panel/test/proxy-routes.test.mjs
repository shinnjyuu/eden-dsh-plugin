import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import { apply, Config } from '../index.js';
import { ZenTaoClient } from '../zentao.js';

const owner = { principal: { kind: 'owner' } };
const config = {
  baseURL: 'https://zentao.example.test/zentao',
  account: 'fixture-user',
  password: 'fixture-only',
  allowWrites: true,
};

function registerRoutes(settings = config, edit) {
  const routes = new Map();
  const ctx = {
    effect(fn) { return fn(); },
    webServer: {
      register(route) { routes.set(route.path, route); return () => {}; },
    },
    tools: { register() { return () => {}; } },
    commands: { register() { return () => {}; } },
    systemPrompt: { section() { return () => {}; } },
    inject(_keys, fn) { fn(this); },
  };
  if (edit) {
    ctx.fiber = { entry: {} };
    ctx.configEditor = { edit };
  }
  apply(ctx, Config['~standard'].validate(settings).value);
  return routes;
}

async function request(route, peer, { body, url = route.path } = {}) {
  const req = Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))]);
  req.url = url;
  req.method = body === undefined ? 'GET' : 'POST';
  req.headers = body === undefined ? {} : { 'content-type': 'application/json' };
  const res = {
    headers: new Map(),
    statusCode: 200,
    setHeader(name, value) { this.headers.set(name, value); },
    end(content) { this.content = content; },
  };
  await route.handler(req, res, peer);
  return res;
}

test('owner can read connection settings through the authenticated proxy', async () => {
  const route = registerRoutes().get('/zentao-api');
  assert.equal(route.auth, 'required');
  const response = await request(route, owner, { body: { action: 'connection' } });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(JSON.parse(response.content), {
    ok: true,
    connection: {
      configured: true,
      baseURL: config.baseURL,
      account: config.account,
      allowWrites: true,
    },
  });
});

test('bug and story details carry ordered history and rich comments through the read-only proxy', async t => {
  const notes = '<p>Fix verified. <img src="/zentao/file-read-7.png"></p>';
  const actions = [
    { id: '7', action: 'assigned', actor: 'reviewer', date: '2026-12-01 11:30:00', extra: 'developer', comment: '<p>Checking.</p>' },
    { id: '4', action: 'opened', actor: 'reporter', date: '2026-12-01 09:00:00' },
    {
      id: '5', action: 'assigned', actor: 'reviewer', date: '2026-12-01 10:30:00',
      extra: 'developer', comment: notes, objectType: 'bug', vision: 'rnd',
      history: [
        { field: 'assignedTo', old: 'reviewer', new: 'developer', oldValue: '评审员', newValue: '开发者', diff: '<p>diff</p>' },
        { field: 'steps', old: 'a', new: 'b' },
      ],
    },
    { id: '6', action: 'assigned', actor: 'developer', date: '2026-12-01 11:30:00', extra: 'developer', comment: '<p>Checked.</p>', history: [] },
    { id: '3', action: 'edited', actor: 'reviewer' },
  ];
  const fetch = t.mock.method(ZenTaoClient.prototype, 'getJson', async path => {
    if (path === '/bugs/12') return { bug: { id: 12, title: 'Fixture Bug', steps: '<p>Steps</p>' }, actions };
    if (path === '/stories/23') return { story: { id: 23, title: 'Fixture story', spec: '<p>Spec</p>' }, actions };
    assert.fail('Unexpected ZenTao read');
  });
  const route = registerRoutes({ ...config, allowWrites: false }).get('/zentao-api');
  for (const body of [{ action: 'bug', args: { bugId: 12 } }, { action: 'story', args: { storyId: 23 } }]) {
    const data = JSON.parse((await request(route, owner, { body })).content);
    assert.equal(data.ok, true);
    assert.deepEqual(data.history.map(entry => entry.id), [4, 5, 6, 7, 3]);
    assert.equal(data.history[3].action, 'assigned', 'missing changes do not establish a comment-only operation');
    assert.equal(data.history[2].action, 'commented');
    assert.equal(data.history[2].assignee, '');
    assert.deepEqual(data.history[1], {
      id: 5, action: 'assigned', actor: 'reviewer', date: '2026-12-01 10:30:00',
      assignee: '开发者', comment: notes,
      changes: [{ field: 'assignedTo', before: '评审员', after: '开发者' }],
    });
  }
  assert.equal(fetch.mock.callCount(), 2, 'history uses the existing detail read');
  assert.equal(Object.hasOwn(await new ZenTaoClient().bug(12), 'history'), false);
});

test('distinguishes a supported empty history from a detail API without actions', async t => {
  t.mock.method(ZenTaoClient.prototype, 'getJson', async path => path === '/bugs/12'
    ? { bug: { id: 12 }, actions: [] }
    : { story: { id: 23 } });
  const route = registerRoutes().get('/zentao-api');
  const bug = JSON.parse((await request(route, owner, { body: { action: 'bug', args: { bugId: 12 } } })).content);
  const story = JSON.parse((await request(route, owner, { body: { action: 'story', args: { storyId: 23 } } })).content);
  assert.deepEqual(bug.history, []);
  assert.equal(story.history, null);
});

test('initial connection check reuses products and distinguishes missing credentials, rejected login and upstream errors', async t => {
  let response = { products: [{ id: 4, name: 'Fixture' }] };
  let status = 200;
  const fetch = t.mock.method(globalThis, 'fetch', async url => String(url).endsWith('/users/login')
    ? Response.json({ status: 'success', token: 'fixture-token' })
    : Response.json(response, { status }));
  const read = async route => JSON.parse((await request(route, owner, { body: { action: 'checkConnection' } })).content).state;
  assert.equal((await read(registerRoutes({}).get('/zentao-api'))).status, 'unconfigured');
  assert.equal(fetch.mock.callCount(), 0);

  const route = registerRoutes().get('/zentao-api');
  const ready = await read(route);
  assert.equal(ready.status, 'ready');
  assert.deepEqual(ready.products, [{ id: 4, name: 'Fixture', code: null, status: null, order: null }]);
  assert.equal(fetch.mock.callCount(), 2);
  assert.equal(Object.hasOwn(ready.connection, 'password'), false);

  status = 403;
  response = { error: 'permission denied' };
  assert.equal((await read(route)).status, 'error');
  status = 401;
  assert.equal((await read(route)).status, 'needs-auth');
  status = 503;
  assert.equal((await read(route)).status, 'error');
});

test('saving a validated ZenTao connection preserves the old settings if persistence fails', async t => {
  let stored = { ...config };
  let failSave = true;
  t.mock.method(ZenTaoClient.prototype, 'products', async () => [{ id: 7, name: 'Fixture' }]);
  const routes = registerRoutes(config, async (_entry, mutate) => {
    if (failSave) throw new Error('Fixture configuration unavailable');
    stored = mutate(stored, {});
  });
  const route = routes.get('/zentao-api');
  const save = async () => JSON.parse((await request(route, owner, {
    body: { action: 'saveConnection', args: { baseURL: config.baseURL, account: config.account, allowWrites: false } },
  })).content);
  assert.equal((await save()).code, 'save-failed');
  const before = await request(route, owner, { body: { action: 'connection' } });
  assert.equal(JSON.parse(before.content).connection.allowWrites, true);
  failSave = false;
  const after = await save();
  assert.equal(after.connection.allowWrites, false);
  assert.deepEqual(after.products, [{ id: 7, name: 'Fixture' }]);
  assert.equal(stored.password, config.password);
});

test('owner can preview an octet-stream image through the authenticated proxy', async (t) => {
  t.mock.method(ZenTaoClient.prototype, 'fileMeta', async () => ({ extension: '.PNG' }));
  const image = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jQeUAAAAASUVORK5CYII=', 'base64');
  const preview = t.mock.method(ZenTaoClient.prototype, 'getBinary', async () => ({
    bytes: image,
    contentType: 'application/octet-stream',
    fileName: 'preview.png',
  }));
  const route = registerRoutes().get('/zentao-api/file');
  assert.equal(route.auth, 'required');
  const response = await request(route, owner, { url: '/zentao-api/file/7' });
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('content-type'), 'image/png');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('cache-control'), 'private, max-age=600');
  assert.deepEqual(response.content, image);
  assert.deepEqual(preview.mock.calls[0].arguments, ['/files/7/preview?fileID=7']);
});

test('an inline image uses the preview route even without a known metadata extension', async (t) => {
  t.mock.method(ZenTaoClient.prototype, 'fileMeta', async () => ({ extension: null }));
  const image = Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64');
  const preview = t.mock.method(ZenTaoClient.prototype, 'getBinary', async () => ({
    bytes: image, contentType: 'application/octet-stream',
  }));
  const route = registerRoutes().get('/zentao-api/file');
  const response = await request(route, owner, { url: '/zentao-api/file/8?preview=1' });
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('content-type'), 'image/gif');
  assert.deepEqual(preview.mock.calls[0].arguments, ['/files/8/preview?fileID=8']);
});

test('the preview proxy rejects a login page, an error document, and an empty response', async (t) => {
  t.mock.method(ZenTaoClient.prototype, 'fileMeta', async () => ({ extension: 'png' }));
  const responses = [
    Buffer.from('<html>Sign in</html>'),
    Buffer.from('{"status":"fail","message":"Unavailable"}'),
    Buffer.alloc(0),
  ];
  t.mock.method(ZenTaoClient.prototype, 'getBinary', async () => ({
    bytes: responses.shift(), contentType: 'image/png',
  }));
  const route = registerRoutes().get('/zentao-api/file');
  for (const _ of responses.slice()) {
    const response = await request(route, owner, { url: '/zentao-api/file/9?preview=1' });
    assert.equal(response.statusCode, 502);
    assert.equal(JSON.parse(response.content).code, 'upstream-failed');
  }
});

test('non-image attachments still use the download endpoint', async (t) => {
  t.mock.method(ZenTaoClient.prototype, 'fileMeta', async () => ({ extension: 'pdf' }));
  const download = t.mock.method(ZenTaoClient.prototype, 'getBinary', async () => ({
    bytes: Buffer.from('%PDF-1.7'), contentType: 'application/pdf', fileName: 'notes.pdf',
  }));
  const route = registerRoutes().get('/zentao-api/file');
  const response = await request(route, owner, { url: '/zentao-api/file/10' });
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('content-type'), 'application/pdf');
  assert.deepEqual(download.mock.calls[0].arguments, ['/files/10/download']);
});

test('requests without an owner are rejected before accessing ZenTao', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => assert.fail('Unauthorized upstream request'));
  const routes = registerRoutes();
  for (const peer of [undefined, { principal: { kind: 'guest' } }]) {
    const connections = await request(routes.get('/zentao-api'), peer, {
      body: {
        action: 'saveConnection',
        args: { baseURL: config.baseURL, account: 'other-user', password: 'fixture-only' },
      },
    });
    const attachment = await request(routes.get('/zentao-api/file'), peer, {
      url: '/zentao-api/file/7?preview=1',
    });
    for (const response of [connections, attachment]) {
      assert.equal(response.statusCode, 403);
      assert.equal(JSON.parse(response.content).code, 'forbidden');
    }
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test('a failed ZenTao login reports a JSON error and preserves the working connection', async (t) => {
  t.mock.method(ZenTaoClient.prototype, 'token', async () => {
    throw new Error('禅道登录失败：HTTP 401');
  });
  const route = registerRoutes().get('/zentao-api');
  const failed = await request(route, owner, {
    body: {
      action: 'saveConnection',
      args: {
        baseURL: config.baseURL,
        account: 'other-user',
        password: 'incorrect-fixture',
        allowWrites: false,
      },
    },
  });
  assert.match(failed.headers.get('content-type'), /^application\/json/);
  assert.deepEqual(JSON.parse(failed.content), {
    ok: false,
    code: 'login-failed',
    message: '禅道登录失败：HTTP 401',
  });
  const current = await request(route, owner, { body: { action: 'connection' } });
  assert.deepEqual(JSON.parse(current.content).connection, {
    configured: true,
    baseURL: config.baseURL,
    account: config.account,
    allowWrites: true,
  });
});
