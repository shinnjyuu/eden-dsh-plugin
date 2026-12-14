import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { crc32, inflateRawSync } from 'node:zlib';
import { buildWeeklyXlsx, resolveExcelPath, writeWeeklyXlsx } from '../excel.js';
import { prepareReportModel, renderReport } from '../weekly.js';
import { exec, host, memoryStore } from './host.mjs';

const input = {
  since: '2026-11-30', until: '2026-12-04',
  projects: [
    { name: 'B', commits: 8, items: ['中'.repeat(38), 'a'.repeat(75)] },
    { name: 'A & <研发>', commits: 2, items: ['处理 "a" 和 \'b\'\x01', '修复预览'] },
  ],
  percentages: { B: 25 },
  inactive_projects: ['后台'],
  partial_warning: '仓库读取不全',
};
const defaultFile = '周报_2026-11-30_2026-12-04.xlsx';

async function workspace(t) {
  const cwd = await mkdtemp(join(tmpdir(), 'dev-zhoubao-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  return cwd;
}

// Walk the central directory and check each entry against its local header and payload.
function unpack(zip) {
  const end = zip.length - 22;
  assert.equal(zip.readUInt32LE(end), 0x06054b50);
  assert.equal(zip.readUInt16LE(end + 10), 6);
  let cursor = zip.readUInt32LE(end + 16);
  assert.equal(cursor + zip.readUInt32LE(end + 12), end);
  const parts = new Map();
  while (cursor < end) {
    assert.equal(zip.readUInt32LE(cursor), 0x02014b50);
    assert.equal(zip.readUInt16LE(cursor + 8), 0x0800);
    assert.equal(zip.readUInt16LE(cursor + 10), 8);
    const size = zip.readUInt32LE(cursor + 20);
    const length = zip.readUInt16LE(cursor + 28);
    const name = zip.toString('utf8', cursor + 46, cursor + 46 + length);
    const local = zip.readUInt32LE(cursor + 42);
    assert.equal(zip.readUInt32LE(local), 0x04034b50);
    assert.deepEqual(zip.subarray(local + 4, local + 30), zip.subarray(cursor + 6, cursor + 32));
    const start = local + 30 + length;
    assert.equal(zip.toString('utf8', local + 30, start), name);
    const data = inflateRawSync(zip.subarray(start, start + size));
    assert.equal(data.length, zip.readUInt32LE(cursor + 24));
    assert.equal(crc32(data), zip.readUInt32LE(cursor + 16));
    parts.set(name, data.toString('utf8'));
    cursor += 46 + length;
  }
  assert.equal(cursor, end);
  return parts;
}

test('xlsx contains six valid ZIP entries, styled multiline achievements and numeric totals', () => {
  const model = prepareReportModel(input);
  const parts = unpack(buildWeeklyXlsx(model));
  assert.deepEqual([...parts.keys()].sort(), [
    '[Content_Types].xml', '_rels/.rels', 'xl/_rels/workbook.xml.rels',
    'xl/styles.xml', 'xl/workbook.xml', 'xl/worksheets/sheet1.xml',
  ]);
  assert.match(parts.get('xl/workbook.xml'), /sheet name="开发周报"/u);
  const sheet = parts.get('xl/worksheets/sheet1.xml');
  assert.match(sheet, /ySplit="2" topLeftCell="A3".*state="frozen"/u);
  assert.match(sheet, /orientation="landscape" fitToWidth="1" fitToHeight="0"/u);
  assert.match(sheet, /mergeCell ref="A1:D1".*mergeCell ref="A6:D6"/u);
  assert.ok(sheet.includes('开发周报（2026-11-30 ～ 2026-12-04）'));
  for (const title of ['项目', '提交数', '占比', '本周主要成果']) assert.ok(sheet.includes('>' + title + '</t>'));
  assert.ok(sheet.includes('A &amp; &lt;研发&gt;'));
  assert.ok(sheet.includes('1. 处理 &quot;a&quot; 和 &apos;b&apos;\n2. 修复预览'));
  assert.doesNotMatch(sheet, /\x01|<br>|&lt;br&gt;/u);
  assert.match(sheet, /<row r="3" ht="45"/u);
  assert.match(sheet, /<row r="4" ht="62"/u);
  assert.match(sheet, /<c r="B3" s="\d+"><v>2<\/v>/u);
  assert.match(sheet, /<c r="C3" s="\d+"><v>0\.75<\/v>/u);
  assert.match(sheet, /合计.*<v>10<\/v>.*<v>1<\/v>.*共 2 个活跃项目/u);
  assert.ok(sheet.includes(model.footer));
  const styles = parts.get('xl/styles.xml').match(/<cellXfs.*?>(.*?)<\/cellXfs>/su)[1].split('<xf ').slice(1);
  const style = ref => styles[sheet.match(new RegExp('r="' + ref + '"[^>]* s="(\\d+)"'))[1]];
  assert.match(style('D3'), /vertical="top" wrapText="1"/u);
  assert.match(style('A3'), /wrapText="1"/u);
  assert.match(style('A6'), /wrapText="1"/u);
  assert.match(style('B3'), /numFmtId="1"/u);
  assert.match(style('C3'), /numFmtId="9"/u);
  assert.match(style('C5'), /numFmtId="9"/u);
});

test('Excel paths stay relative to the workspace on Windows and POSIX', () => {
  const pathFor = name => resolveExcelPath(tmpdir(), input.since, input.until, name);
  assert.equal(pathFor(), join(tmpdir(), defaultFile));
  assert.equal(pathFor('周报/研发'), join(tmpdir(), '周报', '研发.xlsx'));
  assert.equal(pathFor('研发.XLSX'), join(tmpdir(), '研发.XLSX'));
  for (const name of ['', ' ', null, '../outside', 'a/../b', '..\\escape', '/root', '\\\\host\\dir', 'C:drive', 'C:\\file',
    'a\x00b', 'a<b', 'a>b', 'a:b', 'a"b', 'a|b', 'a?b', 'a*b', 'aux.xlsx', 'a/.. /file']) {
    assert.throws(() => pathFor(name), RangeError, String(name));
  }
});

test('a workspace junction cannot redirect writes to another directory', async t => {
  const root = await workspace(t);
  const cwd = join(root, 'workspace');
  const outside = join(root, 'outside');
  await mkdir(cwd);
  await mkdir(outside);
  await symlink(outside, join(cwd, 'redirect'), 'junction');
  await assert.rejects(writeWeeklyXlsx(input, { cwd, filename: 'redirect/new/report' }), /超出工作区/u);
  assert.deepEqual(await readdir(outside), []);
});

test('weekly_render writes the shared model in a local workspace and reports its byte count', async t => {
  const cwd = await workspace(t);
  const tool = host(memoryStore()).tools.get('weekly_render');
  const rendered = await tool.execute(input, { ...exec(), cwd });
  const data = await readFile(join(cwd, defaultFile));
  assert.deepEqual(rendered, {
    report: renderReport(input), excelPath: join(cwd, defaultFile), excelFilename: defaultFile, excelBytes: data.length,
  });
  assert.deepEqual(data, buildWeeklyXlsx(prepareReportModel(input)));
  const custom = await tool.execute({ ...input, excel_filename: '归档/本周' }, { cwd, host: 'local' });
  assert.equal(custom.excelPath, join(cwd, '归档', '本周.xlsx'));
  assert.deepEqual(await readFile(custom.excelPath), data);
  await assert.rejects(tool.execute({ ...input, excel_filename: '../outside' }, { cwd }), { code: 'bad-request' });
});

test('weekly_render skips missing or remote workspaces, opt-outs and empty periods', async t => {
  const cwd = await workspace(t);
  const tool = host(memoryStore()).tools.get('weekly_render');
  for (const context of [undefined, exec(), { cwd, host: { id: 'remote' } }]) {
    const result = await tool.execute(input, context);
    assert.equal(result.report, renderReport(input));
    assert.equal(result.excelPath, null);
    assert.ok(result.excelSkippedReason);
  }
  for (const args of [{ ...input, export_excel: false }, { ...input, projects: [] }]) {
    assert.deepEqual(await tool.execute(args, { cwd }), { report: renderReport(args), excelPath: null });
  }
  assert.deepEqual(await readdir(cwd), []);
});

test('standalone CLI writes explicit and default destinations', async t => {
  const cwd = await workspace(t);
  const script = fileURLToPath(new URL('../excel.js', import.meta.url));
  const source = join(cwd, 'input.json');
  await writeFile(source, JSON.stringify(input));
  for (const output of [join(cwd, '成果.xlsx'), undefined]) {
    const args = output ? [script, source, output] : [script, source];
    const { stdout } = await promisify(execFile)(process.execPath, args, { cwd, timeout: 10000 });
    const path = output ?? join(cwd, defaultFile);
    const data = await readFile(path);
    assert.ok(stdout.includes(path));
    assert.ok(stdout.includes(String(data.length)));
    assert.deepEqual(data, buildWeeklyXlsx(prepareReportModel(input)));
  }
});
