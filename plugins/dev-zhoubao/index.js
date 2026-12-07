import { readFile } from 'node:fs/promises';
import { createConnections } from './connection.js';
import { GitLabError, collectPages, createEndpoints } from './gitlab.js';
import {
  allocatePercentages, knownProjects, logicalName, renderReport, resolveRange, todayInZone,
} from './weekly.js';

const name = 'dev-zhoubao';
const inject = ['webServer', 'credentials', 'skills', 'tools'];
const routePath = '/dev-zhoubao/api';
const maxRequestBytes = 64 * 1024;
/** Per-process tool budget, so an agent loop cannot hammer the GitLab instance. */
const toolBudget = { windowMs: 60 * 60 * 1000, max: 240 };
const limits = {
  projectPages: 8,
  pageSize: 100,
  commitPages: 4,
  commitQueries: 120,
  messageChars: 400,
  diffFiles: 60,
  diffChars: 60 * 1024,
  fileLines: 400,
  fileBytes: 2 * 1024 * 1024,
};

const mapping = JSON.parse(await readFile(new URL('./projects.json', import.meta.url), 'utf8'));

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(body));
}

async function readRequest(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.byteLength;
    if (size > maxRequestBytes) {
      req.resume();
      throw new GitLabError('bad-request', '开发周报请求体过大');
    }
    chunks.push(chunk);
  }
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new GitLabError('bad-request', '开发周报请求需要 JSON 数据');
  }
  if (!body || typeof body.action !== 'string'
    || (body.args !== undefined && (!body.args || typeof body.args !== 'object' || Array.isArray(body.args)))) {
    throw new GitLabError('bad-request', '开发周报请求格式无效');
  }
  return body;
}

function explain(error) {
  if (error instanceof GitLabError) return error;
  if (error instanceof RangeError) return new GitLabError('bad-request', error.message);
  if (error?.name === 'TimeoutError') return new GitLabError('timeout', 'GitLab 响应超时，请稍后再试');
  if (error?.name === 'AbortError') return new GitLabError('cancelled', 'GitLab 请求已取消');
  return new GitLabError('unavailable', '无法读取 GitLab，请检查地址和网络后重试');
}

function positiveInteger(value, label) {
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) throw new GitLabError('bad-request', `${label} 必须是正整数`);
  return parsed;
}

function trimMessage(value, max = limits.messageChars) {
  return String(value ?? '').replace(/\s+/gu, ' ').trim().slice(0, max);
}

function rangeFrom(args) {
  const since = typeof args.since === 'string' ? args.since.trim() : '';
  const until = typeof args.until === 'string' ? args.until.trim() : '';
  if (since) return resolveRange(`${since}~${until || todayInZone()}`);
  if (typeof args.range === 'string' && args.range.trim()) return resolveRange(args.range);
  return resolveRange('本周');
}

