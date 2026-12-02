import { clamp, fetchSkillCard, parseSlug, searchSkills } from './api.js';
import { parseCategory } from './categories.js';
import { assignConfig, publicConfig, sanitizePatch, sanitizeSortBy, writeOverlay } from './config-store.js';
import { installSkill, installedSlugs, listInstalled, uninstallSkill } from './install.js';
import { fetchEvalScore, fetchSkillTab } from './skill-detail.js';
export async function handleApi(req, res, cfg) {
    try {
        const url = new URL(req.url || '/', 'http://127.0.0.1');
        const body = req.method === 'POST' ? await readBody(req) : {};
        const method = String(body.method || url.searchParams.get('method') || 'search');
        if (method === 'install' || method === 'uninstall' || (method === 'config' && body.save)) {
            const contentType = req.headers['content-type']?.split(';', 1)[0].trim();
            if (req.method !== 'POST' || contentType !== 'application/json') {
                res.setHeader('allow', 'POST');
                return sendJson(res, 405, { ok: false, error: '需要通过 JSON POST 操作技能' });
            }
        }
        if (method === 'search') {
            const query = String(body.query || url.searchParams.get('query') || '').trim();
            const category = parseCategory(body.category || url.searchParams.get('category'));
            const explicit = Number(body.limit);
            const limit = Number.isFinite(explicit) && explicit > 0 ? clamp(explicit, 1, 80) : cfg.maxResults;
            const offset = Math.max(0, Math.floor(Number(body.offset) || 0));
            const installed = await installedSlugs(cfg.skillsDir);
            const result = await searchSkills(query, {
                cfg,
                queries: body.queries,
                category,
                sortBy: sanitizeSortBy(body.sortBy, query ? cfg.sortBy : 'downloads'),
                limit,
                offset,
                installed,
            });
            await attachRatings(result.items, cfg);
            return sendJson(res, 200, { ok: true, ...result });
        }
        if (method === 'install') {
            const slug = String(body.slug || url.searchParams.get('slug') || '').trim();
            if (!slug)
                return sendJson(res, 400, { ok: false, error: '缺少 slug' });
            const version = String(body.version || url.searchParams.get('version') || '').trim();
            const result = await installSkill(slug, cfg, undefined, undefined, version || undefined);
            return sendJson(res, 200, { ok: true, ...result });
        }
        if (method === 'list') {
            const items = await listInstalled(cfg.skillsDir);
            return sendJson(res, 200, { ok: true, skillsDir: cfg.skillsDir, items });
        }
        if (method === 'uninstall') {
            const slug = String(body.slug || url.searchParams.get('slug') || '').trim();
            if (!slug)
                return sendJson(res, 400, { ok: false, error: '缺少 slug' });
            const result = await uninstallSkill(slug, cfg.skillsDir);
            return sendJson(res, 200, { ok: true, ...result });
        }
        if (method === 'config') {
            if (body.save) {
                assignConfig(cfg, sanitizePatch(body));
                writeOverlay(cfg);
            }
            return sendJson(res, 200, { ok: true, ...publicConfig(cfg) });
        }
        if (method === 'detail') {
            const slug = parseSlug(String(body.slug || url.searchParams.get('slug') || ''));
            const installed = await installedSlugs(cfg.skillsDir);
            const [card, rating] = await Promise.all([
                fetchSkillCard(slug, cfg, installed),
                fetchEvalScore(slug, cfg),
            ]);
            if (card && rating != null)
                card.rating = rating;
            return sendJson(res, 200, {
                ok: true,
                slug,
                installed: installed.has(slug),
                version: card?.version || '',
                card,
            });
        }
        if (method === 'skillTab') {
            const slug = parseSlug(String(body.slug || url.searchParams.get('slug') || ''));
            const tab = String(body.tab || url.searchParams.get('tab') || '').trim();
            if (!tab)
                return sendJson(res, 400, { ok: false, error: '缺少 tab' });
            const result = await fetchSkillTab(slug, tab, cfg);
            return sendJson(res, 200, { ok: true, slug, ...result });
        }
        sendJson(res, 400, { ok: false, error: 'unknown method' });
    }
    catch (err) {
        sendJson(res, 500, { ok: false, error: err instanceof Error ? err.message : String(err) });
    }
}
async function attachRatings(items, cfg) {
    await Promise.all(items.slice(0, 24).map(async (it) => {
        const rating = await fetchEvalScore(it.slug, cfg);
        if (rating != null)
            it.rating = rating;
    }));
}
async function readBody(req) {
    const chunks = [];
    for await (const c of req)
        chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c));
    const raw = Buffer.concat(chunks).toString('utf8').trim();
    if (!raw)
        return {};
    try {
        return JSON.parse(raw);
    }
    catch {
        return {};
    }
}
function sendJson(res, code, body) {
    res.statusCode = code;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(body));
}
