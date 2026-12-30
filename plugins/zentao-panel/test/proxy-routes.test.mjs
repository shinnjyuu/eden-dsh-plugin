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

function registerRoutes(settings = config, edit, tools = [], approve, ctx = {}) {
  const routes = new Map();
  ctx = {
    effect(fn) { return fn(); },
    webServer: {
      register(route) { routes.set(route.path, route); return () => {}; },
    },
    tools: { register(definition) { tools.push(definition); return () => {}; } },
    skills: { register() {} },
    approval: { request: approve },
    commands: { register() { return () => {}; } },
    systemPrompt: { section() { return () => {}; } },
    inject(_keys, fn) { fn(this); },
    ...ctx,
  };
  if (edit) {
    ctx.fiber = { entry: {} };
    ctx.configEditor = { edit };
  }
  apply(ctx, Config['~standard'].validate(settings).value);
  return routes;
}

test('all ZenTao tools register object parameter schemas with the expected required fields', () => {
  const tools = [];
  registerRoutes(config, undefined, tools);
  const requiredByTool = {
    zentao_connection: [],
    zentao_products: [],
    zentao_my_items: [],
    zentao_draft_story: ['productId', 'title'],
    zentao_create_story: ['productId', 'title'],
    zentao_assign_note: ['bugId', 'assignedTo', 'comment'],
    zentao_bugs: [],
    zentao_bug: ['bugId'],
    zentao_stories: [],
    zentao_story: ['storyId'],
    zentao_file: ['fileId'],
  };
  assert.deepEqual(tools.map(tool => tool.name).sort(), Object.keys(requiredByTool).sort());
  for (const { name, parameters } of tools) {
    const { type, properties, required = [] } = parameters;
    assert.equal(type, 'object', name);
    assert.ok(properties && Object.getPrototypeOf(properties) === Object.prototype, name);
    assert.ok(Array.isArray(required), name);
    for (const key of required) assert.ok(Object.hasOwn(properties, key), `${name}.${key}`);
    for (const [key, property] of Object.entries(properties)) {
      assert.notEqual(typeof property.required, 'boolean', `${name}.${key}`);
    }
    assert.deepEqual(required, requiredByTool[name], name);
  }
});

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
      allowWrite: true, allowWrites: true,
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

test('single-product panel sends one native page with the correct ZenTao view', async t => {
  const upstream = t.mock.method(ZenTaoClient.prototype, 'getJson', async path => {
    const url = new URL(path, config.baseURL);
    const isBug = url.pathname === '/products/4/bugs';
    assert.equal(url.pathname, '/products/4/' + (isBug ? 'bugs' : 'stories'));
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      browseType: isBug ? 'assigntome' : 'openedbyme', orderBy: 'id_desc', page: '2', limit: '20', pageID: '2', recPerPage: '20',
    });
    return { [isBug ? 'bugs' : 'stories']: [{ id: 7, title: 'Fixture' }], pager: { recTotal: '21' } };
  });
  const route = registerRoutes().get('/zentao-api');
  for (const [action, view] of [['productBugs', 'assignedToMe'], ['productStories', 'openedByMe']]) {
    const data = JSON.parse((await request(route, owner, { body: { action, args: { productId: '4', page: 2, view } } })).content);
    assert.equal(data.ok, true, data.message);
    assert.deepEqual([data.page, data.pageSize, data.total, data.totalPages, data.hasMore], [2, 20, 21, 2, false]);
    assert.deepEqual(data.items.map(item => item.id), [7]);
  }
  assert.equal(upstream.mock.callCount(), 2);
});

