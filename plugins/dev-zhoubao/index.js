import { readFile } from 'node:fs/promises';
import { createConnections } from './connection.js';
import { RepositoryError, sourceFailure, stringList } from './repository.js';
import { collectRemote, remoteDiff, remoteFile } from './providers.js';
import {
  browseDirectories, collectLocal, coversRepository, localDiff, localDirectory, localFile, normalizeLocalPaths, scanLocalRoots, validatePaths,
} from './local-git.js';
import {
  groupCollection, prepareReportModel, renderReport, resolveRange, todayInZone,
} from './weekly.js';
import { writeWeeklyXlsx } from './excel.js';

const name = 'dev-zhoubao';
const inject = ['webServer', 'credentials', 'skills', 'tools', 'approval'];
const routePath = '/dev-zhoubao/api';
const maxRequestBytes = 64 * 1024;
/** Per-process tool budget, so an agent loop cannot exhaust remote API quotas. */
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
      throw new RepositoryError('bad-request', '开发周报请求体过大');
    }
    chunks.push(chunk);
  }
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new RepositoryError('bad-request', '开发周报请求需要 JSON 数据');
  }
  if (!body || typeof body.action !== 'string'
    || (body.args !== undefined && (!body.args || typeof body.args !== 'object' || Array.isArray(body.args)))) {
    throw new RepositoryError('bad-request', '开发周报请求格式无效');
  }
  return body;
}

function explain(error) {
  if (error instanceof RepositoryError) return error;
  if (error instanceof RangeError) return new RepositoryError('bad-request', error.message);
  if (error?.name === 'TimeoutError') return new RepositoryError('timeout', '仓库响应超时，请稍后再试');
  if (error?.name === 'AbortError') return new RepositoryError('cancelled', '仓库请求已取消');
  return new RepositoryError('unavailable', '无法读取仓库，请检查地址和网络后重试');
}

