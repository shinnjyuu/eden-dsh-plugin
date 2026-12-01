import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import { apply } from '../index.js';
import { account, createJenkinsFixture, deployment, job, password, token } from './jenkins-fixture.mjs';

const owner = { principal: { kind: 'owner' } };
const exec = () => ({ agent: { session: { id: 'work-fixture' } }, callId: randomUUID(), signal: new AbortController().signal });

function host(credentials, approve) {
  const tools = new Map();
  const commands = new Map();
  let route;
  apply({
    effect(fn) { return fn(); },
    credentials,
    webServer: { register(value) { route = value; return () => {}; } },
    tools: { register(definition) { tools.set(definition.name, definition); return () => {}; } },
    commands: { register(definition) { commands.set(definition.name, definition); return () => {}; } },
    approval: { request: approve },
  });
  return {
    tools, commands, auth: route.auth,
    async request(action, args = {}, peer = owner) {
      const request = Readable.from([Buffer.from(JSON.stringify({ action, args }))]);
      request.method = 'POST';
      request.headers = { 'content-type': 'application/json' };
      const response = new EventEmitter();
      response.setHeader = () => {};
      response.end = value => { response.body = JSON.parse(value); response.writableFinished = true; };
      await route.handler(request, response, peer);
      return { status: response.statusCode, ...response.body };
    },
  };
}