test('all-product panel fetches one bounded page per product and coalesces page and search reads per view', async t => {
  let now = 10_000;
  t.mock.method(Date, 'now', () => now);
  let directoryReads = 0;
  const reads = { all: 0, assigntome: 0, unclosed: 0, openedbyme: 0 };
  let allTotal = 200;
  let failedProductId;
  let inFlight = 0;
  let concurrent = 0;
  t.mock.method(ZenTaoClient.prototype, 'getJson', async path => {
    const url = new URL(path, config.baseURL);
    if (url.pathname === '/products') {
      directoryReads += 1;
      return { products: Array.from({ length: 7 }, (_, i) => ({ id: i + 1, name: 'Product ' + (i + 1) })) };
    }
    const product = Number(url.pathname.match(/^\/products\/(\d+)\/bugs$/)?.[1]);
    const browseType = url.searchParams.get('browseType');
    assert.ok(Object.hasOwn(reads, browseType));
    assert.equal(url.searchParams.get('page'), '1');
    assert.equal(url.searchParams.get('limit'), browseType === 'all' ? '60' : '200');
    reads[browseType] += 1;
    if (product === failedProductId) throw new Error('Fixture product unavailable');
    concurrent = Math.max(concurrent, ++inFlight);
    await Promise.resolve();
    inFlight -= 1;
    const bugs = Array.from({ length: 60 }, (_, i) => ({
      id: product * 100 - i, title: 'Fixture ' + product, status: 'active',
      assignedTo: i % 2 ? config.account : 'other', openedBy: i % 3 === 0 ? config.account : 'other',
    })).filter(bug => {
      if (browseType === 'assigntome') return bug.assignedTo === config.account;
      if (browseType === 'openedbyme') return bug.openedBy === config.account;
      return true;
    });
    return { total: browseType === 'all' ? allTotal : bugs.length, bugs };
  });
  const route = registerRoutes().get('/zentao-api');
  const read = async (args = {}, action = 'productBugs') => JSON.parse((await request(route, owner, { body: { action, args } })).content);
  assert.equal((await read({}, 'checkConnection')).state.status, 'ready');
  const [first, second, allSearch] = await Promise.all([
    read({ view: 'all' }), read({ view: 'all', page: 2 }), read({ view: 'all', query: 'fixture 7' }),
  ]);
  assert.deepEqual([first.page, first.items.length, first.total, first.totalPages, first.hasMore], [1, 20, 420, 21, true]);
  assert.deepEqual([first.items[0].id, second.items[0].id, allSearch.items[0].id], [700, 680, 700]);
  assert.deepEqual(first.incompleteProductIds.sort(), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(first.counts, { all: 420 });
  assert.deepEqual(allSearch.counts, { all: 60 });
  assert.deepEqual([directoryReads, reads.all, concurrent], [1, 7, 5]);

  const [assigned, assignedPage, assignedSearch] = await Promise.all([
    read({ view: 'assignedToMe' }), read({ view: 'assignedToMe', page: 2 }),
    read({ view: 'assignedToMe', query: 'fixture 7' }),
  ]);
  assert.deepEqual([assigned.items[0].id, assignedPage.items[0].id, assignedSearch.items[0].id], [699, 659, 699]);
  assert.deepEqual(assigned.incompleteProductIds, []);
  assert.deepEqual(assigned.counts, { assignedToMe: 210 });
  assert.deepEqual(assignedSearch.counts, { assignedToMe: 30 });
  assert.deepEqual((await read({ view: 'unclosed' })).counts, { unclosed: 420 });
  assert.deepEqual((await read({ view: 'openedByMe' })).counts, { openedByMe: 140 });
  assert.deepEqual(reads, { all: 7, assigntome: 7, unclosed: 7, openedbyme: 7 });
  assert.equal(directoryReads, 1);

  assert.equal((await read({ view: 'assignedToMe', refresh: true })).products.length, 7);
  assert.equal((await read({ view: 'all' })).total, 420);
  assert.deepEqual([directoryReads, reads.all, reads.assigntome], [2, 14, 14]);

  now += 30_001;
  allTotal = 60;
  const complete = await read({ view: 'all' });
  assert.deepEqual(complete.incompleteProductIds, []);
  assert.deepEqual(complete.failedProductIds, []);
  assert.deepEqual(complete.counts, { all: 420, unclosed: 420, assignedToMe: 210, openedByMe: 140 });
  assert.deepEqual((await read({ view: 'all', query: 'fixture 7' })).counts, { all: 60, unclosed: 60, assignedToMe: 30, openedByMe: 20 });
  assert.equal((await read({ view: 'assignedToMe' })).total, 210);
  assert.deepEqual([directoryReads, reads.all, reads.assigntome], [3, 21, 21]);

  failedProductId = 7;
  const saved = await read({ ...config, password: 'different-fixture' }, 'saveConnection');
  assert.equal(saved.ok, true, saved.message);
  const partial = await read({ view: 'all' });
  assert.deepEqual(partial.failedProductIds, [7]);
  assert.deepEqual(partial.incompleteProductIds, []);
  assert.deepEqual(partial.counts, { all: 360 });
  assert.equal((await read({ view: 'assignedToMe' })).total, 180);
  assert.deepEqual([directoryReads, reads.all, reads.assigntome], [4, 28, 28]);
});

test('all-product assigned bugs include older bug #5233 and exclude closed assignments', async t => {
  const bugs = Array.from({ length: 201 }, (_, i) => ({
    id: 5500 - i, status: 'closed', assignedTo: i === 0 ? config.account : 'other',
  }));
  bugs.push({ id: 5233, status: 'active', assignedTo: config.account });
  t.mock.method(ZenTaoClient.prototype, 'products', async () => [{ id: 4 }]);
  const upstream = t.mock.method(ZenTaoClient.prototype, 'getJson', async path => {
    const params = new URL(path, config.baseURL).searchParams;
    const matches = params.get('browseType') === 'assigntome' ? bugs.filter(bug => bug.assignedTo === config.account) : bugs;
    return { total: matches.length, bugs: matches.slice(0, Number(params.get('limit'))) };
  });
  const route = registerRoutes().get('/zentao-api');
  const read = async view => JSON.parse((await request(route, owner, {
    body: { action: 'productBugs', args: { productId: 'all', view } },
  })).content);
  const recent = await read('all');
  assert.equal(recent.total, 60);
  assert.deepEqual(recent.incompleteProductIds, [4]);
  assert.ok(!recent.items.some(bug => bug.id === 5233));

  const assigned = await read('assignedToMe');
  assert.equal(assigned.ok, true, assigned.message);
  assert.deepEqual(assigned.items.map(bug => bug.id), [5233]);
  assert.deepEqual(assigned.counts, { assignedToMe: 1 });
  assert.deepEqual(assigned.incompleteProductIds, []);
  assert.equal(upstream.mock.callCount(), 2);
  const url = new URL(upstream.mock.calls[1].arguments[0], config.baseURL);
  assert.equal(url.pathname, '/products/4/bugs');
  assert.equal(url.searchParams.get('browseType'), 'assigntome');
  assert.equal(url.searchParams.get('limit'), '200');
});

test('panel detects server-clamped pages and reports empty snapshots with upstream totals as incomplete', async t => {
  const api = new ZenTaoClient();
  api.configure(config);
  t.mock.method(api, 'products', async () => [{ id: 4 }, { id: 5 }]);
  t.mock.method(api, 'getJson', async path => {
    const url = new URL(path, config.baseURL);
    assert.equal(url.searchParams.get('limit'), '200');
    const bugs = url.pathname === '/products/4/bugs' ? Array.from({ length: 60 }, (_, i) => ({
      id: 150 - i, status: 'active', assignedTo: config.account,
    })) : [];
    return { bugs, total: 150 };
  });
  const view = 'assignedToMe';
  const clamped = await api.browseItems('bugs', { productId: 4, view, pageSize: 200 });
  assert.deepEqual([clamped.items.length, clamped.total, clamped.hasMore], [60, 150, true]);
  const empty = await api.browseItems('bugs', { productId: 5, view, pageSize: 200 });
  assert.deepEqual([empty.items.length, empty.total, empty.hasMore], [0, 150, false]);

  const snapshot = await api.browseItems('bugs', { view });
  assert.deepEqual(snapshot.incompleteProductIds.sort(), [4, 5]);
  assert.deepEqual(snapshot.failedProductIds, []);
  assert.deepEqual(snapshot.counts, { assignedToMe: 60 });
});

test('account filters match case-insensitively and safely skip null account fields', async t => {
  const api = new ZenTaoClient();
  api.configure({ ...config, account: 'Fixture-User' });
  t.mock.method(api, 'products', async () => [{ id: 4 }]);
  t.mock.method(api, 'getJson', async () => ({ bugs: [
    { id: 3, status: 'resolved', assignedTo: 'fixture-user', openedBy: null },
    { id: 2, status: 'active', assignedTo: null, openedBy: 'fixture-user' },
    { id: 1, status: 'closed', assignedTo: 'fixture-user', openedBy: 'fixture-user' },
  ] }));
  const assigned = await api.browseItems('bugs', { view: 'assignedToMe' });
  const opened = await api.browseItems('bugs', { view: 'openedByMe' });
  assert.deepEqual(assigned.items.map(bug => bug.id), [3]);
  assert.deepEqual(opened.items.map(bug => bug.id), [2, 1]);
  const work = await api.listItems('bugs', { view: 'assignedToMe' });
  assert.deepEqual(work.bugs.map(bug => bug.id), [3]);
  assert.deepEqual(work.counts, { all: 3, unclosed: 2, assignedToMe: 1, openedByMe: 2 });
});

test('single-product pagination handles a full final page when ZenTao omits totals', async t => {
  const upstream = t.mock.method(ZenTaoClient.prototype, 'getJson', async path => {
    const page = new URL(path, config.baseURL).searchParams.get('page');
    return { bugs: page === '1' ? Array.from({ length: 20 }, (_, i) => ({ id: 20 - i })) : [] };
  });
  const api = new ZenTaoClient();
  api.configure(config);
  const first = await api.browseItems('bugs', { productId: 4 });
  assert.deepEqual([first.total, first.totalPages, first.hasMore], [null, null, true]);
  const last = await api.browseItems('bugs', { productId: 4, page: 2 });
  assert.deepEqual([last.page, last.items.length, last.total, last.totalPages, last.hasMore], [1, 20, 20, 1, false]);
  assert.equal(upstream.mock.callCount(), 2);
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
  assert.match(response.headers.get('content-disposition'), /^attachment/);
  assert.deepEqual(download.mock.calls[0].arguments, ['/files/10/download']);
});

const pngBytes = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jQeUAAAAASUVORK5CYII=', 'base64');

function deniedBinary(t, endpoint) {
  return t.mock.method(ZenTaoClient.prototype, 'getBinary', async path => {
    if (path.includes(endpoint)) {
      const error = new Error('禅道文件读取失败：HTTP 403');
      error.status = 403;
      throw error;
    }
    return { bytes: pngBytes, contentType: 'application/octet-stream', fileName: 'attachment.png' };
  });
}

test('preview falls back to read only after a 403 and preserves the image guarding', async (t) => {
  const upstream = deniedBinary(t, '/preview');
  const route = registerRoutes().get('/zentao-api/file');
  const response = await request(route, owner, { url: '/zentao-api/file/16283?preview=1' });
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('content-type'), 'image/png');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('content-disposition'), "inline; filename*=UTF-8''attachment.png");
  assert.deepEqual(response.content, pngBytes);
  assert.deepEqual(upstream.mock.calls.map(call => call.arguments[0]), [
    '/files/16283/preview?fileID=16283', '/files/16283/read?fileID=16283',
  ]);
});

