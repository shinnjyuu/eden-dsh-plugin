import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const defaultRuntime = fileURLToPath(new URL('../../eden/.dev/dsh/runtime.json', import.meta.url));
const runtime = JSON.parse(await readFile(process.argv[2] ?? defaultRuntime, 'utf8'));
const upstream = JSON.parse(await readFile(new URL('../third_party/dsh-doc/UPSTREAM.json', import.meta.url), 'utf8'));
assert.equal(runtime.version, upstream.version, 'staged DSH runtime version must match third_party/dsh-doc/UPSTREAM.json');
assert.ok(runtime.cli, 'missing staged DSH cli path');
const toolsLib = new URL('../../../packages/core/tools/lib/types/', pathToFileURL(resolve(runtime.cli)));
const { assertObjectJsonSchema } = await import(new URL('json-schema.js', toolsLib));
const { projectToolSchema } = await import(new URL('schema.js', toolsLib));
const { assertToolDefinition } = await import(new URL('entries.js', toolsLib));
let count = 0;
const issues = [];
for (const plugin of ['zentao-panel', 'jenkins-panel', 'dev-zhoubao']) {
  const { apply, Config } = await import('../plugins/' + plugin + '/index.js');
  const registered = [];
  apply({
    effect: install => install(),
    webServer: { register() {} }, skills: { register() {} }, credentials: { readRecord() {} }, approval: { request() {} },
    tools: { register(tool) { registered.push(tool); } },
  }, Config?.['~standard'].validate({}).value);
  assert.ok(registered.length, plugin);
  for (const tool of registered) {
    count++;
    try {
      assertToolDefinition(tool);
      assertObjectJsonSchema(projectToolSchema(tool, true).parameters);
    }
    catch (error) { issues.push(tool.name + ' ' + error.message); }
  }
  console.log(plugin, registered.map(tool => tool.name).join(', '));
}
console.log(count + ' tools, ' + issues.length + ' schema violations');
if (issues.length) throw new Error(issues.join('\n'));
