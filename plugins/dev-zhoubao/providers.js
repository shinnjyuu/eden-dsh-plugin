import { collectPages, createEndpoints } from './gitlab.js';
import { RepositoryError, commitRow, sourceFailure, httpRequest, readBody } from './repository.js';

export const providerInfo = {
  local: { name: '本机' },
  gitlab: { name: 'GitLab', url: 'https://gitlab.com', prefix: '/api/v4' },
  gitea: { name: 'Gitea', url: 'https://gitea.com', prefix: '/api/v1' },
  github: { name: 'GitHub', url: 'https://api.github.com', prefix: '' },
  gitee: { name: 'Gitee', url: 'https://gitee.com', prefix: '/api/v5' },
  gitcode: { name: 'GitCode', url: 'https://api.gitcode.com', prefix: '/api/v5' },
};

export async function remoteRequest(source, path, { signal, as = 'json', maxBytes, accept } = {}, fetchImpl) {
  const label = providerInfo[source.provider].name;
  const extraHeaders = {};
  if (source.provider === 'github') extraHeaders['x-github-api-version'] = '2022-11-28';
  if (accept) extraHeaders.accept = accept;
  const token = source.accessToken;
  if (source.provider === 'gitlab' && source.authMode === 'pat') extraHeaders['private-token'] = token;
  else extraHeaders.authorization = (source.provider === 'gitea' ? 'token ' : 'Bearer ') + token;
  const response = await httpRequest(source.baseURL, path, { signal, as, fetchImpl, label, extraHeaders });
  return readBody(response, as, label, maxBytes);
}

export async function identity(provider, request, signal) {
  const user = await request(providerInfo[provider].prefix + '/user', { signal });
  const username = user?.login || user?.username;
  if (typeof username !== 'string') throw new RepositoryError('upstream', '仓库平台没有返回账号信息');
  return { username, commitEmail: user.commit_email || user.email || '' };
}

function encodePath(value) {
  const parts = value.split('/');
  if (parts.some(p => !p || p === '.' || p === '..' || p.includes('\\'))) {
    throw new RepositoryError('bad-request', '仓库或文件路径无效');
  }
  return parts.map(encodeURIComponent).join('/');
}

/** Yield validated pages so a failure after page one keeps the commits already read. */
async function* pages(fetchPage, size, maxPages, label) {
  let previous;
  for (let page = 1; page <= maxPages; page++) {
    const rows = await fetchPage(page);
    if (!Array.isArray(rows)) throw new RepositoryError('upstream', label + '列表格式无效');
    const fingerprint = rows.map(row => row.sha ?? row.id ?? row.full_name).join('\n');
    if (rows.length && fingerprint === previous) throw new RepositoryError('page-limit', label + '列表重复返回同一页');
    yield rows;
    if (rows.length < size) return;
    previous = fingerprint;
  }
  throw new RepositoryError('page-limit', '达到' + label + '分页上限');
}

function authorFilter(source, author) {
  const explicit = author.length ? author : source.commitEmails;
  const emails = new Set((explicit.length ? explicit : [source.commitEmail || '']).filter(Boolean).map(v => v.toLowerCase()));
  if (source.provider === 'gitlab' && !emails.size) {
    throw new RepositoryError('commit-email-missing', '请在仓库配置中填写 GitLab 提交邮箱');
  }
  const username = !explicit.length && source.username?.toLowerCase();
  return {
    email: emails.size === 1 ? [...emails][0] : undefined,
    matches(row) {
      const email = row.author_email ?? row.commit?.author?.email;
      const login = row.author?.login ?? row.author?.username ?? row.commit?.author?.login;
      return emails.has(email?.toLowerCase()) || (username && login?.toLowerCase() === username);
    },
  };
}