test('PDF download falls back to read after a 403 but keeps octet-stream downloads unchanged', async (t) => {
  t.mock.method(ZenTaoClient.prototype, 'fileMeta', async () => ({ extension: 'pdf' }));
  const upstream = deniedBinary(t, '/download');
  const route = registerRoutes().get('/zentao-api/file');
  const response = await request(route, owner, { url: '/zentao-api/file/16284' });
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('content-type'), 'application/octet-stream');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('content-disposition'), "attachment; filename*=UTF-8''attachment.png");
  assert.deepEqual(response.content, pngBytes);
  assert.deepEqual([0, 1].map(index => upstream.mock.calls[index].arguments[0]), [
    '/files/16284/download', '/files/16284/read?fileID=16284',
  ]);
  const direct = { bytes: pngBytes, contentType: 'image/png' };
  upstream.mock.mockImplementationOnce(async () => direct);
  const other = await request(route, owner, { url: '/zentao-api/file/16285' });
  assert.equal(other.statusCode, 200);
  assert.equal(other.headers.get('content-type'), 'image/png');
  assert.equal(other.headers.get('content-disposition'), 'attachment');
  assert.equal(upstream.mock.callCount(), 3);
  assert.deepEqual(upstream.mock.calls[2].arguments, ['/files/16285/download']);
});