test('the Windows host persists and restores connection, scopes the proxy, and requires Work approval', {
  skip: process.platform !== 'win32',
}, async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  let stored;
  let denyStoreWrite = false;
  const credentials = {
    readRecord: async () => stored,
    async modifyRecord(_key, mutate) {
      if (denyStoreWrite) throw new Error('fixture store unavailable');
      stored = await mutate(stored);
      return stored;
    },
  };
  let decision = async () => 'unavailable';
  let server = host(credentials, request => decision(request));
  const connection = { baseURL: fixture.baseURL, username: account, authMode: 'password', secret: password };
  let connectionId;

  await t.test('anonymous and non-owner requests never reach Jenkins', async () => {
    assert.equal(server.auth, 'required');
    for (const principal of [null, { principal: { kind: 'guest' } }]) {
      assert.equal((await server.request('saveConnection', connection, principal)).status, 403);
      assert.equal((await server.request('start', { job, requestId: randomUUID() }, principal)).status, 403);
    }
    assert.equal((await server.request('checkConnection')).value.status, 'unconfigured');
    assert.equal(fixture.requests.length, 0);
  });

  await t.test('password is encrypted in the stored grant and restored in a clean host', async () => {
    const first = await server.request('saveConnection', connection);
    assert.equal(first.ok, true, first.message);
    connectionId = first.value.id;
    assert.ok(!JSON.stringify(stored).includes(password));
    assert.ok(!JSON.stringify(stored).includes(fixture.baseURL));
    assert.ok(!JSON.stringify(first).includes(password));
    server = host(credentials, request => decision(request));
    assert.equal((await server.request('connection')).value.id, connectionId);
    const checked = await server.request('checkConnection');
    assert.equal(checked.value.status, 'ready');
    assert.equal(checked.value.connection.id, connectionId);
    assert.equal(Object.hasOwn(checked.value.connection, 'secret'), false);
    assert.equal((await server.request('job', { job, connectionId })).value.fullName, job);
  });

  await t.test('failed login and failed write keep the previous working connection', async () => {
    const previous = stored;
    assert.equal((await server.request('saveConnection', { ...connection, secret: 'incorrect' })).code, 'login-required');
    denyStoreWrite = true;
    const failed = await server.request('saveConnection', { ...connection, authMode: 'token', secret: token });
    denyStoreWrite = false;
    assert.equal(failed.code, 'save-failed');
    assert.equal(stored, previous);
    assert.equal((await server.request('connection')).value.authMode, 'password');
  });

  await t.test('checks surface rejected credentials separately from service errors', async t => {
    const previous = stored;
    const request = globalThis.fetch;
    let status = 401;
    t.mock.method(globalThis, 'fetch', async (url, options) => {
      if (new URL(url).pathname.endsWith('/whoAmI/api/json')) return Response.json({}, { status });
      return request(url, options);
    });
    assert.equal((await server.request('checkConnection')).value.status, 'needs-auth');
    status = 403;
    assert.equal((await server.request('checkConnection')).value.status, 'error');
    status = 503;
    assert.equal((await server.request('checkConnection')).value.status, 'error');
    assert.equal(stored, previous);
  });

  await t.test('the same panel confirmation submits once, with the parameters shown', async () => {
    const args = {
      job, connectionId, requestId: randomUUID(), parameters: { BRANCH: 'panel-confirmed', RETRY: false, TARGET: 'test' },
    };
    const initial = fixture.submitted.length;
    const [left, right] = await Promise.all([server.request('start', args), server.request('start', args)]);
    assert.equal(left.ok, true);
    assert.equal(left.value.queueId, right.value.queueId);
    assert.equal(fixture.submitted.length, initial + 1);
    assert.deepEqual(fixture.submitted.at(-1).parameters, { BRANCH: 'panel-confirmed', RETRY: 'false', TARGET: 'test' });
    assert.equal((await server.request('start', { ...args, requestId: randomUUID(), parameters: { BRANCH: 'only-one' } })).code, 'parameters-changed');
  });

  await t.test('a declined Work approval submits nothing and an acceptance submits the displayed parameters', async () => {
    const tool = server.tools.get('jenkins_start_build');
    const initial = fixture.submitted.length;
    const asked = Promise.withResolvers();
    const answer = Promise.withResolvers();
    decision = async request => { asked.resolve(request); return answer.promise; };
    const denied = tool.execute({ job, parameters: { BRANCH: 'declined' } }, exec());
    const request = await Promise.race([asked.promise, denied]);
    assert.match(request.reason, /declined/);
    assert.equal(fixture.submitted.length, initial);
    answer.resolve('rejected');
    await assert.rejects(denied, { code: 'approval-declined' });
    assert.equal(fixture.submitted.length, initial);
    decision = async request => {
      assert.match(request.reason, /"BRANCH":"accepted"/);
      assert.match(request.reason, /"TARGET":"test"/);
      assert.equal(fixture.submitted.length, initial);
      return 'allowed-once';
    };
    const receipt = await tool.execute({ job, parameters: { BRANCH: 'accepted' } }, exec());
    assert.equal(receipt.state, 'queued');
    assert.equal(receipt.queueId, fixture.submitted.at(-1).id);
    assert.equal(fixture.submitted.at(-1).parameters.BRANCH, 'accepted');
    const command = server.commands.get('jenkins');
    const queued = await command.handler({ rawInput: job + ' queue:' + receipt.queueId });
    assert.equal(queued.kind, 'success');
    const queuedCard = JSON.parse(queued.text);
    assert.equal(queuedCard.queueId, receipt.queueId);
    assert.equal(queuedCard.state, 'queued');
    assert.equal(fixture.submitted.length, initial + 1);
    fixture.finish(fixture.submitted.at(-1), 98);
    const result = await command.handler({ rawInput: job + ' #98' });
    assert.equal(result.kind, 'success');
    assert.equal(JSON.parse(result.text).build.number, 98);
    const resolved = await command.handler({ rawInput: job + ' queue:' + receipt.queueId });
    assert.equal(resolved.kind, 'success');
    assert.equal(JSON.parse(resolved.text).build.number, 98);
  });

  await t.test('Work confirms the chosen services and follows the same deployment to failure', async () => {
    const initial = fixture.submitted.length;
    const tool = server.tools.get('jenkins_start_build');
    decision = async request => {
      assert.match(request.reason, /"SERVICE":\["api","worker"\]/);
      assert.equal(fixture.submitted.length, initial);
      return 'allowed-once';
    };
    const receipt = await tool.execute({ job: deployment, parameters: { SERVICE: ['worker', 'api'] } }, exec());
    assert.equal(fixture.submitted.length, initial + 1);
    assert.deepEqual(receipt.services, ['api', 'worker']);
    const watch = server.tools.get('jenkins_watch_build');
    const target = { job: deployment, connectionId: receipt.connectionId, queueId: receipt.queueId, waitSeconds: 1 };
    const queued = await watch.execute(target, exec());
    assert.equal(queued.state, 'queued');
    assert.equal(queued.waitTimedOut, true);
    fixture.finish(fixture.submitted.at(-1), 44, { result: 'FAILURE' }).log = 'Fixture deployment failed during tests';
    const failed = await watch.execute({ ...target, waitSeconds: 5 }, exec());
    assert.equal(failed.state, 'failure');
    assert.equal(failed.build.number, 44);
    assert.equal(failed.waitTimedOut, false);
    assert.equal(failed.stages[0].name, 'Test');
    assert.match(failed.log, /Fixture deployment failed/);
    assert.equal(fixture.submitted.length, initial + 1);
  });

  await t.test('changing credentials invalidates an approval that was already pending', async () => {
    const initial = fixture.submitted.length;
    const asked = Promise.withResolvers();
    const answer = Promise.withResolvers();
    decision = async request => { asked.resolve(request); return answer.promise; };
    const stale = server.tools.get('jenkins_start_build').execute({ job }, exec());
    await Promise.race([asked.promise, stale]);
    const saved = await server.request('saveConnection', { ...connection, authMode: 'token', secret: token });
    assert.equal(saved.ok, true);
    answer.resolve('allowed-once');
    await assert.rejects(stale, { code: 'connection-changed' });
    assert.equal(fixture.submitted.length, initial);
  });
});