export async function collectRemote(source, request, query, limits, signal) {
  const { provider } = source;
  const gitlab = provider === 'gitlab';
  const gitea = provider === 'gitea';
  const prefix = providerInfo[provider].prefix;
  const endpoints = createEndpoints(request);
  const size = gitea ? 50 : limits.pageSize;
  const paging = gitea ? { limit: size } : { per_page: size };
  const filter = authorFilter(source, query.author);
  const allowed = new Set(source.repos);
  const visited = new Set();
  const repositories = [];
  const failed = [];
  const since = Date.parse(query.since);
  let checked = 0;

  function projectPage(page) {
    if (gitlab) return endpoints.projects({ membership: true, simple: true, order_by: 'last_activity_at', sort: 'desc', ...paging, page }, { signal });
    const params = gitea ? { ...paging, page } : { sort: 'pushed', direction: 'desc', ...paging, page };
    return request(prefix + '/user/repos?' + new URLSearchParams(params), { signal });
  }

  async function scanProject(project, repo) {
    const commits = [];
    function commitPage(page) {
      const range = { since: query.since, until: query.until, ...paging, page };
      if (gitlab) return endpoints.commits(project.id, { ...range, all: true, author: filter.email }, { signal });
      return request(prefix + '/repos/' + encodePath(repo) + '/commits?' + new URLSearchParams(range), { signal });
    }
    try {
      for await (const rows of pages(commitPage, size, limits.commitPages, '提交')) {
        for (const row of rows) {
          const sha = row.sha ?? row.id;
          if (typeof sha !== 'string' || !sha || !filter.matches(row)) continue;
          const msg = row.message ?? row.commit?.message;
          commits.push(commitRow(sha, row.title ?? msg?.split('\n')[0], msg,
            row.authored_date ?? row.commit?.author?.date ?? row.committed_date, row.web_url ?? row.html_url, limits));
        }
      }
      return true;
    } catch (error) {
      signal?.throwIfAborted();
      failed.push(sourceFailure(error, repo));
      return !['rate-limited', 'unreachable', 'timeout', 'login-required'].includes(error.code);
    } finally {
      if (commits.length) repositories.push({ id: project.id ?? repo, path: repo, commits });
    }
  }

  try {
    scan: for await (const batch of pages(projectPage, size, limits.projectPages, '仓库')) {
      let reachedOldPage = false;
      for (const project of batch) {
        signal?.throwIfAborted();
        const repo = gitlab ? project.path_with_namespace : project.full_name;
        if (!repo) throw new RepositoryError('upstream', '仓库列表缺少仓库路径');
        const activity = gitlab ? project.last_activity_at : gitea ? project.updated_at : project.pushed_at || project.updated_at;
        if (Date.parse(activity) < since) {
          // Only these endpoints guarantee sorting by the timestamp used for pruning.
          if (gitlab || provider === 'github' && project.pushed_at) reachedOldPage = true;
          continue;
        }
        if (visited.has(repo) || (allowed.size && !allowed.has(repo))) continue;
        visited.add(repo);
        if (checked >= limits.commitQueries) throw new RepositoryError('query-limit', '达到仓库读取上限');
        checked++;
        if (!await scanProject(project, repo)) break scan;
      }
      if (reachedOldPage || (allowed.size && visited.size === allowed.size)) break;
    }
  } catch (error) {
    signal?.throwIfAborted();
    failed.push(sourceFailure(error, source.name));
  }
  return { repositories, checked, failed };
}

function changedFile(file) {
  return { old_path: file.previous_filename ?? file.filename, new_path: file.filename,
    new_file: file.status === 'added', deleted_file: file.status === 'removed' || file.status === 'deleted',
    renamed_file: file.status === 'renamed', diff: file.patch, collapsed: typeof file.patch !== 'string' };
}

// Git quotes unusual path bytes as C escapes in unified diffs.
function patchPath(value) {
  if (!value?.startsWith('"')) return value;
  const escapes = { a: 7, b: 8, t: 9, n: 10, v: 11, f: 12, r: 13 };
  const chunks = [];
  for (const match of value.slice(1, -1).matchAll(/\\([0-7]{1,3}|.)|[^\\]+/gu)) {
    if (!match[1]) chunks.push(Buffer.from(match[0]));
    else if (/^[0-7]/u.test(match[1])) chunks.push(Buffer.from([parseInt(match[1], 8)]));
    else chunks.push(Buffer.from([escapes[match[1]] ?? match[1].charCodeAt(0)]));
  }
  return Buffer.concat(chunks).toString('utf8');
}

