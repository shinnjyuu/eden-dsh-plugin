import { defineTool } from '@deepseek-ai/dsh-tools';
import Schema from '@deepseek-ai/schemastery';
import { clamp, searchSkills } from './api.js';
import { CATEGORY_KEYS, categoryLabel, parseCategory } from './categories.js';
import { assignConfig, readOverlay, sanitizeSortBy, withDefaults } from './config-store.js';
import { installedSlugs, listInstalled } from './install.js';
import { handleApi } from './local-api.js';
export const name = 'skillhub';
export const inject = ['tools'];
export const Config = Schema.object({
    apiBase: Schema.string().default('https://api.skillhub.cn').description('SkillHub API'),
    webBase: Schema.string().default('https://skillhub.cn').description('技能主页'),
    skillsDir: Schema.string().description('安装目录，默认 $DSH_HOME/skills'),
    timeoutMs: Schema.number().default(20000).description('上游请求超时（毫秒）'),
    userAgent: Schema.string().default('Mozilla/5.0 (compatible; skillhub/0.1)').description('请求 UA'),
    maxResults: Schema.number().default(12).description('搜索结果上限'),
    sortBy: Schema.union(['score', 'downloads', 'stars', 'installs', 'updated_at']).default('score').description('默认排序'),
});
export function apply(ctx, config) {
    const cfg = withDefaults(config);
    assignConfig(cfg, readOverlay());
    ctx.tools.register(defineTool({
        name: 'skillhub_search',
        description: 'Search SkillHub and show clickable skill cards. ALWAYS call this instead of web_search, skill-catalog, load_skill, or bash when the user wants to find/recommend/browse skills. Call EXACTLY ONCE per user message. You extract the search topic: pass a real keyword (PDF, 周报), not the user\'s whole sentence. Omit query to browse popular skills. For 还有吗, reuse the previous query with offset = cards already shown. After cards appear, reply with AT MOST one short sentence.',
        parameters: {
            query: { type: 'string', description: 'Main keyword, e.g. PDF or 周报. Optional when category is set.' },
            queries: {
                type: 'array',
                items: { type: 'string' },
                description: 'Optional extra keywords/synonyms for this SAME call. Merged into one card group. Do not make extra skillhub_search calls.',
            },
            category: {
                type: 'string',
                description: `Optional first-level category: ${CATEGORY_KEYS.join(', ')}`,
            },
            sortBy: { type: 'string', description: 'score, downloads, stars, installs, updated_at. Default score.' },
            limit: { type: 'number', description: 'Cards in this batch. Default from config.' },
            offset: { type: 'number', description: 'Skip this many already-shown cards when the user wants more.' },
        },
        output: {
            schema: { type: 'object', additionalProperties: true },
            render: (_args, value) => [{ type: 'text', text: renderSearch(value) }],
            presentationMeta: (_args, value) => ({ kind: 'skillhub-search', ...value }),
        },
        presentCall: (args) => ({
            card: 'generic',
            title: `SkillHub · ${String(args.query || args.category || '浏览')}`,
            kind: 'search',
            content: [],
        }),
        presentResult: (_args, { isError, meta }) => ({
            card: 'generic',
            title: isError ? 'SkillHub 搜索失败' : `SkillHub · ${meta?.items?.length ?? 0} 条`,
            content: [],
        }),
        timeoutMs: cfg.timeoutMs + 5000,
        async execute(args, exec) {
            const query = String(args.query || '').trim();
            const category = parseCategory(args.category);
            const installed = await installedSlugs(cfg.skillsDir);
            const explicit = Number(args.limit);
            const limit = Number.isFinite(explicit) && explicit > 0 ? clamp(explicit, 1, 80) : cfg.maxResults;
            const offset = Math.max(0, Math.floor(Number(args.offset) || 0));
            const sortBy = sanitizeSortBy(args.sortBy, query ? cfg.sortBy : 'downloads');
            return cloneJson(await searchSkills(query, {
                cfg,
                queries: args.queries,
                category,
                sortBy,
                limit,
                offset,
                installed,
                signal: exec.signal,
            }));
        },
    }));
    ctx.tools.register(defineTool({
        name: 'skillhub_list',
        description: 'List skills already installed in the SkillHub plugin skills directory. Use when the user asks what skills are installed or to manage local skills.',
        parameters: {},
        output: {
            schema: { type: 'object', additionalProperties: true },
            render: (_args, value) => [{ type: 'text', text: renderList(value) }],
            presentationMeta: (_args, value) => ({ kind: 'skillhub-list', ...value }),
        },
        presentCall: () => ({ card: 'generic', title: '已装技能', kind: 'search', content: [] }),
        presentResult: (_args, { isError, meta }) => ({
            card: 'generic',
            title: isError ? '列出失败' : `已装 · ${meta?.items?.length ?? 0} 个`,
            content: [],
        }),
        async execute() {
            const items = await listInstalled(cfg.skillsDir);
            return cloneJson({ skillsDir: cfg.skillsDir, items });
        },
    }));
    ctx.inject(['systemPrompt'], (c) => {
        const prompt = c.systemPrompt;
        prompt.section({
            name: 'tool:skillhub',
            order: 210,
            text: [
                'Finding / recommending / browsing Agent Skills or SkillHub skills: you MUST call skillhub_search. Never web_search, skill-catalog, load_skill, bash, or SKILL.md dump. Never print skillhub install, curl, or sh -c.',
                'You decide the keyword. Extract a real topic from the user; do not paste their whole sentence as query. No topic / just 好玩 有趣 推荐 → omit query to browse. 还有吗 → same previous query + offset. One call per user message.',
                'Do not say 点卡片查看 unless skillhub_search has already returned cards in this turn.',
                'After cards appear, reply with AT MOST one short sentence. Do NOT list skills or write essays.',
                'People can install a displayed skill from its detail card or the SkillHub panel.',
                `Categories: ${CATEGORY_KEYS.map((k) => `${k}=${categoryLabel(k)}`).join(', ')}.`,
                'Use skillhub_list to list installed skills.',
            ].join(' '),
        });
    });
    ctx.inject(['webServer'], (c) => {
        const server = c.webServer;
        c.effect(() => server.register({ kind: 'exact', path: '/skillhub', auth: 'required', handler: (req, res) => handleApi(req, res, cfg) }), 'skillhub-api');
    });
    // 插件配置页按 Host settings 命名空间分发 settings.plugin.item。
    // 不登记 skillhub 的话，客户端卡片永远不会被 dispatch。
    ctx.inject(['settings'], (c) => {
        const settings = c.settings;
        settings.register('skillhub', Config, { base: config });
    });
}
function cloneJson(value) {
    return JSON.parse(JSON.stringify(value));
}
export function renderSearch(result) {
    if (!result.items?.length)
        return '没有找到相关技能。对用户只说一句：没找到，可以换个词再搜。不要写长文。';
    const lines = result.items.map((it, i) => `${i + 1}. ${it.name}${it.installed ? '（已安装）' : ''} · ${it.slug}`);
    const start = result.offset || 0;
    const shown = start + result.items.length;
    const more = result.hasMore
        ? `用户若问还有吗，立刻再调用 skillhub_search 一次，query 仍为「${result.query}」，offset=${shown}。`
        : '已经全部列出。';
    const note = result.fallback ? '本次是热门浏览（原关键词没有结果或没有更多）。' : '';
    return [
        `卡片已展示 ${result.items.length} 条（内部序号，禁止复述给用户）：`,
        lines.join('\n'),
        `${note}对用户最多回一句短话。禁止清单和长文。不要再调用 skillhub_search。${more}`,
    ].join('\n');
}
export function renderList(result) {
    if (!result.items?.length)
        return `还没有安装技能。目录：${result.skillsDir}`;
    const lines = result.items.map((it, i) => `${i + 1}. ${it.name} (${it.slug})${it.version ? ` v${it.version}` : ''}`);
    return `已安装 ${result.items.length} 个技能（${result.skillsDir}）：\n${lines.join('\n')}`;
}
