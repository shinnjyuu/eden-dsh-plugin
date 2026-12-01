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

function registerRoutes() {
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
  apply(ctx, Config['~standard'].validate(config).value);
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
