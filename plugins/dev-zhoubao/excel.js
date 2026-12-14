import { randomUUID } from 'node:crypto';
import { mkdir, readFile, realpath, rename, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, resolve, sep, win32 } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, deflateRawSync } from 'node:zlib';
import { numberedItems, prepareReportModel } from './weekly.js';

// ZIP32, with known sizes in both headers and a fixed DOS date (1980-01-01).
function zip(parts) {
  const files = [];
  const directory = [];
  let offset = 0;
  for (const [path, xml] of Object.entries(parts)) {
    const name = Buffer.from(path);
    const data = Buffer.from(xml);
    const compressed = deflateRawSync(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8
    local.writeUInt16LE(8, 8); // DEFLATE
    local.writeUInt16LE(0x21, 12);
    local.writeUInt32LE(crc32(data), 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    files.push(local, name, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50);
    central.writeUInt16LE(20, 4);
    local.copy(central, 6, 4, 30);
    central.writeUInt32LE(offset, 42);
    directory.push(central, name);
    offset += local.length + name.length + compressed.length;
  }
  const index = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(directory.length / 2, 8);
  end.writeUInt16LE(directory.length / 2, 10);
  end.writeUInt32LE(index.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...files, index, end]);
}

const spreadsheet = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const relationships = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const packageNS = 'http://schemas.openxmlformats.org/package/2006';
const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml';
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };

function escapeXml(text) {
  return text.replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '')
    .replace(/_x[\da-f]{4}_/giu, match => '_x005F_' + match.slice(1))
    .replace(/[&<>"']/gu, char => entities[char]);
}

function font(size, bold = false, color = '0F172A') {
  return `<font>${bold ? '<b/>' : ''}<sz val="${size}"/><color rgb="FF${color}"/><name val="Microsoft YaHei"/></font>`;
}

function format(fontId, fillId, borderId, horizontal, { wrap = false, top = false, numFmtId = 0 } = {}) {
  return `<xf numFmtId="${numFmtId}" fontId="${fontId}" fillId="${fillId}" borderId="${borderId}" xfId="0"
    applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1" applyNumberFormat="1">
    <alignment horizontal="${horizontal}" vertical="${top ? 'top' : 'center'}"${wrap ? ' wrapText="1"' : ''}/>
  </xf>`;
}

// Built-in number formats 1 and 9 are "0" and "0%".
const formats = {
  normal: '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>',
  title: format(1, 2, 0, 'center'),
  header: format(2, 3, 1, 'center'),
  headerLeft: format(2, 3, 1, 'left'),
  project: format(2, 0, 1, 'left', { wrap: true }),
  commits: format(0, 0, 1, 'center', { numFmtId: 1 }),
  share: format(0, 0, 1, 'center', { numFmtId: 9 }),
  items: format(3, 0, 1, 'left', { wrap: true, top: true }),
  total: format(2, 4, 1, 'left'),
  totalCommits: format(2, 4, 1, 'center', { numFmtId: 1 }),
  totalShare: format(2, 4, 1, 'center', { numFmtId: 9 }),
  note: format(4, 0, 0, 'left', { wrap: true }),
};
const styleIds = Object.fromEntries(Object.keys(formats).map((key, index) => [key, index]));
const styles = `<styleSheet xmlns="${spreadsheet}">
  <fonts count="5">${font(11)}${font(14, true)}${font(11, true)}${font(10.5)}${font(9.5, false, '64748B')}</fonts>
  <fills count="5">
    <fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
    ${['F1F5F9', 'E2E8F0', 'F8FAFC'].map(color =>
      `<fill><patternFill patternType="solid"><fgColor rgb="FF${color}"/><bgColor indexed="64"/></patternFill></fill>`).join('')}
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>${['left', 'right', 'top', 'bottom'].map(side =>
      `<${side} style="thin"><color rgb="FFCBD5E1"/></${side}>`).join('')}<diagonal/></border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="${Object.keys(formats).length}">${Object.values(formats).join('')}</cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

function row(number, height, cells) {
  const content = cells.map(([value, style], index) => {
    const ref = 'ABCD'[index] + number;
    const id = styleIds[style];
    return typeof value === 'number'
      ? `<c r="${ref}" s="${id}"><v>${value}</v></c>`
      : `<c r="${ref}" t="inlineStr" s="${id}"><is><t xml:space="preserve">${escapeXml(value)}</t></is></c>`;
  });
  return `<row r="${number}" ht="${height}" customHeight="1">${content.join('')}</row>`;
}

function rowHeight(text, width) {
  let lines = 0;
  for (const line of text.split('\n')) {
    let length = 0;
    for (const char of line) length += char.codePointAt(0) < 128 ? 1 : 2;
    lines += Math.max(1, Math.ceil(length / width));
  }
  return Math.max(28, Math.ceil(lines * 16.5 + 12));
}

function worksheet({ since, until, projects, totalCommits, footer }) {
  const rows = [
    row(1, 30, [[`开发周报（${since} ～ ${until}）`, 'title']]),
    row(2, 24, [['项目', 'header'], ['提交数', 'header'], ['占比', 'header'], ['本周主要成果', 'headerLeft']]),
  ];
  for (const project of projects) {
    const items = numberedItems(project.items);
    rows.push(row(rows.length + 1, rowHeight(items, 78), [
      [project.name, 'project'], [project.commits, 'commits'], [project.percentage / 100, 'share'], [items, 'items'],
    ]));
  }
  rows.push(row(rows.length + 1, 24, [
    ['合计', 'total'], [totalCommits, 'totalCommits'], [1, 'totalShare'], [`共 ${projects.length} 个活跃项目`, 'total'],
  ]));
  const last = rows.length + 1;
  rows.push(row(last, rowHeight(footer, 120), [[footer, 'note']]));
  return `<worksheet xmlns="${spreadsheet}">
    <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
    <dimension ref="A1:D${last}"/>
    <sheetViews><sheetView workbookViewId="0">
      <pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/>
      <selection pane="bottomLeft" activeCell="A3" sqref="A3"/>
    </sheetView></sheetViews>
    <sheetFormatPr defaultRowHeight="15"/>
    <cols>${[24, 10, 10, 88].map((width, i) =>
      `<col min="${i + 1}" max="${i + 1}" width="${width}" customWidth="1"/>`).join('')}</cols>
    <sheetData>${rows.join('\n')}</sheetData>
    <mergeCells count="2"><mergeCell ref="A1:D1"/><mergeCell ref="A${last}:D${last}"/></mergeCells>
    <pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>
  </worksheet>`;
}

export function buildWeeklyXlsx(model) {
  return zip({
    '[Content_Types].xml': `<Types xmlns="${packageNS}/content-types">
      <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
      <Default Extension="xml" ContentType="application/xml"/>
      <Override PartName="/xl/workbook.xml" ContentType="${mime}.sheet.main+xml"/>
      <Override PartName="/xl/styles.xml" ContentType="${mime}.styles+xml"/>
      <Override PartName="/xl/worksheets/sheet1.xml" ContentType="${mime}.worksheet+xml"/>
    </Types>`,
    '_rels/.rels': `<Relationships xmlns="${packageNS}/relationships">
      <Relationship Id="rId1" Type="${relationships}/officeDocument" Target="xl/workbook.xml"/>
    </Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${spreadsheet}" xmlns:r="${relationships}">
      <sheets><sheet name="开发周报" sheetId="1" r:id="rId1"/></sheets>
    </workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${packageNS}/relationships">
      <Relationship Id="rId1" Type="${relationships}/worksheet" Target="worksheets/sheet1.xml"/>
      <Relationship Id="rId2" Type="${relationships}/styles" Target="styles.xml"/>
    </Relationships>`,
    'xl/styles.xml': styles,
    'xl/worksheets/sheet1.xml': worksheet(model),
  });
}

function assertWithin(root, path) {
  const rel = relative(root, path);
  if (isAbsolute(rel) || rel === '..' || rel.startsWith('..' + sep)) {
    throw new RangeError('Excel 文件路径不能超出工作区');
  }
}

export function resolveExcelPath(cwd, since, until, filename = `周报_${since}_${until}.xlsx`) {
  if (typeof cwd !== 'string' || !cwd.trim()) throw new RangeError('缺少工作区目录');
  if (typeof filename !== 'string' || !filename.trim() || win32.isAbsolute(filename)
    || /[\x00-\x1f<>:"|?*]/u.test(filename)) {
    throw new RangeError('Excel 文件名必须是工作区内的有效相对路径');
  }
  const parts = filename.split(/[\\/]/u);
  if (parts.at(-1) === '.' || parts.some(part => !part || part === '..' || (part !== '.' && /[. ]$/u.test(part))
    || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu.test(part))) {
    throw new RangeError('Excel 文件名含有无效路径或保留名称');
  }
  if (!/\.xlsx$/iu.test(filename)) parts[parts.length - 1] += '.xlsx';
  const path = resolve(cwd, ...parts);
  assertWithin(cwd, path);
  return path;
}

// Check each existing ancestor before creating the next directory, including
// Windows junctions. Replace the destination without following file symlinks.
async function outputDirectory(cwd, path) {
  const root = await realpath(cwd);
  let dir = root;
  const subdir = relative(cwd, dirname(path));
  if (subdir) {
    for (const part of subdir.split(sep)) {
      dir = join(dir, part);
      await mkdir(dir, { recursive: true });
      dir = await realpath(dir);
      assertWithin(root, dir);
    }
  }
  return dir;
}

export async function writeWeeklyXlsx(input, { cwd, filename }) {
  const model = prepareReportModel(input);
  const excelPath = resolveExcelPath(cwd, model.since, model.until, filename);
  const excelFilename = basename(excelPath);
  const data = buildWeeklyXlsx(model);
  const dir = await outputDirectory(cwd, excelPath);
  const temp = join(dir, `.zhoubao-${randomUUID()}.tmp`);
  try {
    await writeFile(temp, data, { flag: 'wx' });
    await rename(temp, join(dir, excelFilename));
  } finally {
    await rm(temp, { force: true });
  }
  return { excelPath, excelFilename, excelBytes: data.length };
}

async function main() {
  const [source, output] = process.argv.slice(2);
  if (!source || process.argv.length > 4) throw new Error('用法：node excel.js <input.json> [output.xlsx]');
  const input = JSON.parse((await readFile(source, 'utf8')).replace(/^\uFEFF/u, ''));
  // A CLI caller can explicitly select a destination outside the current directory.
  const options = output && isAbsolute(output)
    ? { cwd: dirname(output), filename: basename(output) }
    : { cwd: process.cwd(), filename: output };
  const { excelPath, excelBytes } = await writeWeeklyXlsx(input, options);
  console.log(`${excelPath} (${excelBytes} bytes)`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