test('proxy preserves non-403 binary errors and rejects an invalid fallback image', async (t) => {
  for (const status of [404, undefined]) {
    const error = Object.assign(new Error('file unavailable'), status === undefined ? {} : { status });
    const upstream = t.mock.method(ZenTaoClient.prototype, 'getBinary', async () => { throw error; });
    const route = registerRoutes().get('/zentao-api/file');
    for (const url of ['/zentao-api/file/11?preview=1', '/zentao-api/file/11']) {
      upstream.mock.resetCalls();
      const response = await request(route, owner, { url });
      assert.equal(response.statusCode, 502);
      assert.equal(JSON.parse(response.content).code, 'upstream-failed');
      assert.equal(upstream.mock.callCount(), 1);
    }
  }
  t.mock.method(ZenTaoClient.prototype, 'fileMeta', async () => ({ extension: 'pdf' }));
  t.mock.method(ZenTaoClient.prototype, 'getBinary', async path => {
    if (path.endsWith('/download')) throw Object.assign(new Error('denied'), { status: 403 });
    return { bytes: Buffer.from('<html>Sign in</html>'), contentType: 'application/octet-stream' };
  });
  const response = await request(registerRoutes().get('/zentao-api/file'), owner, { url: '/zentao-api/file/12?preview=1' });
  assert.equal(response.statusCode, 502);
  assert.equal(JSON.parse(response.content).code, 'upstream-failed');
});

