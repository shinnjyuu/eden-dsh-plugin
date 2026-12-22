import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JenkinsClient, normalizeConnection, validateParameters } from '../jenkins.js';
import { account, createJenkinsFixture, deployment, folder, job, lint, password, token, unsupported } from './jenkins-fixture.mjs';

function client(fixture, mode = 'token') {
  return new JenkinsClient(normalizeConnection({
    baseURL: fixture.baseURL, username: account, authMode: mode, secret: mode === 'token' ? token : password,
  }));
}

test('keeps the Jenkins context path and rejects addresses containing user info', () => {
  const reference = { baseURL: 'http://controller.example.test/jenkins/', username: account, authMode: 'token', secret: token };
  assert.equal(normalizeConnection(reference).baseURL, reference.baseURL);
  assert.throws(() => normalizeConnection({ ...reference, baseURL: 'http://user@controller.example.test/jenkins' }), { code: 'bad-request' });
});

test('finds a branch job through its view and folder and keeps Jenkins parameter defaults', async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  const api = client(fixture);
  await api.verifyConnection();
  assert.deepEqual((await api.list()).views, ['Team Builds']);
  assert.equal((await api.list({ folder })).jobs[0].fullName, job);
  assert.equal((await api.list({ view: 'Team Builds', query: 'feature/test' })).jobs[0].fullName, job);
  const detail = await api.job(job);
  assert.match(detail.url, /feature%252Ftest\/$/);
  assert.deepEqual(validateParameters(detail, { BRANCH: 'develop' }), { BRANCH: 'develop', RETRY: false, TARGET: 'test' });
  assert.throws(() => validateParameters(detail, { TARGET: 'production' }), { code: 'bad-request' });
  assert.throws(() => validateParameters(detail, { UNKNOWN: 'test' }), { code: 'bad-request' });
  assert.equal((await api.status(detail)).state, 'no-build');
  const managed = await api.job(unsupported);
  assert.deepEqual(managed.unsupported, ['CREDENTIAL']);
  assert.ok(!JSON.stringify(managed).includes('fixture-private-default'));
  assert.throws(() => validateParameters(managed), { code: 'unsupported-parameters' });
});

test('panel pages a compact nested build feed and a lightweight job directory with scope-specific caching', async t => {
  let now = 10_000;
  t.mock.method(Date, 'now', () => now);
  const jobs = Array.from({ length: 25 }, (_, i) => {
    const name = 'service-' + String(i + 1).padStart(2, '0');
    const builds = Array.from({ length: 5 }, (_, j) => ({
      number: 5 - j, timestamp: i * 100 + 5 - j, result: i % 2 ? 'FAILURE' : 'SUCCESS',
      actions: [{ parameters: [{ name: 'BRANCH', value: 'main' }, { name: 'CREDENTIAL', value: 'fixture-only' }] }],
    }));
    return { name, fullName: 'Deploy/' + name, builds, lastBuild: builds[0], definition: { scriptPath: 'pipeline.groovy' } };
  });
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    const scope = url.pathname;
    assert.ok(['/jenkins/api/json', '/jenkins/view/Deploy%20View/api/json', '/jenkins/job/Deploy/api/json'].includes(scope));
    assert.equal(options.method, 'GET');
    const tree = url.searchParams.get('tree');
    assert.ok(tree.startsWith('jobs['));
    assert.doesNotMatch(tree, /property|parameterDefinitions|config\.xml/);
    if (tree.includes('builds[')) assert.match(tree, /builds\[number,result,building,timestamp,duration,displayName,actions\[causes\[userName,shortDescription\],parameters\[_class,name,value\]\],changeSets\[items\[commitId,msg\]\{0,3\}\]\]\{0,3\}/);
    else assert.match(tree, /lastBuild\[number,result,building,timestamp\]/);
    requests.push({ scope, tree });
    const treeJobs = scope.includes('/job/') ? jobs : [{ name: 'Deploy', _class: 'com.cloudbees.hudson.plugins.folder.Folder', jobs }];
    return Response.json({ views: [{ name: 'Deploy View' }], jobs: treeJobs });
  });
  const api = client({ baseURL: 'https://controller.example.test/jenkins/' });
  const [first, second, failures] = await Promise.all([
    api.browsePanel(), api.browsePanel({ page: 2 }), api.browsePanel({ status: 'failure', query: 'main' }),
  ]);
  assert.deepEqual([first.page, first.pageSize, first.total, first.totalPages], [1, 20, 75, 4]);
  assert.deepEqual(first.counts, { all: 75, running: 0, failure: 36, success: 39 });
  assert.deepEqual(first.items.slice(0, 3).map(item => item.id), ['Deploy/service-25#5', 'Deploy/service-25#4', 'Deploy/service-25#3']);
  assert.equal(second.items.length, 20);
  assert.ok(first.items.at(-1).build.timestamp > second.items[0].build.timestamp);
  assert.equal(failures.total, 36);
  assert.ok(!JSON.stringify(first).includes('fixture-only'));
  assert.deepEqual(first.folders, ['Deploy']);
  assert.equal(requests.length, 1);

  const directory = await api.browsePanel({ mode: 'jobs', page: 2 });
  assert.deepEqual([directory.page, directory.items.length, directory.total, directory.totalPages], [2, 5, 25, 2]);
  assert.equal((await api.browsePanel({ mode: 'jobs', query: 'pipeline.groovy' })).total, 25);
  assert.equal((await api.browsePanel({ mode: 'jobs', page: 99, status: 'success' })).page, 1);
  assert.equal(requests.length, 2);
  await api.browsePanel({ view: 'Deploy View' });
  await api.browsePanel({ folder: 'Deploy' });
  assert.deepEqual(requests.slice(2).map(request => request.scope), ['/jenkins/view/Deploy%20View/api/json', '/jenkins/job/Deploy/api/json']);
  await api.browsePanel({ refresh: true });
  await api.browsePanel({ page: 2 });
  assert.equal(requests.length, 5);
  now += 25_001;
  await api.browsePanel();
  assert.equal(requests.length, 6);
});

