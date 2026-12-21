/**
 * Pure helpers shared by the panel and the agent tools:
 * date-range resolution, logical project mapping, percentage allocation and the
 * final plain-text layout. No I/O and no host services, so every rule here is
 * testable with plain inputs.
 */

const DAY_MS = 86_400_000;
/** Report dates are East-8 wall-clock dates: the shift the team works in. */
export const ZONE_OFFSET_MS = 8 * 60 * 60 * 1000;
/** Twenty 5% units: the only shares a report may use. */
export const PERCENT_UNITS = 20;

export function todayInZone(now = new Date()) {
  return new Date(now.getTime() + ZONE_OFFSET_MS).toISOString().slice(0, 10);
}

export function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/u.test(value)) return false;
  const parsed = Date.parse(value + 'T00:00:00.000Z');
  return Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0, 10) === value;
}

export function addDays(date, days) {
  const parsed = Date.parse(date + 'T00:00:00.000Z');
  if (!Number.isFinite(parsed)) throw new RangeError('无效日期：' + date);
  return new Date(parsed + days * DAY_MS).toISOString().slice(0, 10);
}

/** Monday of the week containing `date`. */
export function startOfWeek(date) {
  const parsed = Date.parse(date + 'T00:00:00.000Z');
  if (!Number.isFinite(parsed)) throw new RangeError('无效日期：' + date);
  return addDays(date, -((new Date(parsed).getUTCDay() + 6) % 7));
}

export function endOfWeek(date) {
  return addDays(startOfWeek(date), 6);
}

function startOfMonth(date) {
  return date.slice(0, 8) + '01';
}

/** Accepts `YYYY/MM/DD` and `YYYY.MM.DD` next to the canonical `YYYY-MM-DD`. */
function normalizeDateText(text) {
  return String(text)
    .replace(/(\d{4})[/.](\d{1,2})[/.](\d{1,2})/gu, (_, year, month, day) => `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`)
    .replace(/[～]/gu, '~')
    .replace(/\s+/gu, ' ')
    .trim();
}

function rangeOf(preset, since, until, assumed = false) {
  const labels = {
    'this-week': '本周',
    'last-week': '上周',
    'last-7': '近 7 天',
    'this-month': '本月',
    day: '当天',
    custom: '',
  };
  const label = labels[preset]
    ? `${labels[preset]} ${since} ～ ${until}`
    : `${since} ～ ${until}`;
  return { preset, since, until, label, assumed };
}

/**
 * Turns a period label or explicit dates into a closed date range. An explicit range wins;
 * otherwise Chinese presets are matched; anything else falls back to this week
 * with `assumed: true` so callers can say the range was guessed.
 */
export function resolveRange(input, now = new Date()) {
  const today = todayInZone(now);
  const text = normalizeDateText(input ?? '');

  const pair = /^(\d{4}-\d{2}-\d{2})\s*(?:~|至|到|—|–|-{2,})\s*(\d{4}-\d{2}-\d{2})$/u.exec(text);
  if (pair) {
    let since = pair[1];
    let until = pair[2];
    if (!isValidDate(since) || !isValidDate(until)) throw new RangeError('日期区间无效：' + text);
    if (since > until) [since, until] = [until, since];
    return rangeOf(since === until ? 'day' : 'custom', since, until);
  }

  const single = /^(\d{4}-\d{2}-\d{2})$/u.exec(text);
  if (single) {
    if (!isValidDate(single[1])) throw new RangeError('日期无效：' + text);
    return rangeOf('day', single[1], single[1]);
  }

  const week = startOfWeek(today);
  let preset = null;
  if (/上周|上个?星期|前一周/u.test(text)) preset = 'last-week';
  else if (/近\s*7\s*天|最近\s*7\s*天|近七天|最近七天|七天内|一周内/u.test(text)) preset = 'last-7';
  else if (/本月|这个月|当月/u.test(text)) preset = 'this-month';
  else if (/本周|这周|本星期|这个星期|今天/u.test(text)) preset = 'this-week';

  if (preset === 'last-week') {
    const since = addDays(week, -7);
    return rangeOf(preset, since, addDays(since, 6));
  }
  if (preset === 'last-7') return rangeOf(preset, addDays(today, -6), today);
  if (preset === 'this-month') return rangeOf(preset, startOfMonth(today), today);
  if (preset === 'this-week') return rangeOf(preset, week, today);
  return rangeOf('this-week', week, today, text.length > 0);
}

export function formatRange(since, until) {
  return `${since} ～ ${until}`;
}