test('zentao_file uses the read fallback after preview is denied', async (t) => {
  t.mock.method(ZenTaoClient.prototype, 'fileMeta', async () => ({ title: 'screenshot.png' }));
  const upstream = deniedBinary(t, '/preview');
  const attachments = [];
  const tools = [];
  registerRoutes(config, undefined, tools, undefined, {
    get: name => name === 'attachments' ? { async saveImage(image) { attachments.push(image); return { id: 'saved' }; } } : undefined,
  });
  const tool = tools.find(item => item.name === 'zentao_file');
  const result = await tool.execute({ fileId: 16285, preview: true }, {});
  assert.equal(attachments[0].mediaType, 'image/png');
  assert.deepEqual(attachments[0].data, pngBytes);
  assert.equal(attachments[0].name, 'screenshot.png');
  assert.deepEqual(result.attachment, { id: 'saved' });
  assert.deepEqual(upstream.mock.calls.map(call => call.arguments[0]), [
    '/files/16285/preview?fileID=16285', '/files/16285/read?fileID=16285',
  ]);
  upstream.mock.resetCalls();
  const missing = Object.assign(new Error('not found'), { status: 404 });
  upstream.mock.mockImplementationOnce(async () => { throw missing; });
  await assert.rejects(tool.execute({ fileId: 16285, preview: true }, {}), error => error === missing);
  assert.deepEqual(upstream.mock.calls.map(call => call.arguments[0]), ['/files/16285/preview?fileID=16285']);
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
    allowWrite: true, allowWrites: true,
  });
});