test('uses the crumb session in password mode and the correct request for a token build', async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  const fromPassword = client(fixture, 'password');
  const fromToken = client(fixture);
  await Promise.all([fromPassword.verifyConnection(), fromToken.verifyConnection()]);
  const first = await fromPassword.start(await fromPassword.job(job), { BRANCH: 'feature/test', RETRY: true }, () => {});
  const second = await fromToken.start(await fromToken.job(lint), {}, () => {});
  assert.equal(fixture.crumbCount(), 1);
  assert.deepEqual(fixture.submitted[0].parameters, { BRANCH: 'feature/test', RETRY: 'true', TARGET: 'test' });
  assert.equal(fixture.submitted[0].mode, 'password');
  assert.equal(fixture.submitted[0].method, 'buildWithParameters');
  assert.equal(fixture.submitted[1].method, 'build');
  assert.equal(fixture.submitted[1].crumb, undefined);
  assert.deepEqual([first, second], [{ state: 'queued', queueId: 1 }, { state: 'queued', queueId: 2 }]);
});

test('reads static checkboxes and submits each selected service separately', { skip: process.platform !== 'win32' }, async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  const api = client(fixture);
  const detail = await api.job(deployment);
  assert.deepEqual(detail.unsupported, []);
  assert.deepEqual(detail.parameters.map(parameter => [parameter.name, parameter.type, parameter.choices]), [
    ['SERVICE', 'checkboxes', ['api', 'worker', '服务三']],
    ['BASE', 'checkboxes', ['mysql', 'redis', 'nacos']],
  ]);
  assert.throws(() => validateParameters(detail, { SERVICE: ['api', 'other'] }), { code: 'bad-request' });
  assert.throws(() => validateParameters(detail, { SERVICE: ['api', 'api'] }), { code: 'bad-request' });
  const receipt = await api.start(detail, { SERVICE: ['服务三', 'api'] }, () => {});
  assert.deepEqual(fixture.submitted[0].services, ['api', '服务三']);
  assert.equal(fixture.submitted[0].parameters.BASE, undefined);
  const queued = await api.overview({});
  assert.deepEqual(queued.jobs.find(item => item.fullName === deployment).queue[0].services, ['api', '服务三']);
  fixture.finish(fixture.submitted[0], 10, { building: true });
  const active = await api.overview({});
  const running = active.jobs.find(item => item.fullName === deployment).builds[0];
  assert.equal(running.status, 'running');
  assert.deepEqual(running.services, ['api', '服务三']);
  assert.ok(!JSON.stringify(active).includes('fixture-private-build-value'));
  assert.equal((await api.status(await api.job(deployment), { queueId: receipt.queueId })).build.number, 10);
  fixture.denyQueue();
  assert.equal((await api.overview({})).queueAvailable, false);
  fixture.denyConfig();
  assert.deepEqual((await api.job(deployment)).unsupported, ['SERVICE', 'BASE']);
});

