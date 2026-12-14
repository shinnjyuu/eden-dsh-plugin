import assert from 'node:assert/strict';
import { test } from 'node:test';
import { allocatePercentages, logicalName, prepareReportModel, renderReport } from '../weekly.js';

const sum = shares => Object.values(shares).reduce((left, right) => left + right, 0);

test('shares are always multiples of five that sum to one hundred', () => {
  assert.deepEqual(allocatePercentages({ 魔方: 34, buildo: 6 }), { 魔方: 85, buildo: 15 });
  const thirds = allocatePercentages({ A: 1, B: 1, C: 1 });
  assert.deepEqual(thirds, { A: 35, B: 35, C: 30 });
  assert.equal(sum(thirds), 100);
  assert.deepEqual(allocatePercentages({ A: 0, B: 7, C: 3 }), { A: 0, B: 70, C: 30 });
  assert.deepEqual(allocatePercentages({ only: 12 }), { only: 100 });
});

test('pinned shares are honoured and the rest is redistributed', () => {
  assert.deepEqual(allocatePercentages({ A: 34, B: 6, C: 3 }, { A: 85 }), { A: 85, B: 10, C: 5 });
  assert.deepEqual(allocatePercentages({ A: 5, B: 5 }, { A: 100 }), { A: 100, B: 0 });
  assert.equal(sum(allocatePercentages({ A: 3, B: 3, C: 3 }, { B: 40 })), 100);
});

test('illegal pins and weights are rejected instead of guessed', () => {
  assert.throws(() => allocatePercentages({ A: 1 }, { A: 83 }), RangeError);
  assert.throws(() => allocatePercentages({ A: 1 }, { B: 50 }), RangeError);
  assert.throws(() => allocatePercentages({ A: 1, B: 1 }, { A: 60, B: 60 }), RangeError);
  assert.throws(() => allocatePercentages({ A: -1, B: 2 }), RangeError);
  assert.throws(() => allocatePercentages({ A: 1 }, { A: 50 }), RangeError);
});

test('zero-weight projects split evenly instead of dividing by zero', () => {
  assert.deepEqual(allocatePercentages({ A: 0, B: 0 }), { A: 50, B: 50 });
});

test('project names that match Object properties still receive numeric shares', () => {
  const weights = { constructor: 2, ['__proto__']: 1, toString: 1 };
  assert.deepEqual(allocatePercentages(weights), { constructor: 50, ['__proto__']: 25, toString: 25 });
});

test('repositories map to logical projects by exact name, then glob', () => {
  const mapping = {
    logicalProjects: [
      { name: '魔方', repos: ['spom-ai/spom-magic-cube'], patterns: ['spom-ai/spom-magic-cu*'] },
      { name: 'buildo', patterns: ['buildo/*'] },
    ],
  };
  assert.deepEqual(logicalName('spom-ai/spom-magic-cube', mapping), { name: '魔方', mapped: true });
  assert.deepEqual(logicalName('spom-ai/spom-magic-cude-frontend', mapping), { name: '魔方', mapped: true });
  assert.deepEqual(logicalName('buildo/xbuilder-service', mapping), { name: 'buildo', mapped: true });
  assert.deepEqual(logicalName('other/repo', mapping), { name: 'other/repo', mapped: false });
});

test('the report orders by share, numbers items and keeps the footer honest', () => {
  const report = renderReport({
    since: '2026-11-30',
    until: '2026-12-04',
    projects: [
      { name: '魔方', commits: 34, items: ['通用对话：补齐消息引导', '文件与权限：统一预览名称'] },
      { name: 'buildo', commits: 6, items: ['消息中心：增加站内通知'] },
    ],
    inactive_projects: ['桥梁工作台'],
  });
  assert.equal(report, [
    '[魔方]（34 个提交 · 85%）',
    '1. 通用对话：补齐消息引导\n2. 文件与权限：统一预览名称',
    '[buildo]（6 个提交 · 15%）',
    '1. 消息中心：增加站内通知',
    '统计周期 2026-11-30 ～ 2026-12-04，占比按提交数量估算，为初值，台账请自行填写。本周期 桥梁工作台 没有你的提交。',
  ].join('\n\n'));
});

test('the shared model sorts by share, commits and input order without losing pins', () => {
  const input = {
    since: '2026-11-30', until: '2026-12-04',
    projects: ['B', 'D', 'C', 'A'].map((name, i) => ({ name, commits: [2, 3, 3, 1][i], items: ['  完成\n 调整  '] })),
    percentages: { A: 40, B: 20, C: 20, D: 20 },
    partial_warning: ' 仓库读取失败 ',
  };
  const model = prepareReportModel(input);
  assert.deepEqual(model.projects.map(p => p.name), ['A', 'D', 'C', 'B']);
  assert.deepEqual(model.projects[0], { name: 'A', commits: 1, percentage: 40, items: ['完成 调整'] });
  assert.equal(model.totalCommits, 9);
  assert.equal(model.warning, '仓库读取失败');
  assert.equal(renderReport(model), renderReport(input));
  assert.equal(input.projects[0].name, 'B');
});

test('pinned shares and warnings travel into the rendered text', () => {
  const report = renderReport({
    since: '2026-11-30',
    until: '2026-12-04',
    projects: [{ name: 'A', commits: 2, items: ['做完 A'] }, { name: 'B', commits: 1, items: ['做完 B'] }],
    percentages: { A: 80, B: 20 },
    partial_warning: 'buildo/xbuilder-service 读取失败',
  });
  assert.match(report, /^\[A\]（2 个提交 · 80%）/u);
  assert.match(report, /占比按你的指定比例分配/u);
  assert.match(report, /buildo\/xbuilder-service 读取失败/u);
});

test('an empty period says so instead of inventing work', () => {
  assert.equal(renderReport({ since: '2026-11-30', until: '2026-12-04', projects: [] }),
    '统计周期 2026-11-30 ～ 2026-12-04。本周期未查询到你的 GitLab 提交。');
  assert.equal(
    renderReport({ since: '2026-11-30', until: '2026-12-04', projects: [], partial_warning: '部分仓库读取失败' }),
    '统计周期 2026-11-30 ～ 2026-12-04。部分仓库读取失败，不能据此认定本周期没有提交。',
  );
});

test('the report rejects data a human would have to fix by hand', () => {
  const base = { since: '2026-11-30', until: '2026-12-04' };
  assert.throws(() => renderReport({ ...base, projects: [{ name: 'A', commits: 1, items: ['x'] }, { name: 'A', commits: 2, items: ['y'] }] }), /重复/u);
  assert.throws(() => renderReport({ ...base, projects: [{ name: 'A', commits: 1, items: [] }] }), /工作条目/u);
  assert.throws(() => renderReport({ ...base, projects: [{ name: 'A', commits: 1.5, items: ['x'] }] }), /非负整数/u);
  assert.throws(() => renderReport({ since: '2026-12-04', until: '2026-11-30', projects: [] }), RangeError);
  assert.throws(() => renderReport({ since: 'nope', until: '2026-12-04', projects: [] }), RangeError);
});

test('decimal numbering is continuous past twenty items', () => {
  const items = Array.from({ length: 21 }, (_, index) => `条目 ${index + 1}`);
  const report = renderReport({ since: '2026-11-30', until: '2026-12-04', projects: [{ name: 'A', commits: 21, items }] });
  assert.match(report, /19\. 条目 19\n20\. 条目 20\n21\. 条目 21/u);
});
