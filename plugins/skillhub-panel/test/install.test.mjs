import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { installSkill, safeRelPath, uninstallSkill } from '../lib/install.js';

test('installing a skill without YAML frontmatter keeps the existing copy', async (t) => {
  const skillsDir = await mkdtemp(join(tmpdir(), 'eden-skillhub-'));
  t.after(() => rm(skillsDir, { recursive: true, force: true }));

  const cfg = { apiBase: 'https://api.skillhub.cn', skillsDir };
  const skill = '---\r\nname: demo\r\ndescription: A sample skill\r\n---\r\n# Demo\r\n';
  const { path } = await installSkill('demo', cfg, skillDownload(skill));
  await assert.rejects(installSkill('demo', cfg, skillDownload('# Missing frontmatter')), /缺少 Work 所需的 YAML 头/);
  assert.equal(await readFile(join(path, 'SKILL.md'), 'utf8'), skill);

  await uninstallSkill('demo', skillsDir);
  await assert.rejects(readFile(join(path, 'SKILL.md')), { code: 'ENOENT' });
});

test('only regular relative file names are accepted for archive entries', () => {
  assert.equal(safeRelPath('references/使用说明.txt'), 'references/使用说明.txt');
  for (const path of ['/SKILL.md', '../SKILL.md', 'references / note.', 'SKILL.md:description']) {
    assert.throws(() => safeRelPath(path), /不安全路径/);
  }
});

function skillDownload(markdown) {
  const name = Buffer.from('SKILL.md');
  const body = Buffer.from(markdown);
  // A single stored ZIP entry with no extra fields or data descriptor.
  const header = Buffer.alloc(30);
  header.writeUInt32LE(0x04034b50, 0);
  header.writeUInt32LE(body.length, 18);
  header.writeUInt32LE(body.length, 22);
  header.writeUInt16LE(name.length, 26);
  return { fetchBytes: async () => ({ body: Buffer.concat([header, name, body]), contentType: 'application/zip' }) };
}