function globToRegExp(pattern) {
  const source = String(pattern)
    .replace(/[.+^${}()|[\]\\]/gu, '\\$&')
    .replace(/\*/gu, '.*')
    .replace(/\?/gu, '.');
  return new RegExp('^' + source + '$', 'u');
}

function logicalProjects(mapping) {
  const groups = mapping?.logicalProjects ?? mapping?.logical_projects ?? [];
  return Array.isArray(groups) ? groups.filter(group => typeof group?.name === 'string' && group.name) : [];
}

/** Exact repository match first, then glob patterns, then the repository itself. */
export function logicalName(repo, mapping) {
  const groups = logicalProjects(mapping);
  for (const group of groups) {
    if (Array.isArray(group.repos) && group.repos.includes(repo)) return { name: group.name, mapped: true };
  }
  for (const group of groups) {
    if (Array.isArray(group.patterns) && group.patterns.some(pattern => globToRegExp(pattern).test(repo))) {
      return { name: group.name, mapped: true };
    }
  }
  return { name: repo, mapped: false };
}

export function knownProjects(mapping) {
  return logicalProjects(mapping).map(group => group.name);
}

function checkWeight(name, value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new RangeError(`项目「${name}」的提交数必须是非负数`);
  }
}

/**
 * Hamilton allocation over twenty 5% units. Pinned percentages are honoured as
 * given and must be multiples of five; the rest is split by commit count with
 * exact integer arithmetic, so the result always sums to 100.
 */
export function allocatePercentages(weights, fixed) {
  const entries = Object.entries(weights ?? {});
  if (entries.length === 0) return {};
  const names = entries.map(([name]) => name);
  const pinned = Object.create(null);
  let pinnedUnits = 0;
  for (const [name, value] of Object.entries(fixed ?? {})) {
    if (!names.includes(name)) throw new RangeError(`指定占比包含本次周报里没有的项目：${name}`);
    if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > 100 || value % 5 !== 0) {
      throw new RangeError(`指定占比必须是 0 到 100 之间的 5 的倍数：${name}`);
    }
    pinned[name] = value;
    pinnedUnits += value / 5;
  }
  if (pinnedUnits > PERCENT_UNITS) throw new RangeError('指定占比合计不能超过 100%');

  const remaining = PERCENT_UNITS - pinnedUnits;
  const flexible = names.filter(name => pinned[name] === undefined);
  for (const name of flexible) checkWeight(name, weights[name]);
  if (remaining > 0 && flexible.length === 0) throw new RangeError('指定占比合计不足 100%，但没有可分配的项目');

  const units = Object.create(null);
  if (remaining > 0) {
    // All-zero weights cannot rank: split the units evenly instead of dividing by zero.
    const totals = flexible.reduce((sum, name) => sum + weights[name], 0);
    const weightOf = name => (totals === 0 ? 1 : weights[name]);
    const total = totals === 0 ? flexible.length : totals;
    const remainders = [];
    let assigned = 0;
    for (const name of flexible) {
      const numerator = weightOf(name) * remaining;
      const count = Math.floor(numerator / total);
      units[name] = count;
      assigned += count;
      remainders.push({ name, rest: numerator - count * total });
    }
    remainders.sort((left, right) => right.rest - left.rest || names.indexOf(left.name) - names.indexOf(right.name));
    for (let index = 0; index < remaining - assigned; index += 1) units[remainders[index].name] += 1;
  }

  return Object.fromEntries(names.map(name => [name, pinned[name] ?? (units[name] ?? 0) * 5]));
}

function reportProjects(data) {
  const projects = data.projects ?? [];
  if (!Array.isArray(projects)) throw new RangeError('projects 必须是数组');
  const seen = new Set();
  return projects.map(project => {
    const name = typeof project?.name === 'string' ? project.name.trim() : '';
    if (!name) throw new RangeError('每个项目都需要名称');
    if (seen.has(name)) throw new RangeError(`项目名称重复：${name}`);
    seen.add(name);
    const commits = project.commits;
    if (typeof commits !== 'number' || !Number.isInteger(commits) || commits < 0) {
      throw new RangeError(`项目「${name}」的提交数必须是非负整数`);
    }
    const items = project.items ?? [];
    if (!Array.isArray(items) || items.length === 0
      || items.some(item => typeof item !== 'string' || item.trim() === '')) {
      throw new RangeError(`项目「${name}」需要非空的工作条目`);
    }
    return { name, commits, items: items.map(item => item.trim().replace(/\s+/gu, ' ')) };
  });
}

// Both renderers accept raw input or a model prepared here. Never trust derived
// fields supplied by a tool call or JSON file as evidence of validation.
const preparedModels = new WeakSet();

