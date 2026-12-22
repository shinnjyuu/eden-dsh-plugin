import { createServer } from 'node:http';

export const account = 'jenkins-test';
export const password = 'fixture-password-only';
export const token = 'fixture-api-token-only';
export const folder = 'Release Jobs';
export const job = folder + '/feature%2Ftest';
export const lint = 'lint';
export const unsupported = 'managed-release';
export const deployment = 'deploy-services-test';
const context = '/jenkins';
const branchPath = '/job/Release%20Jobs/job/feature%252Ftest/';
const paths = new Map([[job, branchPath], [lint, '/job/lint/'], [unsupported, '/job/managed-release/'], [deployment, '/job/deploy-services-test/']]);

function json(response, status, payload, headers = {}) {
  response.writeHead(status, { 'content-type': 'application/json', ...headers });
  response.end(JSON.stringify(payload));
}

function authorization(secret) {
  return 'Basic ' + Buffer.from(account + ':' + secret).toString('base64');
}

export async function createJenkinsFixture({ autoStart = false } = {}) {
  let xml = '<flow-definition><description>原配置</description></flow-definition>';
  const builds = [];
  const requests = [];
  const submitted = [];
  let uncertain = false;
  let configAllowed = true;
  let queueAllowed = true;
  let useFullLog = false;
  let baseURL;
  let sawCrumb = 0;
  const crumbs = new Set();
  const branchDefinition = {
    name: 'BRANCH', type: 'StringParameterDefinition', defaultParameterValue: { value: 'main' },
  };
  const retryDefinition = {
    name: 'RETRY', type: 'BooleanParameterDefinition', defaultParameterValue: { value: false },
  };
  const envDefinition = {
    name: 'TARGET', type: 'ChoiceParameterDefinition', choices: ['test', 'staging'], defaultParameterValue: { value: 'test' },
  };
  const serviceDefinition = {
    name: 'SERVICE', _class: 'com.cwctravel.hudson.plugins.extended_choice_parameter.ExtendedChoiceParameterDefinition',
    type: 'PT_CHECKBOX', description: '服务列表', defaultParameterValue: {},
  };
  const baseDefinition = {
    name: 'BASE', _class: 'com.cwctravel.hudson.plugins.extended_choice_parameter.ExtendedChoiceParameterDefinition',
    type: 'PT_CHECKBOX', description: '基础组件', defaultParameterValue: {},
  };
  const servicesOf = attempt => attempt.services.length ? [{ parameters: [
    { name: 'SERVICE', value: attempt.services.join(',') },
    { name: 'PASSWORD', value: 'fixture-private-build-value' },
  ] }] : [];
  const item = fullName => ({
    name: fullName.split('/').at(-1),
    fullName,
    displayName: fullName === job ? 'feature/test' : fullName,
    url: baseURL + paths.get(fullName),
    buildable: true,
    _class: 'org.jenkinsci.plugins.workflow.job.WorkflowJob',
    builds: history(fullName),
    inQueue: submitted.some(attempt => attempt.job === fullName && queued(attempt)),
  });
  const folderItem = () => ({
    fullName: folder, name: folder, url: baseURL + '/job/Release%20Jobs/',
    buildable: true, _class: 'com.cloudbees.hudson.plugins.folder.Folder',
  });
  const history = fullName => builds.filter(build => build.job === fullName).sort((left, right) => right.number - left.number);
  const task = fullName => ({ url: baseURL + paths.get(fullName) });
  const queued = attempt => !attempt.cancelled && attempt.number === undefined;

  function finish(attempt, number, { result = 'SUCCESS', building = false } = {}) {
    attempt.number = number;
    const build = {
      job: attempt.job, number, queueId: attempt.id, result, building,
      timestamp: Date.now(), duration: 2400, actions: servicesOf(attempt),
    };
    builds.push(build);
    return build;
  }

  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname.slice(context.length);
    requests.push({ method: req.method, path, query: url.search });
    const usingPassword = req.headers.authorization === authorization(password);
    const usingToken = req.headers.authorization === authorization(token);
    if (!(usingPassword || usingToken)) return json(res, 401, { error: 'invalid fixture login' });
    if (path === '/whoAmI/api/json') return json(res, 200, { authenticated: true, name: account });
    if (path === '/api/json') return json(res, 200, {
      views: [{ name: 'Team Builds' }], jobs: [folderItem(), item(lint), item(unsupported), item(deployment)],
    });
    if (path === '/view/Team%20Builds/api/json') return json(res, 200, { jobs: [item(job)] });
    if (path === '/job/Release%20Jobs/api/json') return json(res, 200, { ...folderItem(), jobs: [item(job)] });
    if (path === '/queue/api/json') {
      if (!queueAllowed) return json(res, 403, {});
      return json(res, 200, {
        items: submitted.filter(queued).map(attempt => ({
          id: attempt.id, why: 'Waiting for executor', task: task(attempt.job), actions: servicesOf(attempt),
        })),
      });
    }
    if (path.startsWith('/queue/item/')) {
      const attempt = submitted.find(entry => path === '/queue/item/' + entry.id + '/api/json' && !entry.purged);
      if (!attempt) return json(res, 404, {});
      if (autoStart && queued(attempt) && Date.now() - attempt.submittedAt > 3500) finish(attempt, 100 + attempt.id);
      return json(res, 200, {
        id: attempt.id, why: 'Waiting for executor', task: task(attempt.job), cancelled: attempt.cancelled === true,
        executable: attempt.number === undefined ? null : { number: attempt.number, url: baseURL + paths.get(attempt.job) + attempt.number + '/' },
        actions: servicesOf(attempt),
      });
    }
    if (path === '/crumbIssuer/api/json') {
      sawCrumb += 1;
      const crumb = 'crumb-' + sawCrumb;
      crumbs.add(crumb);
      return json(res, 200, { crumbRequestField: 'Jenkins-Crumb', crumb }, { 'set-cookie': 'JSESSIONID=' + crumb + '; Path=/jenkins; HttpOnly' });
    }
    for (const [fullName, prefix] of paths) {
      if (!path.startsWith(prefix)) continue;
      const rest = path.slice(prefix.length);
      if (rest === 'api/json') {
        const definitions = fullName === job ? [branchDefinition, retryDefinition, envDefinition] : fullName === unsupported
          ? [{ name: 'CREDENTIAL', type: 'PasswordParameterDefinition', defaultParameterValue: { value: 'fixture-private-default' } }]
          : fullName === deployment ? [serviceDefinition, baseDefinition] : [];
        return json(res, 200, {
          ...item(fullName), property: [{ parameterDefinitions: definitions }], builds: history(fullName),
        });
      }
      if (fullName === job && rest === 'config.xml') {
        if (req.method === 'POST') {
          const crumb = req.headers['jenkins-crumb'];
          if (usingPassword && (!crumbs.delete(crumb) || req.headers.cookie !== 'JSESSIONID=' + crumb)) return json(res, 403, {});
          if (req.headers['content-type'] !== 'application/xml; charset=UTF-8') return json(res, 415, {});
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          xml = Buffer.concat(chunks).toString('utf8');
        }
        res.writeHead(200, { 'content-type': 'application/xml' });
        return res.end(xml);
      }
      if (fullName === deployment && rest === 'config.xml') {
        if (!configAllowed) return json(res, 403, {});
        res.writeHead(200, { 'content-type': 'application/xml; charset=utf-8' });
        return res.end(
          '<?xml version="1.1" encoding="UTF-8"?>'
          + '<flow-definition><properties><hudson.model.ParametersDefinitionProperty><parameterDefinitions>'
          + '<com.cwctravel.hudson.plugins.extended__choice__parameter.ExtendedChoiceParameterDefinition>'
          + '<name>SERVICE</name><type>PT_CHECKBOX</type><value>api,worker,服务三</value>'
          + '<quoteValue>false</quoteValue><multiSelectDelimiter>,</multiSelectDelimiter>'
          + '</com.cwctravel.hudson.plugins.extended__choice__parameter.ExtendedChoiceParameterDefinition>'
          + '<com.cwctravel.hudson.plugins.extended__choice__parameter.ExtendedChoiceParameterDefinition>'
          + '<name>BASE</name><type>PT_CHECKBOX</type><value>mysql,redis,nacos</value>'
          + '<quoteValue>false</quoteValue><multiSelectDelimiter>,</multiSelectDelimiter>'
          + '</com.cwctravel.hudson.plugins.extended__choice__parameter.ExtendedChoiceParameterDefinition>'
          + '</parameterDefinitions></hudson.model.ParametersDefinitionProperty></properties></flow-definition>',
        );
      }
      if (rest === 'build' || rest === 'buildWithParameters') {
        if (req.method !== 'POST') return json(res, 405, {});
        const crumb = req.headers['jenkins-crumb'];
        if (usingPassword && (!crumbs.has(crumb) || req.headers.cookie !== 'JSESSIONID=' + crumb)) return json(res, 403, {});
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const fields = new URLSearchParams(Buffer.concat(chunks).toString());
        const parameters = Object.fromEntries(fields);
        const attempt = {
          job: fullName, id: submitted.length + 1, parameters, crumb,
          services: fields.getAll('SERVICE'), bases: fields.getAll('BASE'),
          method: rest, submittedAt: Date.now(), mode: usingPassword ? 'password' : 'token',
        };
        submitted.push(attempt);
        if (uncertain) return json(res, 502, {});
        res.writeHead(201, { location: context + '/queue/item/' + attempt.id + '/' });
        return res.end();
      }
      const buildMatch = /^(\d+)\/(.+)$/.exec(rest);
      if (!buildMatch) break;
      const build = history(fullName).find(entry => entry.number === Number(buildMatch[1]));
      if (!build) return json(res, 404, {});
      if (buildMatch[2] === 'api/json') return json(res, 200, build);
      if (buildMatch[2] === 'wfapi/describe') return json(res, 200, { stages: [{ name: 'Test', status: 'SUCCESS', durationMillis: 1600 }] });
      if (buildMatch[2] === 'logText/progressiveText' && useFullLog) return json(res, 404, {});
      const log = (build.log ?? 'Build output\nAll tests completed\n');
      const bytes = Buffer.from(log);
      const start = buildMatch[2] === 'consoleText' ? 0 : Number(url.searchParams.get('start')) || 0;
      res.writeHead(200, {
        'content-type': 'text/plain; charset=utf-8',
        'x-text-size': String(bytes.length),
        ...(build.building ? { 'x-more-data': 'true' } : {}),
      });
      return res.end(bytes.subarray(start));
    }
    return json(res, 404, {});
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  baseURL = 'http://127.0.0.1:' + server.address().port + context;
  return {
    baseURL, requests, submitted, finish,
    denyConfig: () => { configAllowed = false; },
    denyQueue: () => { queueAllowed = false; },
    crumbCount: () => sawCrumb,
    useFullLog: () => { useFullLog = true; },
    makeUncertain: () => { uncertain = true; },
    close: () => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }),
  };
}
