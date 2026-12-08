import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const defaultRuntime = fileURLToPath(new URL('../../eden/.dev/dsh/runtime.json', import.meta.url));
const runtime = JSON.parse(await readFile(process.argv[2] ?? defaultRuntime, 'utf8'));
assert.equal(runtime.version, '0.2.3-alpha.4');
const lib = new URL('../../../packages/core/tools/lib/types/', pathToFileURL(resolve(runtime.cli)));
const { assertObjectJsonSchema } = await import(new URL('json-schema.js', lib));
const { projectToolSchema } = await import(new URL('schema.js', lib));
const { assertToolDefinition } = await import(new URL('entries.js', lib));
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
