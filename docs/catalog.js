const repository = new URL("https://github.com/shinnjyuu/eden-dsh-plugin");
const indexUrl = new URL("https://raw.githubusercontent.com/shinnjyuu/eden-dsh-plugin/main/index.json");

const catalog = document.querySelector("#catalog");
const template = document.querySelector("#plugin-template");
const statusPanel = document.querySelector("#status");
const statusMessage = document.querySelector("#status-message");
const retry = document.querySelector("#retry");

function webUrl(value) {
  if (typeof value !== "string" || !URL.canParse(value)) return undefined;
  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return undefined;
  return url;
}

function repoUrl(value) {
  if (typeof value !== "string") return undefined;
  const url = webUrl(value.replace(/^git\+/, ""));
  if (url) url.pathname = url.pathname.replace(/\/+$/, "").replace(/\.git$/i, "");
  return url;
}

function isOwnRepository(url) {
  return url?.hostname === repository.hostname && url.pathname.toLowerCase() === repository.pathname;
}

function localized(value, fallback) {
  return typeof value === "string" ? value : value?.zh ?? value?.["zh-cn"] ?? value?.en ?? fallback;
}

function pluginLocation(plugin) {
  const gitSource = plugin.versions.find(({ source }) => source?.type === "git")?.source;
  const gitRepo = repoUrl(gitSource?.url);
  const repo = repoUrl(plugin.repository?.url) ?? gitRepo;
  const maintained = isOwnRepository(repo);
  if (maintained) {
    const directory = plugin.repository?.directory ?? (isOwnRepository(gitRepo) ? gitSource.path : undefined);
    const path = directory?.split("/").map(encodeURIComponent).join("/");
    return { maintained, url: path ? repository.href + "/tree/main/" + path : repository.href };
  }

  const npmSource = plugin.versions.find(({ source }) => source?.type === "npm")?.source;
  const registry = webUrl(npmSource?.registry);
  const packageUrl = registry && registry.hostname !== "registry.npmjs.org"
    ? registry.href.replace(/\/?$/, "/") + encodeURIComponent(plugin.name)
    : "https://www.npmjs.com/package/" + plugin.name;
  return {
    maintained,
    url: repo?.href ?? webUrl(plugin.homepage)?.href ?? (npmSource ? packageUrl : undefined),
  };
}

function pluginCard(plugin, url) {
  const card = template.content.firstElementChild.cloneNode(true);
  const link = card.querySelector(".plugin-link");
  link.textContent = localized(plugin.title, plugin.name);
  if (url) link.href = url;
  card.querySelector(".package").textContent = plugin.name;

  const description = card.querySelector(".description");
  description.textContent = localized(plugin.description, "");
  description.hidden = !description.textContent;

  const versions = card.querySelector(".versions");
  versions.textContent = plugin.versions.map(({ version }) => version).join(" · ");
  versions.setAttribute("aria-label", "收录版本 " + versions.textContent);
  versions.hidden = !versions.textContent;

  return card;
}

function renderGroup(id, cards) {
  document.querySelector("#" + id).replaceChildren(...cards);
  document.querySelector("#" + id + "-empty").hidden = cards.length > 0;
}

async function loadCatalog() {
  catalog.hidden = true;
  statusPanel.hidden = false;
  statusMessage.textContent = "正在读取插件目录…";
  retry.hidden = true;

  try {
    const request = new URL(indexUrl);
    request.searchParams.set("t", Date.now());
    const response = await fetch(request, { cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("Index request failed");
    const index = await response.json();
    if (index.format !== 1 || !Array.isArray(index.plugins)) throw new Error("Invalid plugin index");

    const groups = { maintained: [], external: [] };
    for (const plugin of index.plugins) {
      const { maintained, url } = pluginLocation(plugin);
      groups[maintained ? "maintained" : "external"].push(pluginCard(plugin, url));
    }
    renderGroup("maintained", groups.maintained);
    renderGroup("external", groups.external);
    catalog.hidden = false;
    statusPanel.hidden = true;
  } catch {
    statusMessage.textContent = "暂时无法读取插件目录，请重试。";
    retry.hidden = false;
  }
}

retry.addEventListener("click", loadCatalog);
loadCatalog();