function positiveInteger(value, label) {
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) throw new RepositoryError('bad-request', `${label} 必须是正整数`);
  return parsed;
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
  const cache = new Map();
  const callTimes = [];

  function budgetExceeded() {
    const now = Date.now();
    while (callTimes.length > 0 && now - callTimes[0] > toolBudget.windowMs) callTimes.shift();
    if (callTimes.length >= toolBudget.max) return true;
    callTimes.push(now);
    return false;
  }

  async function enabledSources(id) {
    const { sources, revision } = await connections.snapshot();
    if (id && !sources.some(s => s.id === id)) throw new RepositoryError('not-found', '仓库源不存在');
    const enabled = sources.filter(s => s.enabled && (!id || s.id === id));
    if (!enabled.length) throw new RepositoryError('not-configured', '请在仓库配置中添加或启用仓库源');
    return { sources: enabled, revision };
  }

  async function collect(args, signal) {
    const { sources, revision } = await enabledSources(args.sourceId);
    const range = rangeFrom(args);
    const author = stringList(args.author, ',').map(s => s.toLowerCase());
    const key = JSON.stringify([revision, range, author, sources.map(s => s.id)]);
    const cached = cache.get(key);
    if (args.refresh !== true && cached?.expires > Date.now()) return cached.value;
    for (const [k, item] of cache) if ((item.expires && item.expires <= Date.now()) || item.revision !== revision) cache.delete(k);
    if (cache.size >= 32) cache.delete(cache.keys().next().value);
    const entry = { revision, expires: 0 };
    cache.set(key, entry);
    const query = { since: range.since + 'T00:00:00.000+08:00', until: range.until + 'T23:59:59.999+08:00', author };
    const results = [];
    let next = 0;
    async function worker() {
      while (next < sources.length) {
        const i = next++;
        const source = sources[i];
        try {
          signal?.throwIfAborted();
          const request = (path, opts) => connections.api(source.id, path, opts, revision);
          results[i] = source.provider === 'local' ? await collectLocal(source, query, limits, signal)
            : await collectRemote(source, request, query, limits, signal);
        } catch (error) {
          signal?.throwIfAborted();
          results[i] = { repositories: [], checked: 0, failed: [sourceFailure(error, source.name)] };
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(3, sources.length) }, worker));
    connections.assertRevision(revision);
    const value = groupCollection(sources, results, range, author, mapping);
    // An older request finishing after a refresh cannot replace the newer result.
    if (cache.get(key) === entry) Object.assign(entry, { expires: Date.now() + 60_000, value });
    return value;
  }

  async function resolveRepository(args, signal) {
    const selection = await enabledSources(args.sourceId);
    const { revision } = selection;
    let sources = selection.sources;
    const projectId = args.projectId === undefined ? undefined : positiveInteger(args.projectId, 'projectId');
    const repo = String(args.repo ?? '').trim();
    if (!repo && !projectId) throw new RepositoryError('bad-request', '请提供 repo 或 GitLab projectId');
    if (projectId) sources = sources.filter(s => s.provider === 'gitlab');
    if (sources.length !== 1) throw new RepositoryError('bad-request', '请提供仓库对应的 sourceId');
    const [source] = sources;
    const request = (path, opts) => connections.api(source.id, path, opts, revision);
    if (source.provider === 'local') return { source, repo, revision, folder: await localDirectory(source, repo, signal) };
    let path = repo;
    if (source.repos.length && projectId) {
      path = (await request('/api/v4/projects/' + projectId, { signal })).path_with_namespace;
    }
    if (source.repos.length && !source.repos.includes(path)) throw new RepositoryError('forbidden', '此仓库不在该源的仓库清单中');
    if (repo && (!repo.includes('/') || repo.split('/').some(p => !p || p === '.' || p === '..'))) {
      throw new RepositoryError('bad-request', 'repo 必须是完整仓库路径');
    }
    return { source, request, revision, repo: projectId ?? repo, projectId };
  }

  async function diffOf(args, signal) {
    const sha = String(args.sha ?? '').trim();
    if (!/^[0-9a-f]{6,64}$/iu.test(sha)) throw new RepositoryError('bad-request', 'sha 必须是提交哈希');
    const pathsOnly = args.pathsOnly === true;
    const wanted = typeof args.file === 'string' ? args.file : '';
    const { source, repo, projectId, folder, request, revision } = await resolveRepository(args, signal);
    const rows = folder ? await localDiff(folder, { ...args, sha }, limits, signal)
      : await remoteDiff(source, request, repo, { ...args, sha }, limits, signal);
    connections.assertRevision(revision);
    const selected = wanted ? rows.filter(row => row.old_path === wanted || row.new_path === wanted) : rows;
    if (wanted && selected.length === 0) throw new RepositoryError('not-found', '该提交里没有这个文件');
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
      ...(projectId !== undefined ? { projectId } : {}),
      repo, sourceId: source.id,
      sha,
      pathsOnly,
      files,
      serverLimited: rows.some(row => row.too_large === true || row.collapsed === true),
      truncatedFiles: selected.length > files.length,
    };
  }

  async function fileOf(args, signal) {
    const ref = String(args.ref ?? '').trim();
    const path = String(args.path ?? '').trim();
    if (!ref) throw new RepositoryError('bad-request', 'ref 不能为空');
    if (!path) throw new RepositoryError('bad-request', 'path 不能为空');
    const startLine = args.startLine === undefined ? 1 : positiveInteger(args.startLine, 'startLine');
    const endLine = args.endLine === undefined ? startLine + limits.fileLines - 1 : positiveInteger(args.endLine, 'endLine');
    if (endLine < startLine) throw new RepositoryError('bad-request', 'endLine 不能小于 startLine');
    if (endLine - startLine + 1 > limits.fileLines) throw new RepositoryError('bad-request', `一次最多读 ${limits.fileLines} 行`);
    if (path.includes('\\') || path.split('/').some(p => !p || p === '.' || p === '..') || path.includes('\u0000')) {
      throw new RepositoryError('bad-request', '请选择仓库内的相对文件路径');
    }
    const { source, repo, projectId, folder, request, revision } = await resolveRepository(args, signal);
    const text = folder ? await localFile(folder, { ref, path }, limits, signal)
      : await remoteFile(source, request, repo, { ref, path }, limits, signal);
    connections.assertRevision(revision);
    if (typeof text !== 'string') throw new RepositoryError('upstream', '仓库没有返回文件内容');
    if (Buffer.byteLength(text) > limits.fileBytes) throw new RepositoryError('too-large', '该文件超过读取上限');
    const lines = text.split(/\r?\n/u);
    const last = Math.min(endLine, lines.length);
    const content = lines
      .slice(startLine - 1, last)
      .map((line, index) => `${startLine + index}: ${line}`)
      .join('\n');
    return {
      ...(projectId !== undefined ? { projectId } : {}),
      sourceId: source.id, repo, ref, path, totalLines: lines.length,
      startLine, endLine: last, content,
      truncated: last < endLine,
    };
  }

  async function panelAction(action, args, signal) {
    switch (action) {
      case 'list': {
        const sources = await connections.list();
        return args.includePathStyle === true ? { sources, windowsPaths: process.platform === 'win32' } : sources;
      }
      case 'browseDirectories': return browseDirectories(args.path, signal);
      case 'get': return connections.get(args.id);
      case 'saveSource': return connections.saveSource(args, signal);
      case 'testSource': return connections.testSource(args.id, signal);
      case 'toggleSource': return connections.toggleSource(args.id, args.enabled);
      case 'deleteSource': return connections.deleteSource(args.id);
      // Keep older panel clients scoped to their original GitLab connection.
      case 'connection':
      case 'checkConnection':
      case 'saveConnection':
      case 'logout': {
        const gitlab = (await connections.list()).find(s => s.provider === 'gitlab');
        if (action === 'saveConnection') return { configured: true, ...await connections.saveSource({ ...args, id: gitlab?.id, provider: 'gitlab' }, signal) };
        if (action === 'logout' && gitlab) await connections.deleteSource(gitlab.id);
        if (action === 'logout' || !gitlab) return action === 'checkConnection' ? { status: 'unconfigured' } : { configured: false };
        if (action === 'connection') return { configured: true, ...gitlab };
        try {
          return { status: 'ready', connection: await connections.testSource(gitlab.id, signal) };
        } catch (error) {
          return { status: error.code === 'login-required' ? 'needs-auth' : 'error', connection: gitlab, message: explain(error).message };
        }
      }
      case 'collect': return collect(args, signal);
      case 'diff': return diffOf(args, signal);
      case 'file': return fileOf(args, signal);
      default: throw new RepositoryError('bad-request', '不支持此操作');
    }
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: routePath,
    auth: 'required',
    async handler(req, res, peer) {
      if (peer?.principal?.kind !== 'owner') {
        return sendJson(res, 403, { ok: false, code: 'forbidden', message: '当前用户无权访问此仓库配置' });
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
    name: 'gitlab-weekly-report', source: 'runtime', description: '从本人仓库提交及代码差异生成指定周期的中文周报。',
    content: [
      '协助配置本机周报源时，先调用 zhoubao_scan_local，省略 paths，以扫描主目录、常用项目目录和 Windows 本地固定磁盘。',
      '结合 lastCommitDate、existingLocalSources 和 coveredBy，为活跃但尚未覆盖的仓库推荐尽可能少的父目录，并说明检测到的多个提交邮箱。核对覆盖源是否启用。lastCommitDate 只表示 HEAD 的提交时间，实际采集会按作者邮箱检查所有引用。',
      '方案明确时，简要说明推荐的目录、深度和邮箱，直接调用 zhoubao_configure_local_source，让用户在 DSH 审批卡确认一次。预期目录缺失或选择不明确时，才向用户澄清或先用 zhoubao_scan_local(paths) 定向扫描。',
      '按用户给定的东八区日期调用 gitlab_collect，从已启用的 Local Git、GitLab、Gitea、GitHub、Gitee 和 GitCode 仓库采集。核对 sources、incomplete 和 warnings。没有提交时如实说明。',
      '选择覆盖主要主题的代表性提交，将 repositories[] 的 sourceId 和 path（本机可用 id）分别作为 sourceId 和 repo 传给 gitlab_commit_diff、gitlab_file_slice。使用 gitlab_commit_diff 阅读实际差异。遇到截断时用 gitlab_file_slice 补读同一提交的相关行。',
      '合并同主题改动，仅依据提交和差异归纳成果，不推测原因。每条成果按组长规范撰写，不预加编号：',
      'xxx 功能研发：完成了 xxx 功能，具体修改项包括 xxx。',
      'xxx Bug 修复：修复了 xxx 问题，具体处理项包括 xxx。',
      'xxx 功能移除：移除了 xxx 功能，原因是 xxx。',
      '功能优化、重构、运维部署等其他工作也按「主题 类型：结论，具体修改项/处理项/原因。」撰写。',
      '占比按提交数分配，步长 5%，非空周期合计 100%。仅在用户指定时调整。读取不全时填写 partial_warning。',
      '调用 weekly_render，原样输出返回的 report 正文，保留「[项目名]（N 个提交 · P%）」、空行和 1.、2.、3. 编号。不要把周报改写成 Markdown 表格，也不要在回复中写 <br>。',
      '若返回 excelPath，在正文后另附同步生成的 .xlsx 文件路径。若返回 excelSkippedReason，说明跳过导出的原因。',
    ].join('\n'),
  }), 'GitLab weekly workflow');

  function registerTool(toolName, description, parameters, execute, write = false) {
    ctx.effect(() => ctx.tools.register({
      name: toolName,
      description,
      parameters,
      output: { schema: { type: 'object', description }, render: (_input, value) => [{ type: 'text', text: JSON.stringify(value) }] },
      async execute(input, exec) {
        if (budgetExceeded()) throw new RepositoryError('rate-limited', '开发周报工具调用超出本小时限额，请稍后再试');
        try {
          return await execute(input ?? {}, exec);
        } catch (error) {
          throw explain(error);
        }
      },
      presentCall: () => ({ card: 'generic', title: description, kind: write ? 'write' : 'read' }),
      isConcurrencySafe: () => !write,
    }), 'dev-zhoubao: ' + toolName);
  }

  const rangeParameter = { type: 'string', description: '时间范围：本周（默认）、上周、近7天，或 2026-11-30~2026-12-04' };
  const sinceParameter = { type: 'string', description: '起始日期 YYYY-MM-DD；给出时优先于 range' };
  const untilParameter = { type: 'string', description: '结束日期 YYYY-MM-DD，默认今天' };

  const sourceId = { type: 'string', description: '仓库源 ID，来自采集结果 sources[].id' };
  const repo = { type: 'string', description: 'repositories[].path 或本机 repositories[].id，与 sourceId 配合使用' };
  const depthParameter = { type: 'integer', enum: [1, 2, 3, 4], description: '扫描深度，默认 2 层' };

  registerTool('zhoubao_scan_local', '扫描宿主机上的 Git 仓库，返回仓库路径、目录、平台、提交邮箱、HEAD 提交时间、已有来源覆盖情况和建议的扫描根目录。', {
    type: 'object', additionalProperties: false,
    properties: {
      paths: { type: 'array', items: { type: 'string' }, description: '宿主机上的绝对目录路径，留空时优先扫描已有本机目录，再扫描主目录、常用项目目录及 Windows 本地固定磁盘' },
      maxDepth: depthParameter,
    },
  }, async (args, exec) => {
    let existingLocalSources = null;
    try {
      existingLocalSources = (await connections.list())
        .filter(source => source.provider === 'local')
        .map(({ id, name, enabled, localPaths, maxDepth, repos, commitEmails }) =>
          ({ id, name, enabled, localPaths, maxDepth: maxDepth ?? 2, repos, commitEmails }));
    } catch {
      // A credential store failure must not prevent repository discovery.
    }
    const priorityPaths = existingLocalSources?.flatMap(source => source.localPaths);
    const scan = await scanLocalRoots(args.paths, args.maxDepth, exec.signal, { priorityPaths });
    if (existingLocalSources === null) scan.warnings.push('无法读取已有本机仓库源，覆盖情况未知');
    for (const repository of scan.repositories) {
      repository.coveredBy = existingLocalSources?.filter(source => coversRepository(source, repository.folder, repository.repoPath))
        .map(source => source.id) ?? null;
    }
    return { ...scan, existingLocalSources };
  });

  registerTool('zhoubao_configure_local_source', '在用户确认 DSH 审批后新增或更新周报的本机仓库源。', {
    type: 'object', additionalProperties: false, required: ['name'],
    properties: {
      id: { type: 'string', description: '现有本机仓库源的 ID。省略时新增仓库源。' },
      name: { type: 'string', description: '仓库源名称' },
      localPaths: { type: 'array', items: { type: 'string' }, description: '一个或多个可读的绝对目录路径。新增时必填，更新时可省略以保留原目录。' },
      maxDepth: { ...depthParameter, description: '新增时默认 2 层，更新时默认保留原值' },
      commitEmails: { type: 'array', items: { type: 'string' }, description: '提交邮箱。空数组表示使用每个仓库的 git config user.email。' },
      repos: { type: 'array', items: { type: 'string' }, description: '限定仓库名或扫描结果的 repoPath。空数组表示包含所有仓库。' },
      enabled: { type: 'boolean', description: '是否启用。新增时默认启用，更新时默认保留原值。' },
    },
  }, async (args, exec) => {
    const name = typeof args.name === 'string' ? args.name.trim() : '';
    if (!name) throw new RepositoryError('bad-request', '请填写本机仓库源名称');
    const signal = exec?.signal;
    if (!exec?.agent || !exec.callId) throw new RepositoryError('approval-unavailable', '需要在 Work 会话中确认');
    const snapshot = args.id === undefined ? null : await connections.snapshot();
    const current = snapshot?.sources.find(source => source.id === args.id);
    if (snapshot && !current) throw new RepositoryError('not-found', '仓库源不存在');
    if (current && current.provider !== 'local') throw new RepositoryError('bad-request', '只能更新本机仓库源');
    const paths = args.localPaths === undefined ? current?.localPaths : args.localPaths;
    if (!Array.isArray(paths)) throw new RepositoryError('bad-request', '请提供本机目录列表');
    const localPaths = normalizeLocalPaths(paths);
    await validatePaths(localPaths, signal);
    const maxDepth = args.maxDepth ?? current?.maxDepth ?? 2;
    if (!Number.isInteger(maxDepth) || maxDepth < 1 || maxDepth > 4) {
      throw new RepositoryError('bad-request', '扫描深度必须是 1 至 4 的整数');
    }
    const commitEmails = stringList(args.commitEmails ?? current?.commitEmails, ',').map(email => email.toLowerCase());
    if (commitEmails.some(email => !/^[^\s@]+@[^\s@]+$/u.test(email))) {
      throw new RepositoryError('bad-request', '提交邮箱格式无效');
    }
    const repos = stringList(args.repos ?? current?.repos, /\r?\n/u);
    const enabled = args.enabled ?? current?.enabled ?? true;
    const directories = JSON.stringify(localPaths);
    const listedRepos = JSON.stringify(repos);
    const zh = [
      `${current ? '更新' : '新增'}本机仓库源 ${JSON.stringify(name)}`,
      `目录 ${directories} · 扫描深度 ${maxDepth}`,
      `提交邮箱 ${commitEmails.join(', ') || '使用各仓库的 Git 配置'} · 仓库 ${repos.length ? listedRepos : '全部'} · ${enabled ? '启用' : '停用'}`,
    ].join('\n');
    const en = [
      `${current ? 'Update' : 'Add'} local repository source ${JSON.stringify(name)}`,
      `Directories ${directories} · Scan depth ${maxDepth}`,
      `Commit emails ${commitEmails.join(', ') || 'from each repository’s Git config'} · Repositories ${repos.length ? listedRepos : 'all'} · ${enabled ? 'Enabled' : 'Disabled'}`,
    ].join('\n');
    const decision = await ctx.approval.request({
      agent: exec.agent, callId: exec.rootCallId ?? exec.callId, toolName: 'zhoubao_configure_local_source',
      reason: zh, displayReason: { zh, en }, signal,
    });
    if (decision !== 'allowed-once') return { ok: false, cancelled: true };
    signal?.throwIfAborted();
    const source = await connections.saveSource({
      id: args.id, provider: 'local', name, localPaths, maxDepth, commitEmails, repos, enabled,
    }, signal, snapshot?.revision);
    cache.clear();
    return { ok: true, source };
  }, true);

  registerTool('gitlab_collect', '按时间范围读取本人仓库提交，按逻辑项目归组并分配 5% 整数倍的占比。complete=false 表示部分仓库读取失败，必须说明遗漏。', {
    type: 'object', properties: {
      range: rangeParameter, since: sinceParameter, until: untilParameter,
      sourceId, refresh: { type: 'boolean', description: '跳过采集缓存' },
      author: { type: 'string', description: '覆盖仓库源的提交邮箱，多个邮箱用逗号分隔' },
    },
  }, (args, exec) => collect(args, exec.signal));

  registerTool('gitlab_commit_diff', '读一个提交的改动文件。先用 pathsOnly 看清单，再用 file 读单个文件的差异；服务端截断时用 gitlab_file_slice 补读源文件。', {
    type: 'object', properties: {
      sourceId, repo,
      projectId: { type: 'integer', description: 'GitLab 项目 ID，来自 gitlab_collect 的 repositories[].id' },
      sha: { type: 'string', description: '提交 SHA，来自 gitlab_collect' },
      file: { type: 'string', description: '只看这个路径的差异' },
      pathsOnly: { type: 'boolean', description: '只返回文件清单，不含差异正文' },
    }, required: ['sha'],
  }, (args, exec) => diffOf(args, exec.signal));

  registerTool('gitlab_file_slice', '按行区间读取一个提交上的源文件，用于补足被截断的差异。', {
    type: 'object', properties: {
      sourceId, repo,
      projectId: { type: 'integer', description: 'GitLab 项目 ID' },
      ref: { type: 'string', description: '提交 SHA 或分支名' },
      path: { type: 'string', description: '仓库内文件路径' },
      startLine: { type: 'integer', description: '起始行，从 1 开始' },
      endLine: { type: 'integer', description: `结束行，一次最多 ${limits.fileLines} 行` },
    }, required: ['ref', 'path'],
  }, (args, exec) => fileOf(args, exec.signal));

  registerTool('weekly_render', '按项目生成带编号的周报正文 report，默认在本机工作区导出 Excel 并返回 excelPath。同名文件会被覆盖。', {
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
      export_excel: { type: 'boolean', description: '是否在当前工作区同步导出 .xlsx 周报文件，默认 true' },
      excel_filename: { type: 'string', description: '可选，工作区内导出的 Excel 文件名（默认 周报_<since>_<until>.xlsx）' },
    }, required: ['since', 'until', 'projects'],
  }, async (args, exec) => {
    const model = prepareReportModel(args);
    const report = renderReport(model);
    if (args.export_excel === false || !model.projects.length) return { report, excelPath: null };
    if (exec?.host && exec.host !== 'local') {
      return { report, excelPath: null, excelSkippedReason: '远程会话不支持导出 Excel 到本机工作区。' };
    }
    const workingDirectory = ctx.get?.('workingDirectory') ?? ctx.workingDirectory;
    const cwd = (typeof exec?.cwd === 'string' && exec.cwd.trim())
      ? exec.cwd.trim()
      : (exec?.agent && typeof workingDirectory?.ensure === 'function'
        ? await workingDirectory.ensure(exec.agent, exec.signal)
        : exec?.agent?.session?.header?.cwd);
    if (typeof cwd !== 'string' || !cwd.trim()) {
      return { report, excelPath: null, excelSkippedReason: '宿主未提供本机工作区目录，已跳过 Excel 导出。' };
    }
    try {
      const excel = await writeWeeklyXlsx(model, { cwd, filename: args.excel_filename });
      return { report, ...excel };
    } catch (error) {
      if (error instanceof RangeError) throw error;
      throw new RepositoryError('export-failed', '无法写入 Excel，请检查目录权限或关闭占用该文件的程序。', { cause: error });
    }
  }, true);
}

export { name, inject };