test('all product views count loaded rows before paging and reuse the same bounded product scan', async t => {
  const c = new ZenTaoClient();
  c.configure(config);
  t.mock.method(c, 'products', async () => [{ id: 1 }, { id: 2 }, { id: 3 }]);
  const fetch = t.mock.method(c, 'getJson', async path => {
    const product = Number(path.split('/')[2]);
    if (product === 3) throw new Error('unavailable');
    return { bugs: [
      { id: product * 10, assignedTo: config.account, openedBy: 'author', status: 'resolved', title: '回归' },
      { id: product * 10 + 1, assignedTo: config.account, openedBy: config.account, status: 'closed' },
    ] };
  });
  const mine = await c.listItems('bugs', { view: 'assignedToMe' });
  assert.deepEqual(mine.bugs.map(b => b.id), [20, 10]);
  assert.deepEqual(mine.failedProductIds, [3]);
  assert.deepEqual(mine.counts, { all: 4, unclosed: 2, assignedToMe: 2, openedByMe: 2 });
  const created = await c.listItems('bugs', { view: 'openedByMe', offset: 1 });
  assert.deepEqual(created.bugs.map(b => b.id), [11]);
  assert.equal(fetch.mock.callCount(), 3);
});

test('only a Work approval can append a note, then assignment and unchanged bug state are read back', async t => {
  let allowed = false;
  const tools = [];
  const route = registerRoutes(config, undefined, tools, async () => allowed ? 'allowed-once' : 'rejected').get('/zentao-api');
  const before = { id: 12, status: 'active', title: 'Preview', steps: 'Read', assignedTo: 'dev', mailto: 'one,two' };
  let saved;
  let modified = false;
  t.mock.method(ZenTaoClient.prototype, 'users', async () => [{ account: 'tester' }]);
  t.mock.method(ZenTaoClient.prototype, 'getJson', async path => {
    assert.equal(path, '/bugs/12');
    return { bug: saved ? { ...before, assignedTo: saved.assignedTo, status: modified ? 'closed' : 'active' } : before,
      actions: saved ? [{ id: 7, action: 'assigned', comment: saved.comment }] : [] };
  });
  const post = t.mock.method(ZenTaoClient.prototype, 'postJson', async (path, args) => {
    assert.equal(path, '/bugs/12/assignTo?bugID=12');
    assert.deepEqual(args.mailto, ['one', 'two']);
    saved = args;
    throw new Error('response lost'); // Reconcile the one accepted request.
  });
  const assign = tools.find(tool => tool.name === 'zentao_assign_note');
  const args = { bugId: 12, assignedTo: 'tester', comment: '已验证\n转测试' };
  const exec = { agent: {}, callId: 'test' };
  assert.equal(JSON.parse((await request(route, owner, { body: { action: 'write', args } })).content).code, 'unknown-action');
  await assert.rejects(assign.execute(args, exec), /未获确认/);
  assert.equal(post.mock.callCount(), 0);
  allowed = true;
  const result = await assign.execute(args, exec);
  assert.equal(result.actionId, 7);
  assert.equal(result.status, 'active');
  assert.equal(result.comment, '<p>已验证</p><p>转测试</p>');
  assert.equal(post.mock.callCount(), 1);
  saved = null;
  modified = true;
  await assert.rejects(assign.execute(args, exec), /回读/);
});