test('requires a checkbox selection across the job instead of in every group', { skip: process.platform !== 'win32' }, async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  const api = client(fixture);
  const detail = await api.job(deployment);
  assert.throws(() => validateParameters(detail, {}), { code: 'bad-request', message: '请为 SERVICE、BASE 至少选择一项' });
  assert.throws(() => validateParameters(detail, { SERVICE: [], BASE: [] }), { code: 'bad-request', message: '请为 SERVICE、BASE 至少选择一项' });
  assert.throws(() => validateParameters(detail, { SERVICE: 'api' }), { code: 'bad-request' });
  assert.throws(() => validateParameters(detail, { BASE: ['mysql', 'other'] }), { code: 'bad-request' });
  assert.throws(() => validateParameters(detail, { SERVICE: ['api'], BASE: ['mysql', 'mysql'] }), { code: 'bad-request' });
  assert.deepEqual(validateParameters(detail, { SERVICE: ['api'] }), { SERVICE: ['api'], BASE: [] });
  assert.deepEqual(validateParameters(detail, { BASE: ['nacos', 'mysql'] }), { SERVICE: [], BASE: ['mysql', 'nacos'] });

  const serviceOnly = await api.start(detail, { SERVICE: ['api'] }, () => {});
  assert.equal(serviceOnly.state, 'queued');
  assert.deepEqual(fixture.submitted[0].services, ['api']);
  assert.equal(fixture.submitted[0].parameters.BASE, undefined);
  const baseOnly = await api.start(detail, { BASE: ['redis'] }, () => {});
  assert.equal(baseOnly.state, 'queued');
  assert.deepEqual(fixture.submitted[1].services, []);
  assert.deepEqual(fixture.submitted[1].bases, ['redis']);
  assert.equal(fixture.submitted[1].parameters.SERVICE, undefined);
});

test('keeps two builds of the same job tied to their queue IDs after Jenkins expires their queue entries', async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  const api = client(fixture);
  const detail = await api.job(job);
  const first = await api.start(detail, { BRANCH: 'first' }, () => {});
  const second = await api.start(detail, { BRANCH: 'second' }, () => {});
  assert.equal((await api.status(detail, { queueId: first.queueId })).state, 'queued');
  fixture.finish(fixture.submitted[1], 7, { result: 'FAILURE' });
  fixture.finish(fixture.submitted[0], 8);
  fixture.submitted[0].purged = true;
  const latest = await api.job(job);
  assert.equal((await api.status(latest, { queueId: first.queueId })).build.number, 8);
  assert.equal((await api.status(latest, { queueId: second.queueId })).build.number, 7);
  await assert.rejects(() => api.status({ fullName: lint }, { queueId: second.queueId }), { code: 'mismatched-queue' });
});

test('returns a bounded log tail, honors Jenkins offsets and handles older full-text log endpoints', async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  const api = client(fixture);
  const detail = await api.job(job);
  await api.start(detail, {}, () => {});
  const build = fixture.finish(fixture.submitted[0], 14);
  build.log = 'hello\n';
  const first = await api.log(job, 14);
  build.log += 'Password=' + password + '\nAuthorization: Bearer fixture-opaque-secret\nfinished\n';
  const append = await api.log(job, 14, first.cursor);
  assert.ok(!append.text.includes('hello'));
  assert.ok(!append.text.includes(password));
  assert.ok(!append.text.includes('fixture-opaque-secret'));
  assert.match(append.text, /finished/);
  assert.ok((await api.log(job, 14, 0, 10)).truncated);
  fixture.useFullLog();
  assert.ok((await api.log(job, 14, first.cursor)).reset);
  assert.equal((await api.stages(job, 14))[0].name, 'Test');
});

test('an ambiguous Jenkins response leaves the submission for reconciliation without retrying', async t => {
  const fixture = await createJenkinsFixture();
  t.after(fixture.close);
  const api = client(fixture);
  fixture.makeUncertain();
  assert.deepEqual(await api.start(await api.job(job), {}, () => {}), { state: 'uncertain' });
  assert.equal(fixture.submitted.length, 1);
  assert.equal((await api.queue(job))[0].id, fixture.submitted[0].id);
  assert.throws(() => api.resolve('https://another-controller.example.test/jenkins/queue/item/1/'), { code: 'invalid-jenkins-url' });
});
