import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const registry = 'https://eden.qhpark.org.cn/plugins/npm/';
const [tag, output] = process.argv.slice(2);
const panelRelease = /^plugins-(zentao-panel|jenkins-panel)-v(\d+\.\d+\.\d+)$/.exec(tag ?? '');
assert.ok(output && (tag === 'plugins-bootstrap-v1' || panelRelease),
  'Usage: node scripts/package-eden-release.mjs <plugin release tag> <output directory>');

const directories = panelRelease ? [panelRelease[1]] : ['zentao-panel', 'jenkins-panel'];
const destination = resolve(output);
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const publishTimestamp = Number(execFileSync('git', ['show', '-s', '--format=%ct', commit], { cwd: root, encoding: 'utf8' }));
const npm = process.platform === 'win32' ? process.execPath : 'npm';
const npmArgs = process.platform === 'win32' ? [join(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js')] : [];
const readJson = path => JSON.parse(readFileSync(path, 'utf8'));

execFileSync(process.execPath, ['scripts/build-panel-clients.mjs', '--check'], { cwd: root, stdio: 'inherit' });
mkdirSync(destination);
const staging = mkdtempSync(join(tmpdir(), 'eden-plugin-pack-'));
try {
  const plugins = [];
  for (const directory of directories) {
    const source = join(root, 'plugins', directory);
    const packageDirectory = join(staging, directory);
    cpSync(source, packageDirectory, { recursive: true });
    const manifestPath = join(packageDirectory, 'package.json');
    const manifest = readJson(manifestPath);
    assert.equal(manifest.name, '@local/' + directory);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
    if (panelRelease) assert.equal(manifest.version, panelRelease[2], 'Release tag must match package version');
    assert.ok(manifest.dsh?.bundle?.patch && manifest.engines?.dsh && manifest.author);
    for (const field of ['dependencies', 'optionalDependencies', 'peerDependencies']) {
      assert.equal(Object.keys(manifest[field] ?? {}).length, 0, directory + ' must install from the Eden library alone');
    }

    execFileSync(npm, [...npmArgs, 'test'], { cwd: source, stdio: 'inherit' });
    manifest.publishConfig = { ...manifest.publishConfig, registry };
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
    cpSync(join(root, 'LICENSE'), join(packageDirectory, 'LICENSE'), { force: false });

    const packageOutput = join(destination, directory);
    mkdirSync(packageOutput);
    const [packed] = JSON.parse(execFileSync(npm,
      [...npmArgs, 'pack', '--json', '--ignore-scripts', '--pack-destination', packageOutput],
      { cwd: packageDirectory, encoding: 'utf8' }));
    assert.equal(packed.name, manifest.name);
    assert.equal(packed.version, manifest.version);
    const files = new Set(packed.files.map(file => file.path));
    for (const file of [manifest.exports['.'], manifest.exports['./client'], manifest.dsh.bundle.patch, './icon.png',
      './locale/zh.json', './locale/en.json', './ICON-NOTICE.md', './LICENSE']) {
      assert.ok(files.has(file.replace(/^\.\//, '')), directory + ' is missing ' + file);
    }
    cpSync(join(source, 'icon.png'), join(packageOutput, 'icon.png'));
    const languages = Object.fromEntries(['zh', 'en'].map(language =>
      [language, readJson(join(source, 'locale', language + '.json')).meta]));
    plugins.push({
      directory, manifest, publishTimestamp, filename: packed.filename,
      integrity: packed.integrity, shasum: packed.shasum,
      title: { zh: languages.zh.title, en: languages.en.title },
      description: { zh: languages.zh.description, en: languages.en.description },
    });
  }
  writeFileSync(join(destination, 'release.json'), JSON.stringify({ commit, plugins }, null, 2) + '\n');
} finally {
  rmSync(staging, { recursive: true, force: true });
}
