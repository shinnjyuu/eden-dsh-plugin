import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';

/** Prefix all proxy routes live under. */
const ROUTE_PREFIX = '/zentao-api';

/** Default connection, used until the user configures their own in the panel. */
const DEFAULT_BASE = '';
const PANEL_CACHE_TTL = 30_000;
const PANEL_RECENT_LIMIT = 60;
const PANEL_FILTERED_LIMIT = 200;
const PRODUCT_VIEWS = {
  bugs: { all: 'all', unclosed: 'unclosed', assignedToMe: 'assigntome', openedByMe: 'openedbyme' },
  stories: { all: 'allstory', unclosed: 'unclosed', assignedToMe: 'assignedtome', openedByMe: 'openedbyme' },
};

function totalRecords(data) {
  const value = data.pager?.recTotal ?? data.total;
  const total = Number(value);
  return value != null && value !== '' && Number.isSafeInteger(total) && total >= 0 ? total : null;
}

/**
 * Build the REST v2 base URL from a user-facing server root. Accepts forms like
 * `zentao.example.com/zentao`, `http://host/zentao/`, or a full api.php/v2 URL.
 */
function normalizeBase(input) {
  const raw = String(input ?? '').trim().replace(/\/+$/, '');
  if (!raw) throw new Error('禅道地址不能为空');
  if (/\/api\.php\/v\d+$/.test(raw)) return raw;
  if (/^https?:\/\//i.test(raw)) return `${raw}/api.php/v2`;
  return `http://${raw}/api.php/v2`;
}

/** Merge one rich-text field's file-read references into an id→info map. */
function extractRichFiles(map, html) {
  for (const m of String(html ?? '').matchAll(/(?:^|[/\x22\x27=\s])file-read-(\d+)\.([A-Za-z0-9]+)/gi)) {
    const id = Number(m[1]);
    if (!map.has(id)) map.set(id, { id, extension: m[2].toLowerCase(), title: null });
  }
}

const FLOW_FIELDS = new Set(['assignedTo', 'status', 'stage', 'resolution', 'closedReason', 'pri', 'severity', 'title']);

/** The detail endpoint returns actions beside the record. Keep only what the timeline displays. */
function recordHistory(actions) {
  if (!actions || typeof actions !== 'object') return null;
  if (!Array.isArray(actions) && !Object.keys(actions).every(key => /^\d+$/.test(key))) return null;
  return Object.values(actions).flatMap(entry => {
    const id = Number(entry?.id);
    if (!Number.isSafeInteger(id) || id < 1) return [];
    const label = value => typeof value === 'string' || typeof value === 'number'
      ? String(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
      : '';
    const action = label(entry.action).toLowerCase();
    const comment = typeof entry.comment === 'string' ? entry.comment.trim() : '';
    const rawChanges = Array.isArray(entry.history) ? entry.history : null;
    // Adding a standalone note uses assignTo with the original assignee.
    const commentOnly = action === 'assigned' && comment && rawChanges?.every(change =>
      change?.field === 'assignedDate'
      || (change?.field === 'assignedTo' && typeof change.old === 'string' && change.old === change.new));
    const changes = (rawChanges ?? []).flatMap(change => {
      if (!FLOW_FIELDS.has(change?.field)) return [];
      const before = label(change.oldValue) || label(change.old);
      const after = label(change.newValue) || label(change.new);
      return before === after ? [] : [{ field: change.field, before, after }];
    });
    const assignee = action === 'assigned' && !commentOnly
      ? changes.find(change => change.field === 'assignedTo')?.after || label(entry.extra)
      : '';
    return [{
      id, action: commentOnly ? 'commented' : action, actor: label(entry.actor), date: label(entry.date), assignee, comment, changes,
    }];
  }).sort((first, second) =>
    Number(!first.date) - Number(!second.date) || first.date.localeCompare(second.date) || first.id - second.id);
}

/**
 * ZenTao REST v2 client driven by user-configured credentials: one cached
 * short-lived token, GET reads, JSON writes, and binary file downloads.
 */
class ZenTaoClient {
  constructor() {
    this.base = DEFAULT_BASE;
    this.lists = new Map();
    this.panelCache = new Map();
    this.panelReads = new AbortController();
    this.credentials = null;
    this.tokenPromise = null;
    this.tokenIssuedAt = 0;
    this.tokenMaxAgeMs = 8 * 60 * 1000;
    this.maxPayloadBytes = 20 * 1024 * 1024;
  }

  /** Apply a new connection config; drops the cached token when the target changed. */
  configure({ baseURL, account, password } = {}) {
    const base = normalizeBase(baseURL);
    const nextCredentials = { account: String(account ?? '').trim(), password: String(password ?? '') };
    if (!nextCredentials.account || !nextCredentials.password) {
      throw new Error('禅道账号和密码不能为空');
    }
    const changed = base !== this.base
      || this.credentials?.account !== nextCredentials.account
      || this.credentials?.password !== nextCredentials.password;
    this.base = base;
    this.credentials = nextCredentials;
    if (changed) {
      this.invalidateToken();
      this.lists = new Map();
      this.invalidatePanelLists();
    }
  }

  /** Whether usable credentials are configured. */
  get configured() {
    return Boolean(this.credentials?.account && this.credentials?.password);
  }

  /** The connected server root (without the api.php/v2 suffix) for display. */
  get displayBase() {
    return this.base.replace(/\/api\.php\/v\d+$/, '');
  }

  /** Ensure credentials and a fresh token; single-flight, invalidate once on 401. */
  async token() {
    if (!this.configured) throw new Error('尚未配置禅道连接：请在面板设置中填写地址、账号和密码');
    if (this.tokenPromise && (!this.tokenIssuedAt || Date.now() - this.tokenIssuedAt < this.tokenMaxAgeMs)) return this.tokenPromise;
    this.tokenIssuedAt = 0;
    this.tokenPromise = (async () => {
      const response = await fetch(`${this.base}/users/login`, {
        method: 'POST', redirect: 'error',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ account: this.credentials.account, password: this.credentials.password }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        const error = new Error('禅道登录失败');
        error.status = response.status;
        throw error;
      }
      const payload = await response.json();
      if (payload.status === 'fail') {
        const error = new Error('禅道登录失败：账号或密码不正确');
        error.status = 401;
        throw error;
      }
      if (payload.status !== 'success' || typeof payload.token !== 'string') throw new Error('禅道登录响应无效');
      this.tokenIssuedAt = Date.now();
      return payload.token;
    })();
    try {
      return await this.tokenPromise;
    } catch (error) {
      this.tokenPromise = null;
      throw error;
    }
  }

  /** Invalidate the cached token after a 401 so the next call re-authenticates once. */
  invalidateToken() {
    this.tokenPromise = null;
    this.tokenIssuedAt = 0;
  }

  /** One authenticated GET returning parsed JSON; re-authenticates once on 401. */
  async getJson(path, signal) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      signal?.throwIfAborted();
      const pending = this.token();
      const tokenPromise = this.tokenPromise;
      const token = await pending;
      signal?.throwIfAborted();
      const timeout = AbortSignal.timeout(30000);
      const response = await fetch(`${this.base}${path}`, {
        redirect: 'error', headers: { token, accept: 'application/json' },
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      });
      if (response.status === 401 && attempt === 0) {
        await response.body?.cancel();
        if (this.tokenPromise === tokenPromise) this.invalidateToken();
        continue;
      }
      if (!response.ok) {
        const error = new Error(`禅道请求失败：GET ${path} → HTTP ${response.status}`);
        error.status = response.status;
        throw error;
      }
      const contentType = String(response.headers.get('content-type') ?? '');
      if (!contentType.includes('json')) {
        throw new Error(`禅道返回了非 JSON 响应（${contentType || '未知类型'}），已按规则拒绝网页回退`);
      }
      return response.json();
    }
    throw new Error(`禅道请求失败：GET ${path} → 401（重新认证后仍失败）`);
  }

  /** One authenticated JSON write (POST) returning parsed JSON; re-authenticates once on 401. */
  async postJson(path, body, ensureCurrent, signal) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const token = await this.token();
      ensureCurrent();
      signal?.throwIfAborted();
      const response = await fetch(`${this.base}${path}`, {
        method: 'POST',
        redirect: 'error', headers: { token, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(body ?? {}),
        signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(30000)]) : AbortSignal.timeout(30000),
      });
      if (response.status === 401 && attempt === 0) {
        this.invalidateToken();
        continue;
      }
      if (!response.ok) {
        const error = new Error(`禅道请求失败：POST ${path} → HTTP ${response.status}`);
        error.status = response.status;
        throw error;
      }
      const contentType = String(response.headers.get('content-type') ?? '');
      if (!contentType.includes('json')) {
        throw new Error(`禅道返回了非 JSON 响应（${contentType || '未知类型'}）`);
      }
      const payload = await response.json();
      if (payload && payload.status === 'fail') {
        throw new Error(`禅道操作失败：${Array.isArray(payload.message) ? payload.message.join('；') : payload.message ?? '未知错误'}`);
      }
      return payload;
    }
    throw new Error(`禅道请求失败：POST ${path} → 401（重新认证后仍失败）`);
  }

  /** One authenticated GET returning binary bytes plus the upstream content type. */
  async getBinary(path) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const token = await this.token();
      const response = await fetch(`${this.base}${path}`, {
        redirect: 'error', headers: { token, accept: '*/*' },
        signal: AbortSignal.timeout(60000),
      });
      if (response.status === 401 && attempt === 0) {
        this.invalidateToken();
        continue;
      }
      if (!response.ok) {
        const error = new Error(`禅道文件读取失败：GET ${path} → HTTP ${response.status}`);
        error.status = response.status;
        throw error;
      }
      const chunks = [];
      let length = 0;
      for await (const chunk of response.body ?? []) {
        length += chunk.byteLength;
        if (length > this.maxPayloadBytes) throw new Error('附件超过大小上限');
        chunks.push(chunk);
      }
      const buffer = Buffer.concat(chunks, length);
      const disposition = String(response.headers.get('content-disposition') ?? '');
      const nameMatch = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
      let fileName = null;
      if (nameMatch?.[1]) {
        const raw = nameMatch[1].trim();
        try {
          fileName = decodeURIComponent(raw);
        } catch {
          fileName = raw;
        }
      }
      return {
        bytes: buffer,
        contentType: response.headers.get('content-type') ?? 'application/octet-stream',
        fileName,
      };
    }
    throw new Error(`禅道文件读取失败：GET ${path} → 401（重新认证后仍失败）`);
  }

  async directory(resource, signal) {
    const rows = [];
    const keys = new Set();
    for (let page = 1; page <= 50; page++) {
      const data = await this.getJson('/' + resource + '?recPerPage=1000&pageID=' + page, signal);
      const items = data[resource];
      if (!Array.isArray(items)) throw new Error('禅道未返回可用目录：' + resource);
      const before = rows.length;
      for (const item of items) {
        const key = item.id ?? item.account;
        if (!keys.has(key)) { keys.add(key); rows.push(item); }
      }
      const total = data.pager?.recTotal ?? data.total;
      if (total != null ? rows.length >= Number(total) : items.length < 1000) return rows;
      if (before === rows.length) break;
    }
    throw new Error('禅道目录分页不完整：' + resource);
  }

  /** Every visible product in the current account. */
  async products(signal) {
    const products = await this.directory('products', signal);
    return products.map((p) => ({ id: p.id, name: p.name, code: p.code ?? null, status: p.status ?? null, order: p.order ?? null }));
  }

  invalidatePanelLists() {
    this.panelReads.abort();
    this.panelReads = new AbortController();
    this.panelCache.clear();
  }

  async cachedPanelRead(key, load, signal) {
    signal?.throwIfAborted();
    let entry = this.panelCache.get(key);
    if (!entry || entry.expiresAt <= Date.now()) {
      // Share in-flight requests that use the same cache key.
      entry = { expiresAt: Infinity, result: null };
      const cacheSignal = this.panelReads.signal;
      entry.result = load(cacheSignal).then(value => {
        entry.expiresAt = Date.now() + PANEL_CACHE_TTL;
        return value;
      }, error => {
        if (this.panelCache.get(key) === entry) this.panelCache.delete(key);
        throw error;
      });
      if (this.panelCache.size >= 64) this.panelCache.delete(this.panelCache.keys().next().value);
      this.panelCache.set(key, entry);
    }
    const value = await entry.result;
    signal?.throwIfAborted();
    return value;
  }

  panelProducts(signal, refresh = false) {
    if (refresh) this.panelCache.delete('products');
    return this.cachedPanelRead('products', cacheSignal => this.products(cacheSignal), signal);
  }

  async productPage(entity, productId, view, page, pageSize, signal) {
    const browseType = PRODUCT_VIEWS[entity][view];
    const params = new URLSearchParams({ browseType, orderBy: 'id_desc', page, limit: pageSize, pageID: page, recPerPage: pageSize });
    const data = await this.getJson(`/products/${productId}/${entity}?${params}`, signal);
    if (!Array.isArray(data[entity]) || data.status === 'fail') throw new Error('产品列表读取失败');
    const items = data[entity].slice(0, pageSize).map(item => {
      const row = entity === 'bugs' ? this.bugSummary(item) : this.storySummary(item);
      delete row.steps;
      delete row.description;
      return { ...row, product: row.product ?? productId };
    });
    const total = totalRecords(data);
    const hasMore = total != null
      ? items.length > 0 && (page - 1) * pageSize + items.length < total
      : items.length === pageSize;
    return { items, total: total ?? (hasMore || (page > 1 && !items.length) ? null : (page - 1) * pageSize + items.length), hasMore };
  }

  async panelSnapshot(entity, productId, view = 'all', signal) {
    const products = productId === 'all' ? await this.panelProducts(signal) : [{ id: productId }];
    const limit = view === 'all' ? PANEL_RECENT_LIMIT : PANEL_FILTERED_LIMIT;
    const rows = new Map();
    const failedProductIds = [];
    const incompleteProductIds = [];
    let next = 0;
    const worker = async () => {
      while (next < products.length) {
        const { id, name } = products[next++];
        try {
          if (!Number.isSafeInteger(Number(id)) || Number(id) < 1) throw new Error('产品编号无效');
          const { items, total, hasMore } = await this.productPage(entity, Number(id), view, 1, limit, signal);
          for (const item of items) rows.set(String(item.id), { ...item, productName: name ?? null });
          if (hasMore || (total != null && items.length < total)) incompleteProductIds.push(id);
        } catch (error) {
          signal.throwIfAborted();
          if (error.status === 401) throw error;
          failedProductIds.push(id);
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(5, products.length) }, worker));
    return { rows: [...rows.values()].sort((a, b) => Number(b.id) - Number(a.id)), failedProductIds, incompleteProductIds };
  }

  async browseItems(entity, { productId = 'all', view = 'all', query = '', page = 1, pageSize = 20, refresh }, signal) {
    if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 200
      || !Number.isSafeInteger(page * pageSize)) throw new Error('分页参数无效');
    let id = productId === 'all' ? productId : Number(productId);
    if (id !== 'all' && (!Number.isSafeInteger(id) || id < 1)) throw new Error('产品编号无效');
    if (!Object.hasOwn(PRODUCT_VIEWS[entity], view)) throw new Error('未知禅道视图');
    let products;
    if (refresh === true) {
      this.invalidatePanelLists();
      products = await this.panelProducts(signal);
      if (id !== 'all' && !products.some(product => Number(product.id) === id)) id = 'all';
    }
    const needle = String(query).trim().toLowerCase().replace(/^#/, '');
    if (id !== 'all' && !needle) {
      const read = number => this.cachedPanelRead(JSON.stringify([entity, id, view, number, pageSize]),
        cacheSignal => this.productPage(entity, id, view, number, pageSize, cacheSignal), signal);
      let { items, total, hasMore } = await read(page);
      let totalPages = total == null ? null : Math.max(1, Math.ceil(total / pageSize));
      if (totalPages !== null && page > totalPages) {
        page = totalPages;
        ({ items, total, hasMore } = await read(page));
        totalPages = total == null ? null : Math.max(1, Math.ceil(total / pageSize));
      } else if (totalPages === null && !items.length && page > 1) {
        const previous = await read(page - 1);
        if (previous.items.length) {
          page -= 1;
          items = previous.items;
          total = (page - 1) * pageSize + items.length;
          totalPages = page;
          hasMore = false;
        }
      }
      return { items, page, pageSize, total, totalPages, hasMore, counts: { [view]: total }, products,
        failedProductIds: [], incompleteProductIds: [] };
    }

    const snapshot = await this.cachedPanelRead(JSON.stringify([entity, id, view]),
      cacheSignal => this.panelSnapshot(entity, id, view, cacheSignal), signal);
    const { rows, failedProductIds, incompleteProductIds } = snapshot;
    const matches = rows.filter(row => [row.id, row.title, row.assignedTo, row.productName, row.keywords].join(' ').toLowerCase().includes(needle));
    const filters = this.itemFilters();
    const filtered = matches.filter(filters[view]);
    const total = filtered.length;
    const counts = view === 'all' && incompleteProductIds.length === 0 && failedProductIds.length === 0
      ? Object.fromEntries(Object.entries(filters).map(([key, filter]) => [key, matches.filter(filter).length]))
      : { [view]: total };
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    page = Math.min(page, totalPages);
    return { items: filtered.slice((page - 1) * pageSize, page * pageSize), page, pageSize, total, totalPages,
      hasMore: page < totalPages, counts, products, failedProductIds, incompleteProductIds };
  }

  itemFilters() {
    const account = String(this.credentials?.account ?? '').toLowerCase();
    const sameAccount = value => typeof value === 'string' && value.toLowerCase() === account;
    return {
      all: () => true,
      unclosed: row => row.status !== 'closed',
      assignedToMe: row => row.status !== 'closed' && sameAccount(row.assignedTo),
      openedByMe: row => sameAccount(row.openedBy),
    };
  }

  async fetchItems(entity, productId, signal) {
    const products = productId === undefined || productId === 'all'
      ? await this.products(signal) : [{ id: Number(productId) }];
    if (products.some(product => !Number.isSafeInteger(Number(product.id)) || Number(product.id) < 1)) {
      throw new Error('产品编号无效');
    }
    const rows = [];
    const failedProductIds = [];
    const incompleteProductIds = [];
    let next = 0;
    async function worker(client) {
      while (next < products.length) {
        const product = products[next++];
        const seen = new Set();
        try {
          for (let page = 1; page <= 25; page++) {
            const data = await client.getJson('/products/' + product.id + '/' + entity +
              '?browseType=all&orderBy=id_desc&recPerPage=200&pageID=' + page, signal);
            if (!Array.isArray(data[entity]) || data.status === 'fail') throw new Error('产品列表读取失败');
            const previous = seen.size;
            for (const item of data[entity]) {
              if (seen.has(item.id)) continue;
              seen.add(item.id);
              const row = entity === 'bugs' ? client.bugSummary(item) : client.storySummary(item);
              delete row.steps;
              delete row.description;
              rows.push({ ...row, product: row.product ?? product.id, productName: product.name ?? null });
            }
            const total = data.pager?.recTotal ?? data.total;
            if (total != null ? seen.size >= Number(total) : data[entity].length < 200) break;
            if (seen.size === previous || page === 25) { incompleteProductIds.push(product.id); break; }
          }
        } catch {
          signal?.throwIfAborted();
          failedProductIds.push(product.id);
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(4, products.length) }, () => worker(this)));
    return { rows, failedProductIds, incompleteProductIds };
  }

  async listItems(entity, { productId, view = 'all', query = '', offset = 0, limit = 200 }, signal) {
    if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(limit) || limit < 1) throw new Error('分页参数无效');
    const key = entity + ':' + (productId ?? 'all');
    let entry = this.lists.get(key);
    if (!entry || Date.now() - entry.time > 30_000) {
      const epoch = this.lists;
      entry = { time: Date.now(), data: await this.fetchItems(entity, productId, signal) };
      signal?.throwIfAborted();
      if (this.lists === epoch) {
        if (epoch.size >= 8) epoch.delete(epoch.keys().next().value);
        epoch.set(key, entry);
      }
    }
    const { rows, failedProductIds, incompleteProductIds } = entry.data;
    const filters = this.itemFilters();
    if (!Object.hasOwn(filters, view)) throw new Error('未知禅道视图');
    const counts = Object.fromEntries(Object.entries(filters).map(([key, filter]) => [key, rows.filter(filter).length]));
    const needle = String(query).trim().toLowerCase().replace(/^#/, '');
    const matches = rows.filter(row => filters[view](row) &&
      [row.id, row.title, row.assignedTo, row.productName, row.keywords].join(' ').toLowerCase().includes(needle));
    matches.sort((a, b) => Number(b.id) - Number(a.id));
    return { [entity]: matches.slice(offset, offset + limit), total: matches.length, counts, failedProductIds, incompleteProductIds };
  }

  /** One story's full detail, with embedded file ids extracted from rich text. */
  async story(storyId, { includeHistory = false, signal } = {}) {
    const payload = await this.getJson(`/stories/${encodeURIComponent(String(storyId))}`, signal);
    if (payload && payload.status === 'fail') throw new Error(`禅道请求失败：${payload.message ?? '需求不存在'}`);
    const story = payload.story ?? payload;
    const richFiles = new Map();
    for (const field of ['spec', 'verify', 'comment']) {
      if (typeof story[field] === 'string') extractRichFiles(richFiles, story[field]);
    }
    for (const entry of recordHistory(payload.actions ?? story.actions) ?? []) extractRichFiles(richFiles, entry.comment);
    const attachments = [];
    const files = story.files && typeof story.files === 'object' && !Array.isArray(story.files) ? story.files : {};
    for (const key of Object.keys(files)) {
      if (!/^\d+$/.test(key)) continue;
      const file = files[key] ?? {};
      attachments.push({ id: Number(key), title: file.title ?? file.name ?? null, extension: file.extension ?? null });
      richFiles.set(Number(key), { id: Number(key), extension: file.extension != null ? String(file.extension).toLowerCase() : null, title: file.title ?? file.name ?? null });
    }
    return {
      story: {
        ...this.storySummary(story),
        spec: typeof story.spec === 'string' ? story.spec : null,
        verify: typeof story.verify === 'string' ? story.verify : null,
      },
      embeddedFileIds: [...richFiles.keys()].sort((a, b) => a - b),
      attachments,
      richFiles: [...richFiles.values()],
      ...(includeHistory ? { history: recordHistory(payload.actions ?? story.actions) } : {}),
    };
  }

  /** One bug's full detail, with embedded file ids extracted from rich text. */
  async bug(bugId, { includeHistory = false, signal } = {}) {
    const payload = await this.getJson(`/bugs/${encodeURIComponent(String(bugId))}`, signal);
    if (payload?.status === 'fail') throw new Error(`禅道请求失败：${payload.message ?? 'Bug 不存在'}`);
    const bug = payload.bug ?? payload;
    const richFiles = new Map();
    for (const field of ['steps', 'description', 'comment', 'result', 'feedback']) {
      if (typeof bug[field] === 'string') extractRichFiles(richFiles, bug[field]);
    }
    for (const entry of recordHistory(payload.actions ?? bug.actions) ?? []) extractRichFiles(richFiles, entry.comment);
    const attachments = [];
    const files = bug.files && typeof bug.files === 'object' ? bug.files : {};
    for (const key of Object.keys(files)) {
      if (!/^\d+$/.test(key)) continue;
      const file = files[key] ?? {};
      attachments.push({ id: Number(key), title: file.title ?? null, extension: file.extension ?? null });
      richFiles.set(Number(key), { id: Number(key), extension: file.extension != null ? String(file.extension).toLowerCase() : null, title: file.title ?? null });
    }
    return {
      bug: this.bugSummary(bug),
      embeddedFileIds: [...richFiles.keys()].sort((a, b) => a - b),
      attachments,
      richFiles: [...richFiles.values()],
      ...(includeHistory ? { history: recordHistory(payload.actions ?? bug.actions) } : {}),
    };
  }

  /** File metadata (never expose the `size` field of this instance). */
  async fileMeta(fileId) {
    const payload = await this.getJson(`/files/${encodeURIComponent(String(fileId))}`);
    const file = payload.file ?? payload;
    return {
      id: file.id ?? Number(fileId),
      title: file.title ?? null,
      extension: file.extension ?? null,
      objectType: file.objectType ?? null,
      objectID: file.objectID ?? null,
    };
  }

  /** One bug record projected to summary fields. */
  bugSummary(bug) {
    const account = (value) => (typeof value === 'string' ? value : value?.account ?? null);
    return {
      id: bug.id,
      product: bug.product?.id ?? bug.product ?? null,
      updated: bug.lastEditedDate || bug.assignedDate || bug.openedDate || null,
      keywords: bug.keywords ?? null,
      title: bug.title ?? '',
      status: bug.status ?? null,
      severity: bug.severity ?? null,
      pri: bug.pri ?? null,
      assignedTo: account(bug.assignedTo),
      assignedDate: bug.assignedDate ?? null,
      deadline: bug.deadline ?? null,
      openedBy: account(bug.openedBy) ?? null,
      openedDate: bug.openedDate ?? null,
      resolution: bug.resolution ?? null,
      closedBy: account(bug.closedBy) ?? null,
      description: typeof bug.description === 'string' ? bug.description : null,
      steps: typeof bug.steps === 'string' ? bug.steps : null,
    };
  }

  /** One story record projected to summary fields. */
  storySummary(story) {
    const account = (value) => (typeof value === 'string' ? value : value?.account ?? null);
    return {
      id: story.id,
      product: story.product?.id ?? story.product ?? null,
      updated: story.lastEditedDate || story.assignedDate || story.openedDate || null,
      keywords: story.keywords ?? null,
      title: story.title ?? '',
      status: story.status ?? null,
      stage: story.stage ?? null,
      pri: story.pri ?? null,
      type: story.type ?? null,
      category: story.category ?? null,
      estimate: story.estimate ?? null,
      assignedTo: account(story.assignedTo),
      assignedDate: story.assignedDate ?? null,
      openedBy: account(story.openedBy) ?? null,
      openedDate: story.openedDate ?? null,
      closedBy: account(story.closedBy) ?? null,
      closedReason: story.closedReason ?? null,
      version: story.version ?? null,
    };
  }

  /** Visible users for assignment pickers and history labels ({ account, realname }). */
  async users(signal) {
    const users = await this.directory('users', signal);
    return users
      .filter((user) => !user.deleted || user.deleted === '0' || user.deleted === 0)
      .map((user) => ({ account: user.account, realname: user.realname ?? user.account }));
  }

  /** Module tree of one product's stories, flattened to picker options labelled "父 / 子". */
  async storyModules(productId, signal) {
    const payload = await this.getJson(`/products/${encodeURIComponent(String(productId))}/story/modules`, signal);
    const options = [];
    const walk = (nodes, prefix) => {
      for (const node of Array.isArray(nodes) ? nodes : []) {
        if (node?.id == null) continue;
        const name = String(node.name ?? '').trim();
        const path = prefix ? `${prefix} / ${name}` : name;
        options.push({ id: Number(node.id), name: path });
        if (Array.isArray(node.children) && node.children.length > 0) walk(node.children, path);
      }
    };
    walk(payload?.tree, '');
    return options;
  }

  /** Plans of one product ({ id, title }), newest first, without deleted rows. */
  async productPlans(productId, signal) {
    const payload = await this.getJson(`/products/${encodeURIComponent(String(productId))}/productplans`, signal);
    const plans = Array.isArray(payload?.plans) ? payload.plans : [];
    return plans
      .filter((plan) => plan && (!plan.deleted || plan.deleted === '0' || plan.deleted === 0))
      .map((plan) => ({ id: Number(plan.id), title: plan.title ?? String(plan.id) }))
      .sort((a, b) => b.id - a.id);
  }

  /** Reviewer accounts and branches of one product, both needed by the create form. */
  async productMeta(productId, signal) {
    const payload = await this.getJson(`/products/${encodeURIComponent(String(productId))}`, signal);
    const product = payload?.product ?? payload;
    if (!product?.name || (product.id != null && Number(product.id) !== productId)) {
      throw new Error('无法核对所选产品，请先用 zentao_products 查询产品编号');
    }
    const reviewers = Array.isArray(payload?.reviewers)
      ? payload.reviewers.map((item) => (typeof item === 'string' ? item : item?.account)).filter(Boolean)
      : String(product.reviewer ?? '').split(',').map((item) => item.trim()).filter(Boolean);
    const raw = payload?.branches ?? {};
    const entries = Array.isArray(raw)
      ? raw.map((branch) => (typeof branch === 'object' ? [branch?.id, branch?.name] : [branch, branch]))
      : Object.entries(raw);
    const branches = entries
      .filter(([id]) => id != null && String(id) !== '0')
      .map(([id, name]) => ({ id: Number(id), name: name || String(id) }));
    return { name: String(product.name ?? ''), reviewers: [...new Set(reviewers)], branches };
  }

  /**
   * Compare a stored title with the submitted one. ZenTao runs
   * htmlspecialchars over text fields, so decode both sides first.
   */
  static sameText(a, b) {
    const decode = (s) => String(s ?? '')
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, '&');
    const norm = (s) => decode(decode(String(s ?? ''))).trim();
    return norm(a) === norm(b);
  }

  /**
   * Create one story in a product. REST v2 on this ZenTao version has no
   * `POST /products/:id/stories` route, but its router falls back to
   * module/method for unmatched paths, so `story/create` runs the same
   * controller the web form and `POST /projects/:id/stories` use. The body
   * must be JSON (the router ignores form-encoded bodies), so attachments
   * cannot ride along. Plain-text spec/verify are wrapped as HTML paragraphs.
   * Multi-branch products go through `createTwins`, which reads module/plan
   * from the `modules`/`plans` arrays, so both forms are sent. The new record
   * is read back and checked against what was submitted.
   */
  async createStory(productId, fields, ensureCurrent, signal) {
    const body = {
      product: Number(productId),
      title: String(fields.title ?? '').trim(),
      category: fields.category || 'feature',
      pri: fields.pri || '3',
    };
    if (fields.branch) {
      body.branch = Number(fields.branch);
      body.branches = [Number(fields.branch)];
    }
    if (fields.module) {
      body.module = Number(fields.module);
      body.modules = [Number(fields.module)];
    }
    if (fields.plan) {
      body.plan = [Number(fields.plan)];
      body.plans = [Number(fields.plan)];
    }
    if (fields.assignedTo) body.assignedTo = fields.assignedTo;
    if (Array.isArray(fields.reviewer) && fields.reviewer.length > 0) body.reviewer = fields.reviewer;
    if (fields.needNotReview) body.needNotReview = 1;
    if (fields.source) body.source = fields.source;
    if (fields.sourceNote) body.sourceNote = fields.sourceNote;
    if (Array.isArray(fields.mailto) && fields.mailto.length > 0) body.mailto = fields.mailto;
    if (fields.keywords) body.keywords = fields.keywords;
    if (fields.estimate !== '' && fields.estimate != null) body.estimate = Number(fields.estimate);
    if (fields.draft) body.status = 'draft';
    if (fields.spec) body.spec = ZenTaoClient.commentHtml(fields.spec);
    if (fields.verify) body.verify = ZenTaoClient.commentHtml(fields.verify);

    const payload = await this.postJson(`/story/create?productID=${encodeURIComponent(String(productId))}`, body, ensureCurrent, signal);
    this.lists = new Map();
    this.panelCache.clear();
    const storyId = Number(payload?.id ?? payload?.storyID ?? payload?.story?.id);
    if (!Number.isInteger(storyId) || storyId <= 0) {
      throw new Error('禅道未返回需求编号，请先在产品中核对提交结果');
    }
    const detail = await this.story(storyId).catch(() => {
      throw new Error('已提交需求 #' + storyId + '，回读失败，请先核对该编号');
    });
    if (Number(detail.story.id) !== storyId || Number(detail.story.product) !== Number(productId) || !ZenTaoClient.sameText(detail.story.title, body.title)) {
      throw new Error(`禅道返回的需求 #${storyId} 与提交内容不一致，请在禅道中核对`);
    }
    return detail;
  }


  static commentHtml(text) {
    const escaped = String(text ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped
      .split(/\r?\n/)
      .map((line) => `<p>${line || '<br />'}</p>`)
      .join('');
  }

  async handoffImage(id, picture, files, ensureCurrent, signal) {
    const extension = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp' }[picture.mediaType];
    if (!extension || !picture.data.length || picture.data.length > this.maxPayloadBytes) throw new Error('不支持此截图格式或大小');
    const hash = createHash('sha256').update(picture.data).digest('hex');
    const name = 'handoff-' + hash + '.' + extension;
    const findFile = entries => Object.entries(entries ?? {}).find(([, f]) => (f.title ?? f.name) === name)?.[0];
    let fileId = findFile(files);
    if (!fileId) {
      const form = new FormData();
      form.set('objectType', 'bug');
      form.set('objectID', String(id));
      form.set('file', new Blob([picture.data], { type: picture.mediaType }), name);
      const token = await this.token();
      ensureCurrent();
      const timeout = AbortSignal.timeout(30_000);
      try {
        const response = await fetch(this.base + '/files', { method: 'POST', headers: { token },
          redirect: 'error', body: form, signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
        await response.body?.cancel();
        if (!response.ok) throw new Error('截图上传响应异常');
      } catch { signal?.throwIfAborted(); } // Reconcile by its unique content-derived filename.
      const saved = await this.getJson('/bugs/' + id, signal);
      fileId = findFile((saved.bug ?? saved).files);
    }
    if (!/^\d+$/.test(fileId ?? '')) throw new Error('未确认上传结果，请检查 Bug 附件 ' + name);
    const meta = await this.fileMeta(fileId);
    if (meta.objectType !== 'bug' || Number(meta.objectID) !== id) throw new Error('截图归属核验失败：' + fileId);
    const preview = await this.getBinary('/files/' + fileId + '/preview?fileID=' + fileId);
    if (!preview.bytes.equals(Buffer.from(picture.data))) throw new Error('截图原图核验失败：' + fileId);
    const src = new URL('file-read-' + fileId + '.' + extension, this.displayBase + '/').href;
    return { fileId, html: '<p><img src="' + src.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" alt="交接截图" /></p>' };
  }

  async assignBugWithNote(id, assignedTo, note, ensureCurrent, signal, pictures = []) {
    const path = '/bugs/' + id;
    const before = await this.getJson(path, signal);
    const bug = before.bug ?? before;
    const previous = recordHistory(before.actions ?? bug.actions);
    if (Number(bug.id) !== id || !previous) throw new Error('无法核对原记录及备注');
    const mailto = Array.isArray(bug.mailto) ? bug.mailto : String(bug.mailto ?? '').split(/[,\s]+/).filter(Boolean);
    const images = [];
    for (const picture of pictures) images.push(await this.handoffImage(id, picture, bug.files, ensureCurrent, signal));
    const comment = ZenTaoClient.commentHtml(note) + images.map(image => image.html).join('');
    ensureCurrent();
    signal?.throwIfAborted();
    let writeError;
    try { await this.postJson(path + '/assignTo?bugID=' + id, { assignedTo, mailto, comment }, ensureCurrent, signal); }
    catch (error) { writeError = error; }
    // Reconcile even an ambiguous POST. Never repeat a note on a timeout.
    this.lists = new Map();
    this.panelCache.clear();
    const after = await this.getJson(path);
    const saved = after.bug ?? after;
    const action = recordHistory(after.actions ?? saved.actions)?.find(entry =>
      !previous.some(old => old.id === entry.id) && entry.comment === comment);
    const unchanged = ['id', 'title', 'steps', 'status', 'resolution', 'resolvedBy', 'resolvedDate', 'closedBy', 'closedDate', 'mailto']
      .every(field => isDeepStrictEqual(saved[field], bug[field]));
    if (!unchanged || !action || (saved.assignedTo?.account ?? saved.assignedTo) !== assignedTo) {
      throw new Error('回读未能确认完整备注、负责人或原记录状态，请检查工单后再操作。' + (writeError ? ' 写入响应异常。' : ''));
    }
    return { id, assignedTo, status: saved.status, fileIds: images.map(image => image.fileId), actionId: action.id, comment: action.comment };
  }
}

export { ZenTaoClient, ROUTE_PREFIX, normalizeBase, DEFAULT_BASE };
