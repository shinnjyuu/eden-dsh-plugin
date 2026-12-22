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
    skills: { register() {} },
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

test('all Jenkins tools register object parameter schemas with the expected required fields', () => {
  const { tools } = host({});
  const requiredByTool = {
    jenkins_jobs: [],
    jenkins_job_config: ['job'],
    jenkins_save_job_config: ['job', 'xml', 'originalSha256'],
    jenkins_recent_releases: [],
    jenkins_build_status: ['job'],
    jenkins_watch_build: ['job'],
    jenkins_queue: ['job'],
    jenkins_build_log: ['job', 'buildNumber'],
    jenkins_start_build: ['job'],
  };
  assert.deepEqual([...tools.keys()].sort(), Object.keys(requiredByTool).sort());
  for (const [name, { parameters }] of tools) {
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

test('the Windows host persists and restores connection, scopes the proxy, and requires Work approval', {
  skip: process.platform !== 'win32',
}, async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  let stored;
  const backups = new Map();
  let denyStoreWrite = false;
  const credentials = {
    readRecord: async key => key === 'jenkins-panel/default' ? stored : backups.get(key),
    async modifyRecord(_key, mutate) {
      if (denyStoreWrite) throw new Error('fixture store unavailable');
      if (_key !== 'jenkins-panel/default') { backups.set(_key, await mutate(backups.get(_key))); return; }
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

  await t.test('the owner proxy cannot submit a build', async () => {
    const initial = fixture.submitted.length;
    assert.equal((await server.request('start', { job, connectionId })).code, 'bad-request');
    assert.equal(fixture.submitted.length, initial);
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
    const status = server.tools.get('jenkins_build_status');
    assert.equal((await status.execute({ job, queueId: receipt.queueId }, exec())).state, 'queued');
    fixture.finish(fixture.submitted.at(-1), 98);
    assert.equal((await status.execute({ job, queueId: receipt.queueId }, exec())).build.number, 98);
    assert.equal(server.commands.size, 0);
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

    decision = async request => {
      assert.match(request.reason, /"SERVICE":\[\],"BASE":\["mysql","nacos"\]/);
      assert.equal(fixture.submitted.length, initial + 1);
      return 'allowed-once';
    };
    const baseReceipt = await tool.execute({ job: deployment, parameters: { BASE: ['nacos', 'mysql'] } }, exec());
    assert.equal(fixture.submitted.length, initial + 2);
    assert.deepEqual(baseReceipt.services, []);
    assert.deepEqual(fixture.submitted.at(-1).bases, ['mysql', 'nacos']);
    assert.equal(fixture.submitted.at(-1).parameters.SERVICE, undefined);
  });

  await t.test('XML edits require approval, validate XML, preserve an encrypted backup and verify the saved config', async () => {
    const get = server.tools.get('jenkins_job_config');
    const save = server.tools.get('jenkins_save_job_config');
    const original = await get.execute({ job }, exec());
    const args = { job, xml: original.xml.replace('原配置', '测试配置'), originalSha256: original.sha256 };
    decision = async () => 'rejected';
    await assert.rejects(save.execute(args, exec()), { code: 'approval-declined' });
    assert.equal(backups.size, 0);
    decision = async () => 'allowed-once';
    await assert.rejects(save.execute({ ...args, xml: '<flow-definition>' }, exec()), { code: 'bad-request' });
    assert.equal(backups.size, 0);
    const result = await save.execute(args, exec());
    assert.equal(result.verified, true);
    assert.equal((await get.execute({ job }, exec())).xml, args.xml);
    assert.equal((await get.execute({ job, backupId: result.backupId }, exec())).xml, original.xml);
    assert.ok(!JSON.stringify([...backups.values()]).includes('原配置'));
    await assert.rejects(save.execute(args, exec()), { code: 'config-changed' });
  });

  await t.test('release feed sorts numbered builds across nested jobs and the job directory keeps one row per job', async () => {
    const catalog = await server.request('inventory', { connectionId });
    assert.ok(catalog.ok, catalog.message);
    const { releases, jobs, folders } = catalog.value;
    assert.ok(folders.includes('Release Jobs'));
    assert.equal(jobs.filter(item => item.fullName === job).length, 1);
    assert.ok(releases.some(item => item.job === job && item.number === 98));
    assert.ok(releases.some(item => item.job === deployment && item.number === 44));
    assert.deepEqual(releases.map(item => item.timestamp), releases.map(item => item.timestamp).sort((a, b) => b - a));
  });

  await t.test('changing credentials invalidates an approval that was already pending', async () => {
    const browse = args => server.request('browse', { connectionId, ...args });
    const catalog = await browse({ mode: 'jobs' });
    assert.equal(catalog.ok, true, catalog.message);
    assert.ok(catalog.value.items.some(item => item.job.fullName === job));
    const beforeCached = fixture.requests.length;
    await browse({ mode: 'jobs', query: 'test' });
    assert.equal(fixture.requests.length, beforeCached);
    const initial = fixture.submitted.length;
    const asked = Promise.withResolvers();
    const answer = Promise.withResolvers();
    decision = async request => { asked.resolve(request); return answer.promise; };
    const stale = server.tools.get('jenkins_start_build').execute({ job }, exec());
    await Promise.race([asked.promise, stale]);
    const saved = await server.request('saveConnection', { ...connection, authMode: 'token', secret: token });
    assert.equal(saved.ok, true);
    assert.equal(saved.value.id, connectionId);
    const beforeRead = fixture.requests.length;
    assert.equal((await browse({ mode: 'jobs' })).ok, true);
    assert.equal(fixture.requests[beforeRead].path, '/api/json');
    answer.resolve('allowed-once');
    await assert.rejects(stale, { code: 'connection-changed' });
    assert.equal(fixture.submitted.length, initial);
  });
});
