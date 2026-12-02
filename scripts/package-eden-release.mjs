import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const registry = 'https://eden.qhpark.org.cn/plugins/npm/';
const packages = {
  'zentao-panel': { directory: 'plugins/zentao-panel', name: '@local/zentao-panel', panel: true },
  'jenkins-panel': { directory: 'plugins/jenkins-panel', name: '@local/jenkins-panel', panel: true },
  'dsh-generative-ui': {
    directory: 'third_party/dsh-generative-ui', name: 'dsh-generative-ui',
    notices: ['./NOTICE'],
    runtime: {
      name: '@esm.sh/tsx', version: '1.5.3',
      integrity: 'sha512-e7lKBLOQs++KoMEyuh/eDnZ6I97iQ4ZE89Et7SpZKkUo1bsOJRJwbyfXk6zG7RBaN5vJeKIObbddgjNlRLhjPw==',
      files: ['pkg/tsx_bg.wasm', 'LICENSE'],
    },
  },
  'skillhub-panel': { directory: 'plugins/skillhub-panel', name: '@local/skillhub-panel' },
};
const [tag, output] = process.argv.slice(2);
const release = /^plugins-([a-z0-9]+(?:-[a-z0-9]+)*)-v(\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$/.exec(tag ?? '');
assert.ok(output && (tag === 'plugins-bootstrap-v1' || (release && Object.hasOwn(packages, release[1]))),
  'Usage: node scripts/package-eden-release.mjs <plugin release tag> <output directory>');

const directories = release ? [release[1]] : ['zentao-panel', 'jenkins-panel'];
const destination = resolve(output);
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const publishTimestamp = Number(execFileSync('git', ['show', '-s', '--format=%ct', commit], { cwd: root, encoding: 'utf8' }));
const npm = process.platform === 'win32' ? process.execPath : 'npm';
const npmArgs = process.platform === 'win32' ? [join(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js')] : [];
const readJson = path => JSON.parse(readFileSync(path, 'utf8'));
const entry = value => typeof value === 'string' ? value : value?.default;

function packPackage(cwd, destination, args = []) {
  const [packed] = JSON.parse(execFileSync(npm,
    [...npmArgs, 'pack', ...args, '--json', '--ignore-scripts', '--pack-destination', destination],
    { cwd, encoding: 'utf8' }));
  return packed;
}

// The browser bundle already contains its JavaScript libraries. The host loads the WASM from the same pinned TSX package.
function bundleRuntime(source, packageDirectory, staging, runtime) {
  const spec = runtime.name + '@' + runtime.version;
  const lock = readFileSync(join(source, 'bun.lock'), 'utf8');
  assert.ok(lock.includes('"' + spec + '"') && lock.includes('"' + runtime.integrity + '"'), 'Runtime must match bun.lock');
  const output = mkdtempSync(join(staging, 'runtime-'));
  const packed = packPackage(output, output, [spec, '--registry=https://registry.npmjs.org/']);
  assert.equal(packed.integrity, runtime.integrity, 'Bundled runtime checksum did not match');
  assert.equal(packed.name, runtime.name);
  assert.equal(packed.version, runtime.version);
  const moduleDirectory = join(packageDirectory, 'node_modules', runtime.name);
  mkdirSync(moduleDirectory, { recursive: true });
  execFileSync('tar', ['-xzf', join(output, packed.filename), '--strip-components', '1', '-C', moduleDirectory]);
  const manifest = readJson(join(moduleDirectory, 'package.json'));
  for (const field of ['dependencies', 'optionalDependencies', 'peerDependencies']) {
    assert.equal(Object.keys(manifest[field] ?? {}).length, 0, spec + ' must contain its own runtime');
  }
}

if (directories.some(directory => packages[directory].panel)) {
  execFileSync(process.execPath, ['scripts/build-panel-clients.mjs', '--check'], { cwd: root, stdio: 'inherit' });
}
mkdirSync(destination);
const staging = mkdtempSync(join(tmpdir(), 'eden-plugin-pack-'));
try {
  const plugins = [];
  for (const directory of directories) {
    const recipe = packages[directory];
    const source = join(root, recipe.directory);
    const packageDirectory = join(staging, directory);
    cpSync(source, packageDirectory, { recursive: true });
    const manifestPath = join(packageDirectory, 'package.json');
    const manifest = readJson(manifestPath);
    assert.equal(manifest.name, recipe.name);
    if (release) assert.equal(manifest.version, release[2], 'Release tag must match package version');
    assert.ok(manifest.dsh?.bundle?.patch && manifest.engines?.dsh && manifest.author);
    const hostEntry = entry(manifest.exports?.['.']);
    const clientEntry = entry(manifest.exports?.['./client']);
    const required = [hostEntry, clientEntry, manifest.dsh.bundle.patch, './locale/zh.json', './locale/en.json', './LICENSE'];
    assert.ok(hostEntry && clientEntry);
    if (recipe.panel || manifest.scripts?.test) {
      execFileSync(npm, [...npmArgs, 'test'], { cwd: source, stdio: 'inherit' });
    }
    if (recipe.panel) {
      cpSync(join(root, 'LICENSE'), join(packageDirectory, 'LICENSE'), { force: false });
      required.push('./icon.png', './ICON-NOTICE.md');
    } else {
      for (const file of [hostEntry, clientEntry]) {
        execFileSync(process.execPath, ['--check', join(source, file)], { stdio: 'inherit' });
      }
      required.push('./PATCHES.md', './UPSTREAM.json', ...(recipe.notices ?? []));
    }
    if (recipe.runtime) {
      bundleRuntime(source, packageDirectory, staging, recipe.runtime);
      manifest.dependencies = { [recipe.runtime.name]: recipe.runtime.version };
      manifest.bundledDependencies = [recipe.runtime.name];
      required.push(...recipe.runtime.files.map(file => `node_modules/${recipe.runtime.name}/${file}`));
    } else {
      assert.equal(Object.keys(manifest.dependencies ?? {}).length, 0, directory + ' must install from the Eden library alone');
    }
    assert.equal(Object.keys(manifest.optionalDependencies ?? {}).length, 0, directory + ' has unpackaged dependencies');

    manifest.publishConfig = { ...manifest.publishConfig, registry };
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

    const packageOutput = join(destination, directory);
    mkdirSync(packageOutput);
    const packed = packPackage(packageDirectory, packageOutput);
    assert.equal(packed.name, manifest.name);
    assert.equal(packed.version, manifest.version);
    const files = new Set(packed.files.map(file => file.path));
    for (const file of required) {
      assert.ok(files.has(file.replace(/^\.\//, '')), directory + ' is missing ' + file);
    }
    if (files.has('icon.png')) cpSync(join(source, 'icon.png'), join(packageOutput, 'icon.png'));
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