export function prepareReportModel(input) {
  if (preparedModels.has(input)) return input;
  const data = input && typeof input === 'object' ? input : {};
  const { since, until } = data;
  if (!isValidDate(since) || !isValidDate(until)) throw new RangeError('since 和 until 必须是 YYYY-MM-DD');
  if (since > until) throw new RangeError('起始日期不能晚于结束日期');

  const period = `统计周期 ${formatRange(since, until)}`;
  const projects = reportProjects(data);
  const warning = typeof data.partial_warning === 'string' ? data.partial_warning.trim() : '';
  const percentages = allocatePercentages(
    Object.fromEntries(projects.map(project => [project.name, project.commits])),
    data.percentages,
  );
  for (const project of projects) project.percentage = percentages[project.name];
  // Stable sort keeps the original order when both keys tie.
  projects.sort((a, b) => b.percentage - a.percentage || b.commits - a.commits);
  const totalCommits = projects.reduce((sum, project) => sum + project.commits, 0);

  const basis = data.percentages ? '占比按你的指定比例分配' : '占比按提交数量估算，为初值';
  let footer = `${period}，${basis}，台账请自行填写。`;
  const inactive = Array.isArray(data.inactive_projects)
    ? data.inactive_projects.filter(name => typeof name === 'string' && name.trim())
    : [];
  if (inactive.length > 0) footer += `本周期 ${inactive.join('、')} 没有你的提交。`;
  if (warning) footer += ' ' + warning;
  const model = { since, until, period, projects, totalCommits, basis, inactive, warning, footer };
  preparedModels.add(model);
  return model;
}

export function numberedItems(items) {
  return items.map((item, index) => `${index + 1}. ${item}`).join('\n');
}

export function renderReport(input) {
  const { period, projects, warning, footer } = prepareReportModel(input);
  if (!projects.length) {
    return warning
      ? `${period}。${warning}，不能据此认定本周期没有提交。`
      : `${period}。本周期未查询到你的 GitLab 提交。`;
  }
  const blocks = projects.map(({ name, commits, percentage, items }) =>
    `[${name}]（${commits} 个提交 · ${percentage}%）\n\n${numberedItems(items)}`);
  return [...blocks, footer].join('\n\n');
}

/** Attribute each SHA to the first matching source in configured order. */
export function groupCollection(sources, results, range, author, mapping) {
  const grouped = new Map();
  const seen = new Set();
  const failedRepositories = [];
  let repositoriesActive = 0;
  let repositoriesChecked = 0;
  const summaries = sources.map(({ id, name, provider }, i) => {
    const { repositories, checked, failed } = results[i];
    let count = 0;
    repositoriesChecked += checked;
    failedRepositories.push(...failed.map(item => ({ ...item, sourceId: id, sourceName: name })));
    for (const repo of repositories) {
      const commits = repo.commits.filter(commit => {
        const sha = commit.sha.toLowerCase();
        if (seen.has(sha)) return false;
        seen.add(sha);
        return true;
      });
      if (!commits.length) continue;
      repositoriesActive++;
      const logical = logicalName(repo.path, mapping);
      const group = grouped.get(logical.name) ?? { ...logical, commits: 0, repositories: [] };
      group.repositories.push({ ...repo, sourceId: id, provider, commits });
      group.commits += commits.length;
      count += commits.length;
      grouped.set(group.name, group);
    }
    return { id, name, provider, commits: count, status: failed.length ? (repositories.length ? 'partial' : 'error') : 'ok',
      error: failed[0]?.message ?? null };
  });
  const shares = allocatePercentages(Object.fromEntries([...grouped.values()].map(g => [g.name, g.commits])));
  const projects = [...grouped.values()].map(g => ({ ...g, percentage: shares[g.name] }))
    .sort((a, b) => b.percentage - a.percentage || b.commits - a.commits);
  const incomplete = failedRepositories.length > 0;
  const value = { range, projects, sources: summaries, totalCommits: seen.size, repositoriesChecked, repositoriesActive,
    incomplete, complete: !incomplete, failedRepositories,
    warnings: failedRepositories.map(f => (f.sourceName === f.repository ? f.sourceName : f.sourceName + ' · ' + f.repository) + '：' + f.message),
    unmatchedRepositories: [...new Set(projects.filter(p => !p.mapped).flatMap(p => p.repositories.map(r => r.path)))],
    inactiveProjects: incomplete ? [] : knownProjects(mapping).filter(name => !grouped.has(name)) };
  if (sources.length === 1) {
    const [source] = sources;
    value.me = {
      account: source.account ?? null,
      username: source.username ?? null,
      email: author.join(',') || source.commitEmails.join(',') || source.commitEmail || '',
    };
  }
  return value;
}
