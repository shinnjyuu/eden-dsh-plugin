import { readFile, writeFile } from 'node:fs/promises';

const github = 'https://github.com/shinnjyuu/eden-dsh-plugin';
const githubRaw = 'https://raw.githubusercontent.com/shinnjyuu/eden-dsh-plugin/';
const gitea = 'https://gitea.shenshou.site/root/eden-dsh-plugin';
const sourceURLs = new Set([github, github + '.git']);

const index = JSON.parse(await readFile(new URL('../index.json', import.meta.url), 'utf8'));
for (const plugin of index.plugins) {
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
await writeFile(new URL('../index.gitea.json', import.meta.url), JSON.stringify(index, null, 2) + '\n');