function patchFiles(body) {
  if (body.trimStart().startsWith('[')) {
    const rows = JSON.parse(body);
    return rows.map(f => f.filename ? changedFile(f) : f);
  }
  const text = body.startsWith('"') ? JSON.parse(body) : body;
  const rows = [];
  for (const block of text.split(/^(?=diff --git )/mu)) {
    if (!block.startsWith('diff --git ')) continue;
    const header = block.split(/^@@/mu, 1)[0];
    const paths = /^diff --git ("(?:\\.|[^"\\])*"|a\/.*?) ("(?:\\.|[^"\\])*"|b\/[^\n]*)$/mu.exec(header);
    if (!paths) throw new RepositoryError('upstream', '无法识别差异中的文件路径');
    const from = /^--- (.+?)(?:\t.*)?$/mu.exec(header)?.[1] ?? paths[1];
    const to = /^\+\+\+ (.+?)(?:\t.*)?$/mu.exec(header)?.[1] ?? paths[2];
    const oldPath = patchPath(from === '/dev/null' ? paths[1] : from).slice(2);
    const newPath = patchPath(to === '/dev/null' ? paths[2] : to).slice(2);
    rows.push({ old_path: oldPath, new_path: newPath, diff: block, new_file: /^new file mode /mu.test(header),
      deleted_file: /^deleted file mode /mu.test(header), renamed_file: /^rename from /mu.test(header) });
  }
  if (!rows.length && text.trim()) throw new RepositoryError('upstream', '平台返回了无法识别的提交差异');
  return rows;
}

export async function remoteDiff(source, request, repo, args, limits, signal) {
  const { provider } = source;
  if (provider === 'gitlab') {
    return collectPages(page => createEndpoints(request).diff(encodeURIComponent(repo), args.sha,
      { per_page: limits.pageSize, page }, { signal }), { pageSize: limits.pageSize, maxPages: 3 });
  }
  const root = providerInfo[provider].prefix + '/repos/' + encodePath(repo);
  if (provider === 'gitea') {
    const endpoint = root + '/git/commits/' + args.sha;
    if (args.pathsOnly) {
      const detail = await request(endpoint, { signal });
      if (Array.isArray(detail.files)) return detail.files.map(changedFile);
    }
    return patchFiles(await request(endpoint + '.diff', { signal, as: 'text' }));
  }
  const params = provider === 'github' ? '?per_page=100' : provider === 'gitcode' ? '?show_diff=true' : '';
  const detail = await request(root + '/commits/' + args.sha + params, { signal });
  if (provider === 'gitcode' && (!Array.isArray(detail.files) || (!args.pathsOnly && detail.files.some(f => typeof f.patch !== 'string')))) {
    return patchFiles(await request(root + '/commit/' + args.sha + '/diff', { signal, as: 'text' }));
  }
  if (!Array.isArray(detail.files)) throw new RepositoryError('upstream', '平台没有返回改动文件');
  const files = detail.files.map(changedFile);
  // GitHub paginates large commit details. A named file may be beyond page one.
  if (provider === 'github' && files.length === 100 && args.file) {
    for (let page = 2; page <= 30 && !files.some(f => f.old_path === args.file || f.new_path === args.file); page++) {
      const next = await request(root + '/commits/' + args.sha + '?per_page=100&page=' + page, { signal });
      files.push(...next.files.map(changedFile));
      if (next.files.length < 100) break;
    }
  }
  return files;
}

export async function remoteFile(source, request, repo, args, limits, signal) {
  const { provider } = source;
  const options = { as: 'text', maxBytes: limits.fileBytes, signal };
  if (provider === 'gitlab') return createEndpoints(request).rawFile(encodeURIComponent(repo), args.path, { ref: args.ref }, options);
  const root = providerInfo[provider].prefix + '/repos/' + encodePath(repo);
  const path = encodePath(args.path) + '?' + new URLSearchParams({ ref: args.ref });
  if (provider === 'gitea') return request(root + '/raw/' + path, options);
  if (provider === 'github') return request(root + '/contents/' + path, { ...options, accept: 'application/vnd.github.raw+json' });
  const file = await request(root + '/contents/' + path, { signal, maxBytes: 2 * limits.fileBytes });
  if (file?.encoding !== 'base64' || typeof file.content !== 'string') throw new RepositoryError('upstream', '平台没有返回文件内容');
  return Buffer.from(file.content, 'base64').toString('utf8');
}
