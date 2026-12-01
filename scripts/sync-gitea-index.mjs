import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const github = 'https://github.com/shinnjyuu/eden-dsh-plugin';
const githubRaw = 'https://raw.githubusercontent.com/shinnjyuu/eden-dsh-plugin/';
const gitea = 'https://gitea.shenshou.site/root/eden-dsh-plugin';
const sourceURLs = new Set([github, github + '.git']);

const indexPath = new URL('index.json', root);
const index = JSON.parse(await readFile(indexPath, 'utf8'));
const args = process.argv.slice(2);
if (args.length) {
  const [mode, directoryName, commit] = args;
  assert.ok(mode === '--pin' && args.length === 3 && /^[a-f0-9]{40}$/.test(commit),
    'Usage: node scripts/sync-gitea-index.mjs [--pin <plugin-directory-name> <full-commit-sha>]');
  const directory = 'plugins/' + directoryName;
  assert.ok(/^[a-z0-9-]+$/.test(directoryName), 'Invalid plugin directory name');
  const entry = index.plugins.find(plugin => plugin.repository?.directory === directory && sourceURLs.has(plugin.repository.url));
  assert.ok(entry, 'Plugin is outside the Eden repository or absent from the index');
  const git = arguments_ => execFileSync('git', arguments_, { cwd: root, windowsHide: true });
  const file = path => git(['show', commit + ':' + directory + '/' + path]);
  const manifest = JSON.parse(file('package.json'));
  assert.equal(manifest.name, entry.name, 'The pinned commit has the wrong package name');
  const previous = entry.versions[0];
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/, 'The package must use a stable version');
  if (previous.source.commit !== commit) {
    const older = previous.version.split('.').map(Number);
    const next = manifest.version.split('.').map(Number);
    const firstChange = next.findIndex((number, index) => number !== older[index]);
    assert.ok(firstChange >= 0 && next[firstChange] > older[firstChange], 'A new source commit requires a greater plugin version');
  }
  assert.ok(typeof manifest.engines?.dsh === 'string' && manifest.engines.dsh.trim(), 'The package must declare its DSH compatibility');
  assert.ok(typeof manifest.author === 'string' && manifest.author.trim(), 'The manifest must name an author');
  assert.equal(manifest.exports['./icon'], './icon.png');
  assert.equal(manifest.exports['./package.json'], './package.json');
  assert.equal(manifest.exports['./locale/*.json'], './locale/*.json');
  const packedClient = manifest.exports['./client'].slice(2);
  for (const path of [packedClient, 'icon.png', 'locale/en.json', 'locale/zh.json', 'ICON-NOTICE.md']) {
    assert.ok(manifest.files.includes(path), path + ' is missing from the package files');
    assert.ok(file(path).length > 0, path + ' is empty');
  }
  const localized = field => Object.fromEntries(['zh', 'en'].map(locale => {
    const value = JSON.parse(file('locale/' + locale + '.json')).meta?.[field];
    assert.ok(typeof value === 'string' && value.trim(), locale + ' locale must define meta.' + field);
    return [locale, value];
  }));
  entry.title = localized('title');
  entry.description = localized('description');
  entry.author = manifest.author;
  entry.icon = githubRaw + commit + '/' + directory + '/icon.png';
  entry.versions = [{
    version: manifest.version,
    publishTimestamp: Number(git(['show', '-s', '--format=%ct', commit]).toString().trim()),
    engines: { dsh: manifest.engines.dsh },
    source: { type: 'git', url: github, commit, path: directory },
  }];
  await writeFile(indexPath, JSON.stringify(index, null, 2) + '\n');
}

const mirror = structuredClone(index);
for (const plugin of mirror.plugins) {
  if (plugin.icon?.startsWith(githubRaw)) {
    plugin.icon = gitea + '/raw/commit/' + plugin.icon.slice(githubRaw.length);
  }
  if (sourceURLs.has(plugin.repository?.url)) {
    plugin.repository.url = gitea;
  }
  for (const { source } of plugin.versions) {
    if (source.type === 'git' && sourceURLs.has(source.url)) {
      source.url = gitea;
    }
  }
}
await writeFile(new URL('index.gitea.json', root), JSON.stringify(mirror, null, 2) + '\n');