export function apply(ctx) {
  const connections = createConnections(ctx.credentials);
  const endpoints = createEndpoints((path, options) => connections.api(path, options));
  const callTimes = [];

  function budgetExceeded() {
    const now = Date.now();
    while (callTimes.length > 0 && now - callTimes[0] > toolBudget.windowMs) callTimes.shift();
    if (callTimes.length >= toolBudget.max) return true;
    callTimes.push(now);
    return false;
  }

  async function checkConnection(signal) {
    const info = await connections.status();
    if (!info.configured) return { status: 'unconfigured', message: info.recoveryMessage };
    try {
      const me = await connections.api('/api/v4/user', { signal });
      if (!me || typeof me.username !== 'string') throw new GitLabError('upstream', 'GitLab 没有返回账号信息');
      return { status: 'ready', connection: info };
    } catch (error) {
      const problem = explain(error);
      return {
        status: problem.code === 'login-required' ? 'needs-auth' : 'error',
        connection: info,
        message: problem.message,
      };
    }
  }

  async function collect(args, signal) {
    const connection = await connections.get();
    const range = rangeFrom(args);
    const email = String(args.author ?? '').trim() || connection.commitEmail || '';
    if (!email || !email.includes('@')) {
      throw new GitLabError('commit-email-missing', '无法确定你的提交邮箱：请在面板的连接设置里填写提交邮箱');
    }
    const sinceIso = `${range.since}T00:00:00.000+08:00`;
    const untilIso = `${range.until}T23:59:59.999+08:00`;
    const sinceEpoch = Date.parse(sinceIso);

    const projectRows = [];
    let projectLimit = false;
    for (let page = 1; page <= limits.projectPages; page += 1) {
      const batch = await endpoints.projects({
        membership: true, simple: true, per_page: limits.pageSize, page,
        order_by: 'last_activity_at', sort: 'desc',
      }, { signal });
      if (!Array.isArray(batch)) throw new GitLabError('upstream', 'GitLab 项目列表没有返回数组');
      projectRows.push(...batch);
      if (batch.length < limits.pageSize) break;
      const oldest = batch.reduce((min, row) => {
        const value = Date.parse(row.last_activity_at ?? '');
        return Number.isFinite(value) && (min === null || value < min) ? value : min;
      }, null);
      if (oldest !== null && oldest < sinceEpoch) break;
      if (page === limits.projectPages) projectLimit = true;
    }

    const candidates = [...new Map(projectRows.map(p => [p.id, p])).values()]
      .filter(row => {
        const value = Date.parse(row.last_activity_at ?? '');
        return !Number.isFinite(value) || value >= sinceEpoch;
      });
    const active = candidates.slice(0, limits.commitQueries);

    const grouped = new Map();
    const failed = candidates.slice(limits.commitQueries).map(project => ({
      repository: project.path_with_namespace, code: 'query-limit', message: '达到仓库读取上限',
    }));
    if (projectLimit) failed.push({ repository: '项目列表后续页', code: 'page-limit', message: '达到项目分页上限' });
    const failedGroups = new Set(failed.map(item => logicalName(item.repository, mapping).name));
    const unmatched = new Set();
    let activeRepositories = 0;

    for (const project of active) {
      signal?.throwIfAborted();
      const repo = String(project.path_with_namespace ?? '');
      const logical = logicalName(repo, mapping);
      let rows;
      try {
        rows = await collectPages(
          page => endpoints.commits(project.id, {
            since: sinceIso, until: untilIso, all: true, author: email, per_page: limits.pageSize, page,
          }, { signal }),
          { pageSize: limits.pageSize, maxPages: limits.commitPages },
        );
      } catch (error) {
        signal?.throwIfAborted();
        const problem = explain(error);
        failed.push({ repository: repo, code: problem.code, message: problem.message });
        failedGroups.add(logical.name);
        continue;
      }
      const seen = new Set();
      const commits = [];
      for (const row of rows) {
        if (String(row.author_email ?? '').trim().toLowerCase() !== email.toLowerCase()) continue;
        const sha = String(row.id ?? '');
        if (!sha || seen.has(sha)) continue;
        seen.add(sha);
        commits.push({
          sha,
          shortId: sha.slice(0, 8),
          title: trimMessage(row.title, 200),
          message: trimMessage(row.message),
          authoredDate: row.authored_date ?? row.committed_date ?? null,
          webUrl: typeof row.web_url === 'string' ? row.web_url : null,
        });
      }
      if (commits.length === 0) continue;
      activeRepositories += 1;
      if (!logical.mapped) unmatched.add(repo);
      const group = grouped.get(logical.name)
        ?? { name: logical.name, mapped: logical.mapped, commits: 0, repositories: [] };
      group.commits += commits.length;
      group.repositories.push({ id: project.id, path: repo, commits });
      grouped.set(logical.name, group);
    }

    const percentages = allocatePercentages(
      Object.fromEntries([...grouped.values()].map(group => [group.name, group.commits])),
    );
    const projects = [...grouped.values()]
      .map(group => ({ ...group, percentage: percentages[group.name] ?? 0 }))
      .sort((left, right) => right.percentage - left.percentage || right.commits - left.commits);

    return {
      range,
      me: { account: connection.account, username: connection.username ?? null, email },
      complete: failed.length === 0,
      repositoriesChecked: active.length,
      repositoriesActive: activeRepositories,
      totalCommits: projects.reduce((sum, project) => sum + project.commits, 0),
      projects,
      failedRepositories: failed,
      unmatchedRepositories: [...unmatched],
      inactiveProjects: projectLimit ? [] : knownProjects(mapping).filter(item => !grouped.has(item) && !failedGroups.has(item)),
    };
  }

  async function diffOf(args, signal) {
    const projectId = positiveInteger(args.projectId, 'projectId');
    const sha = String(args.sha ?? '').trim();
    if (!/^[0-9a-f]{6,40}$/iu.test(sha)) throw new GitLabError('bad-request', 'sha 必须是提交哈希');
    const pathsOnly = args.pathsOnly === true;
    const wanted = typeof args.file === 'string' ? args.file : '';
    const rows = await collectPages(
      page => endpoints.diff(projectId, sha, { per_page: limits.pageSize, page }, { signal }),
      { pageSize: limits.pageSize, maxPages: 3 },
    );
    const selected = wanted ? rows.filter(row => row.old_path === wanted || row.new_path === wanted) : rows;
    if (wanted && selected.length === 0) throw new GitLabError('not-found', '该提交里没有这个文件');
    let budget = limits.diffChars;
    const files = selected.slice(0, limits.diffFiles).map(row => {
      const text = typeof row.diff === 'string' ? row.diff : '';
      const tooLarge = row.too_large === true || row.collapsed === true;
      const entry = {
        oldPath: row.old_path ?? null,
        newPath: row.new_path ?? null,
        newFile: row.new_file === true,
        deletedFile: row.deleted_file === true,
        renamedFile: row.renamed_file === true,
        tooLarge,
        diffLines: text === '' ? 0 : text.split('\n').length,
      };
      if (pathsOnly || tooLarge || budget <= 0) return entry;
      const slice = text.slice(0, budget);
      budget -= slice.length;
      return { ...entry, diff: slice, diffTruncated: slice.length < text.length };
    });
    return {
      projectId,
      sha,
      pathsOnly,
      files,
      serverLimited: rows.some(row => row.too_large === true || row.collapsed === true),
      truncatedFiles: selected.length > files.length,
    };
  }

  async function fileOf(args, signal) {
    const projectId = positiveInteger(args.projectId, 'projectId');
    const ref = String(args.ref ?? '').trim();
    const path = String(args.path ?? '').trim();
    if (!ref) throw new GitLabError('bad-request', 'ref 不能为空');
    if (!path) throw new GitLabError('bad-request', 'path 不能为空');
    const startLine = args.startLine === undefined ? 1 : positiveInteger(args.startLine, 'startLine');
    const endLine = args.endLine === undefined ? startLine + limits.fileLines - 1 : positiveInteger(args.endLine, 'endLine');
    if (endLine < startLine) throw new GitLabError('bad-request', 'endLine 不能小于 startLine');
    if (endLine - startLine + 1 > limits.fileLines) throw new GitLabError('bad-request', `一次最多读 ${limits.fileLines} 行`);
    const text = await endpoints.rawFile(projectId, path, { ref }, { signal });
    if (typeof text !== 'string') throw new GitLabError('upstream', 'GitLab 没有返回文件内容');
    if (text.length > limits.fileBytes) throw new GitLabError('too-large', '该文件过大，请在 GitLab 里查看');
    const lines = text.split(/\r?\n/u);
    const last = Math.min(endLine, lines.length);
    const content = lines
      .slice(startLine - 1, last)
      .map((line, index) => `${startLine + index}: ${line}`)
      .join('\n');
    return {
      projectId, ref, path, totalLines: lines.length,
      startLine, endLine: last, content,
      truncated: last < endLine,
    };
  }

  async function panelAction(action, args, signal) {
    switch (action) {
      case 'connection': return connections.status();
      case 'checkConnection': return checkConnection(signal);
      case 'saveConnection': return connections.save(args, signal);
      case 'logout': return connections.clear();
      case 'collect': return collect(args, signal);
      case 'diff': return diffOf(args, signal);
      case 'file': return fileOf(args, signal);
      default: throw new GitLabError('bad-request', '不支持此操作');
    }
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: routePath,
    auth: 'required',
    async handler(req, res, peer) {
      if (peer?.principal?.kind !== 'owner') {
        return sendJson(res, 403, { ok: false, code: 'forbidden', message: '当前用户无权访问此 GitLab 连接' });
      }
      if (req.method !== 'POST') {
        res.setHeader('allow', 'POST');
        return sendJson(res, 405, { ok: false, code: 'bad-request', message: '请使用 POST' });
      }
      if (String(req.headers['content-type']).split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
        return sendJson(res, 415, { ok: false, code: 'bad-request', message: '开发周报请求需要 JSON 数据' });
      }
      const controller = new AbortController();
      res.once('close', () => { if (!res.writableFinished) controller.abort(); });
      try {
        const { action, args = {} } = await readRequest(req);
        const value = await panelAction(action, args, controller.signal);
        if (!res.destroyed) sendJson(res, 200, { ok: true, value });
      } catch (error) {
        if (res.destroyed) return;
        const problem = explain(error);
        sendJson(res, problem.code === 'bad-request' ? 400 : 200, { ok: false, code: problem.code, message: problem.message });
      }
    },
  }), 'dev-zhoubao: owner proxy');

  ctx.effect(() => ctx.skills.register({
    name: 'gitlab-weekly-report', source: 'runtime', description: '从本人 GitLab 提交及代码差异生成指定周期的中文周报。',
    content: [
      '按用户给定的东八区日期调用 gitlab_collect，核对 complete、failedRepositories 和实际项目。没有提交时如实说明。',
      '选择覆盖主要主题的代表性提交，使用 gitlab_commit_diff 阅读实际差异。遇到截断时用 gitlab_file_slice 补读同一提交的相关行。',
      '合并同主题改动，仅依据证据描述工作。调用 weekly_render，以「项目名 · N 个提交 · P%」及 ①②③ 条目输出正文。',
      '占比按提交数分配，步长 5%，非空周期合计 100%。仅在用户指定时调整。读取不全时填写 partial_warning。',
    ].join('\n'),
  }), 'GitLab weekly workflow');

  function registerTool(toolName, description, parameters, execute) {
    ctx.effect(() => ctx.tools.register({
      name: toolName,
      description,
      parameters,
      output: { schema: { type: 'object', description }, render: (_input, value) => [{ type: 'text', text: JSON.stringify(value) }] },
      async execute(input, exec) {
        if (budgetExceeded()) throw new GitLabError('rate-limited', '开发周报工具调用超出本小时限额，请稍后再试');
        try {
          return await execute(input ?? {}, exec);
        } catch (error) {
          throw explain(error);
        }
      },
      presentCall: () => ({ card: 'generic', title: description, kind: 'read' }),
      isConcurrencySafe: () => true,
    }), 'dev-zhoubao: ' + toolName);
  }

  const rangeParameter = { type: 'string', description: '时间范围：本周（默认）、上周、近7天，或 2026-11-30~2026-12-04' };
  const sinceParameter = { type: 'string', description: '起始日期 YYYY-MM-DD；给出时优先于 range' };
  const untilParameter = { type: 'string', description: '结束日期 YYYY-MM-DD，默认今天' };

  registerTool('gitlab_collect', '按时间范围读取本人 GitLab 提交，按逻辑项目归组并分配 5% 整数倍的占比。complete=false 表示部分仓库读取失败，必须说明遗漏。', {
    type: 'object', properties: {
      range: rangeParameter, since: sinceParameter, until: untilParameter,
      author: { type: 'string', description: '本人提交邮箱；默认使用登录账号的 commit_email' },
    },
  }, (args, exec) => collect(args, exec.signal));

  registerTool('gitlab_commit_diff', '读一个提交的改动文件。先用 pathsOnly 看清单，再用 file 读单个文件的差异；服务端截断时用 gitlab_file_slice 补读源文件。', {
    type: 'object', properties: {
      projectId: { type: 'integer', description: 'GitLab 项目 ID，来自 gitlab_collect 的 repositories[].id' },
      sha: { type: 'string', description: '提交 SHA，来自 gitlab_collect' },
      file: { type: 'string', description: '只看这个路径的差异' },
      pathsOnly: { type: 'boolean', description: '只返回文件清单，不含差异正文' },
    }, required: ['projectId', 'sha'],
  }, (args, exec) => diffOf(args, exec.signal));

  registerTool('gitlab_file_slice', '按行区间读取一个提交上的源文件，用于补足被截断的差异。', {
    type: 'object', properties: {
      projectId: { type: 'integer', description: 'GitLab 项目 ID' },
      ref: { type: 'string', description: '提交 SHA 或分支名' },
      path: { type: 'string', description: '仓库内文件路径' },
      startLine: { type: 'integer', description: '起始行，从 1 开始' },
      endLine: { type: 'integer', description: `结束行，一次最多 ${limits.fileLines} 行` },
    }, required: ['projectId', 'ref', 'path'],
  }, (args, exec) => fileOf(args, exec.signal));

  registerTool('weekly_render', '把项目与工作条目排成最终周报文本：占比为 5% 的整数倍且合计 100%，条目用 ①②③。返回的 report 就是要原样输出的正文。', {
    type: 'object', properties: {
      since: { type: 'string', description: '统计起始日期 YYYY-MM-DD' },
      until: { type: 'string', description: '统计结束日期 YYYY-MM-DD' },
      projects: {
        type: 'array',
        description: '逻辑项目数组',
        items: {
          type: 'object',
          properties: {
            name: { type: 'string', description: '项目名' },
            commits: { type: 'integer', description: '该项目提交数' },
            items: { type: 'array', items: { type: 'string' }, description: '完整工作条目，不预加编号' },
          },
          required: ['name', 'commits', 'items'],
        },
      },
      percentages: { type: 'object', additionalProperties: true, description: '仅当用户明确指定占比时传入，值必须是 5 的倍数' },
      inactive_projects: { type: 'array', items: { type: 'string' }, description: '本周期没有提交的逻辑项目' },
      partial_warning: { type: 'string', description: '读取不全时的说明，例如遗漏的仓库' },
    }, required: ['since', 'until', 'projects'],
  }, async (args) => {
    const report = renderReport(args);
    return { report };
  });
}

export { name, inject };