test('handoff images are tied to this bug, verified by content and reused after a successful upload', async t => {
  const client = new ZenTaoClient();
  client.configure(config);
  const picture = { mediaType: 'image/png', data: Buffer.from([137, 80, 78, 71]) };
  let files = {};
  const guards = [];
  t.mock.method(client, 'token', async () => 'fixture');
  const post = t.mock.method(globalThis, 'fetch', async (url, opts) => {
    assert.equal(url, config.baseURL + '/api.php/v2/files');
    assert.equal(opts.method, 'POST');
    assert.equal(opts.body.get('objectID'), '42');
    assert.equal(opts.body.get('objectType'), 'bug');
    files = { 7: { title: opts.body.get('file').name } };
    return new Response(null, { status: 201 });
  });
  t.mock.method(client, 'getJson', async path => {
    assert.equal(path, '/bugs/42');
    return { bug: { files } };
  });
  t.mock.method(client, 'fileMeta', async () => ({ objectType: 'bug', objectID: 42 }));
  const preview = t.mock.method(client, 'getBinary', async () => ({ bytes: picture.data }));
  const image = await client.handoffImage(42, picture, {}, () => guards.push('checked'));
  assert.match(image.html, /file-read-7\.png/);
  assert.deepEqual(guards, ['checked']);
  assert.deepEqual(await client.handoffImage(42, picture, files, () => {}), image);
  assert.equal(post.mock.callCount(), 1);
  preview.mock.mockImplementation(async () => ({ bytes: Buffer.from('different') }));
  await assert.rejects(client.handoffImage(42, picture, files, () => {}), /原图核验失败/);
});

function storyFixture(t) {
  const reads = [];
  const writes = [];
  const stored = { id: '101', product: { id: 2 }, title: '反馈 &amp; 改进', status: 'draft' };
  t.mock.method(ZenTaoClient.prototype, 'getJson', async path => {
    reads.push(path);
    if (path === '/products/2') return { product: { id: 2, name: '桌面端', reviewer: 'qa' }, branches: { 0: '全部', 7: '桌面' } };
    if (path === '/products/2/story/modules') return { tree: [{ id: 3, name: '产品', children: [{ id: 4, name: '搜索' }] }] };
    if (path === '/products/2/productplans') return { plans: [{ id: 10, title: '本月' }, { id: 11, title: '旧计划', deleted: '1' }] };
    if (path === '/stories/101') return { story: stored };
    if (path.startsWith('/users?')) return { users: [
      { account: 'qa', realname: '张宁' }, { account: 'dev', realname: '李明' }, { account: 'dev2', realname: '李明' },
    ] };
    throw new Error('unexpected read ' + path);
  });
  t.mock.method(ZenTaoClient.prototype, 'postJson', async (path, body, ensureCurrent) => {
    ensureCurrent();
    writes.push({ path, body });
    return { id: 101 };
  });
  return { reads, writes, stored };
}

test('Work resolves a read-only story draft and asks about ambiguous or unavailable options', async t => {
  const { writes } = storyFixture(t);
  const tools = [];
  registerRoutes({ ...config, allowWrite: false }, undefined, tools, () => assert.fail('Draft requested approval'));
  const run = args => tools.find(tool => tool.name === 'zentao_draft_story').execute({ productId: 2, title: '提交反馈', ...args }, {});
  const draft = await run({ module: '搜索', plan: '本月', branch: 7, reviewer: ['张宁'], mailto: ['张宁', 'qa'], assignedTo: 'dev' });
  assert.equal(draft.productName, '桌面端');
  assert.deepEqual(draft.notes, []);
  assert.equal(draft.readyToCreate, true);
  assert.deepEqual(draft.draft, { productId: 2, title: '提交反馈', category: 'feature', pri: '3',
    module: '4', plan: '10', branch: 7, assignedTo: 'dev', reviewer: ['qa'], mailto: ['qa'] });
  const unresolved = await run({ assignedTo: '李明', reviewer: ['dev'], plan: '旧计划', branch: 99 });
  assert.equal(unresolved.readyToCreate, false);
  assert.match(unresolved.notes.join('\n'), /匹配多项.*dev2/);
  assert.match(unresolved.notes.join('\n'), /旧计划.*未匹配/);
  assert.match(unresolved.notes.join('\n'), /评审人.*未匹配/);
  assert.match(unresolved.notes.join('\n'), /分支/);
  assert.deepEqual((await run({})).draft.reviewer, ['qa']);
  await assert.rejects(run({ title: '  ' }), /需求名称/);
  await assert.rejects(run({ estimate: -1 }), /预计工时/);
  assert.equal(writes.length, 0);
});

test('approved story creation posts resolved fields once, then verifies the returned story identity', async t => {
  const { reads, writes, stored } = storyFixture(t);
  const tools = [];
  const approvals = [];
  let decision = 'rejected';
  const route = registerRoutes(config, undefined, tools, async payload => { approvals.push(payload); return decision; }).get('/zentao-api');
  const tool = name => tools.find(tool => tool.name === name);
  const exec = { agent: {}, callId: 'child', rootCallId: 'root' };
  const fields = { title: '反馈 & 改进', productId: 2, module: '搜索', plan: '本月', branch: 7, assignedTo: 'dev',
    reviewer: ['张宁'], mailto: ['qa'], estimate: 0, draft: true, source: 'user', spec: '安全 <说明>', verify: '一\n二' };
  const { draft } = await tool('zentao_draft_story').execute(fields, exec);
  const create = args => tool('zentao_create_story').execute(args, exec);
  for (const action of ['createStory', 'zentao_create_story']) {
    const res = await request(route, owner, { body: { action, args: draft } });
    assert.equal(JSON.parse(res.content).code, 'unknown-action');
  }
  await assert.rejects(create({ ...draft, plan: '不存在' }), /未匹配/);
  assert.equal(approvals.length, 0);
  await assert.rejects(create(draft), /未获确认/);
  assert.equal(writes.length, 0);
  decision = 'allowed-once';
  const detail = await create(draft);
  assert.equal(detail.story.id, '101');
  assert.equal(approvals.at(-1).callId, 'root');
  assert.equal(approvals.at(-1).toolName, 'zentao_create_story');
  assert.match(approvals.at(-1).reason, /桌面端.*反馈 & 改进/);
  assert.match(approvals.at(-1).reason, /评审人：qa/);
  assert.match(approvals.at(-1).reason, /验收标准\n一\n二/u);
  assert.deepEqual(writes, [{ path: '/story/create?productID=2', body: {
    title: fields.title, product: 2, category: 'feature', pri: '3', branch: 7, branches: [7],
    module: 4, modules: [4], plan: [10], plans: [10], assignedTo: 'dev', reviewer: ['qa'], mailto: ['qa'],
    estimate: 0, source: 'user', status: 'draft', spec: '<p>安全 &lt;说明&gt;</p>', verify: '<p>一</p><p>二</p>',
  } }]);
  assert.equal(reads.at(-1), '/stories/101');
  stored.product = 99;
  await assert.rejects(create(draft), /#101.*不一致/);
  assert.equal(writes.length, 2);
});

test('both Work writes honor the persisted write switch and a connection change during approval', async t => {
  const { reads, writes } = storyFixture(t);
  const tools = [];
  let persisted;
  let decisions = 0;
  let revoke;
  const route = registerRoutes({ ...config, allowWrite: false }, (_entry, update) => { persisted = update({}, {}); }, tools,
    async () => { decisions++; await revoke(); return 'allowed-once'; }).get('/zentao-api');
  t.mock.method(ZenTaoClient.prototype, 'products', async () => [{ id: 2, name: '桌面端' }]);
  const save = async flag => {
    const res = await request(route, owner, { body: { action: 'saveConnection', args: {
      baseURL: config.baseURL, account: config.account, allowWrite: flag,
    } } });
    assert.equal(JSON.parse(res.content).connection.allowWrite, flag);
    assert.equal(persisted.allowWrite, flag);
    assert.equal(persisted.allowWrites, flag);
  };
  revoke = () => save(false);
  const exec = { agent: {}, callId: 'call' };
  for (const [name, args] of [
    ['zentao_create_story', { productId: 2, title: '创建' }],
    ['zentao_assign_note', { bugId: 5, assignedTo: 'qa', comment: '交接' }],
  ]) {
    const run = () => tools.find(tool => tool.name === name).execute(args, exec);
    const before = reads.length;
    await assert.rejects(run(), /允许写操作/);
    assert.equal(reads.length, before);
    await save(true);
    await assert.rejects(run(), /允许写操作/);
  }
  assert.equal(decisions, 2);
  assert.equal(writes.length, 0);
});
