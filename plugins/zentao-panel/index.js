import { ZenTaoClient, ROUTE_PREFIX } from './zentao.js';

const name = 'zentao-panel';

/** Host services used by the proxy, tool registry, and connection settings. */
const inject = ['webServer', 'tools', 'configEditor', 'skills', 'approval'];

/** Connection-setting defaults applied when the user has not configured anything. */
const CONNECTION_DEFAULTS = {
  baseURL: '',
  account: '',
  password: '',
  allowWrites: false,
};

/**
 * Minimal Standard-Schema wrapper validated by the cordis runtime: fills
 * defaults and enforces field types without pulling in schemastery. Config
 * edits reload the plugin (non-volatile), which re-applies the connection.
 */
const Config = {
  '~standard': {
    version: 1,
    vendor: 'zentao-panel',
    validate(value) {
      const input = typeof value === 'object' && value !== null ? value : {};
      const out = { ...CONNECTION_DEFAULTS };
      if (typeof input.baseURL === 'string') out.baseURL = input.baseURL;
      if (typeof input.account === 'string') out.account = input.account;
      if (typeof input.password === 'string') out.password = input.password;
      out.allowWrites = writeEnabled(input);
      return { value: out };
    },
  },
};

const STORY_CATEGORIES = ['feature', 'interface', 'performance', 'safe', 'experience', 'improve', 'other'];
const STORY_SOURCES = ['customer', 'user', 'po', 'market', 'service', 'operation', 'support', 'competitor', 'partner', 'dev', 'tester', 'bug', 'forum', 'other'];
const STORY_PRIORITIES = ['1', '2', '3', '4'];

const storyFields = {
  productId: { type: 'integer', description: '通过 zentao_products 核对的产品正整数编号' },
  title: { type: 'string', description: '研发需求名称，1 到 255 个字符' },
  spec: { type: 'string', description: '需求描述，纯文本' },
  verify: { type: 'string', description: '验收标准，纯文本' },
  category: { type: 'string', enum: STORY_CATEGORIES },
  pri: { type: 'string', enum: STORY_PRIORITIES, description: '优先级，默认 3' },
  estimate: { type: 'number', description: '预计工时，非负数' },
  source: { type: 'string', enum: STORY_SOURCES },
  sourceNote: { type: 'string' }, keywords: { type: 'string' },
  module: { type: 'string', description: '模块路径、名称或编号字符串' },
  plan: { type: 'string', description: '计划名称或编号字符串' },
  branch: { type: 'integer', description: '多分支产品的分支编号，0 表示主干' },
  assignedTo: { type: 'string', description: '负责人账号或姓名' },
  reviewer: { type: 'array', items: { type: 'string' }, description: '评审人账号或姓名' },
  mailto: { type: 'array', items: { type: 'string' }, description: '抄送人员账号或姓名' },
  needNotReview: { type: 'boolean', description: '用户明确指定免评审时设置' },
  draft: { type: 'boolean', description: '在禅道中以草稿状态创建需求，也需审批' },
};

// 1.4.0 stores allowWrites. Accept either spelling without treating strings as permission.
function writeEnabled(config) {
  return (config.allowWrite ?? config.allowWrites) === true;
}

async function prepareStory(client, args, signal) {
  if (!client.configured) throw new Error('尚未配置禅道连接');
  const { productId, estimate } = args;
  const title = args.title?.trim();
  if (!Number.isSafeInteger(productId) || productId < 1) throw new Error('请先核对产品编号');
  if (!title || title.length > 255) throw new Error('需求名称需要 1 到 255 个字符');
  if (estimate != null && (!Number.isFinite(estimate) || estimate < 0)) throw new Error('预计工时必须是非负数');
  const draft = { productId, title, category: args.category ?? 'feature', pri: args.pri ?? '3' };
  for (const key of ['spec', 'verify', 'source', 'sourceNote', 'keywords', 'estimate', 'draft', 'needNotReview']) {
    if (args[key] !== undefined) draft[key] = args[key];
  }
  if (!STORY_CATEGORIES.includes(draft.category) || !STORY_PRIORITIES.includes(draft.pri)
      || (draft.source !== undefined && !STORY_SOURCES.includes(draft.source))) throw new Error('需求类别、优先级或来源无效');
  const meta = await client.productMeta(productId, signal);
  const needsUsers = args.assignedTo || args.mailto?.length ||
    args.reviewer?.some(value => !meta.reviewers.includes(value));
  const [users, modules, plans] = await Promise.all([
    needsUsers ? client.users(signal) : [],
    args.module ? client.storyModules(productId, signal) : [],
    args.plan ? client.productPlans(productId, signal) : [],
  ]);
  const notes = [];
  // Prefer a stable id, then an exact name, then a unique partial name.
  // Keep unmatched input in the draft so resubmitting it cannot silently drop a recipient.
  function resolve(value, options, label, id, name) {
    const text = String(value).trim();
    const direct = options.find(item => String(item[id]) === text);
    if (direct) return String(direct[id]);
    const exact = options.filter(item => item[name] === text);
    const matches = exact.length ? exact : options.filter(item => text && item[name]?.includes(text));
    if (matches.length === 1) return String(matches[0][id]);
    const candidates = matches.slice(0, 8).map(item => item[name] + ' (' + item[id] + ')');
    notes.push(label + '「' + text + '」' + (candidates.length ? '匹配多项，请指定：' + candidates.join('、') : '未匹配到可选项'));
    return text;
  }
  if (args.module) draft.module = resolve(args.module, modules, '模块', 'id', 'name');
  if (args.plan) draft.plan = resolve(args.plan, plans, '计划', 'id', 'title');
  if (args.branch) {
    draft.branch = args.branch;
    if (!meta.branches.some(item => item.id === args.branch)) notes.push('分支编号不属于此产品');
  }
  if (args.assignedTo) draft.assignedTo = resolve(args.assignedTo, users, '负责人', 'account', 'realname');
  const accounts = (values, options, label) =>
    [...new Set(values.map(value => resolve(value, options, label, 'account', 'realname')))];
  if (args.mailto?.length) draft.mailto = accounts(args.mailto, users, '抄送人');
  const reviewers = meta.reviewers.length
    ? meta.reviewers.map(account => users.find(user => user.account === account) ?? { account, realname: account })
    : users;
  if (args.reviewer?.length) draft.reviewer = accounts(args.reviewer, reviewers, '评审人');
  else if (!draft.needNotReview && meta.reviewers.length) draft.reviewer = meta.reviewers;
  if (draft.needNotReview && draft.reviewer?.length) notes.push('请确认需要评审或免评审，只能选择一种');
  if (!draft.needNotReview && !draft.reviewer?.length) notes.push('请指定评审人，或明确选择免评审');
  signal?.throwIfAborted();
  return { productName: meta.name, draft, notes, readyToCreate: notes.length === 0 };
}

const MAX_BODY_BYTES = 64 * 1024;
const MAX_PAGE_BUGS = 200;
const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp']);
const IMAGE_SIGNATURES = [
  ['image/png', Buffer.from('89504e470d0a1a0a', 'hex')],
  ['image/jpeg', Buffer.from('ffd8ff', 'hex')],
  ['image/gif', Buffer.from('GIF87a')],
  ['image/gif', Buffer.from('GIF89a')],
  ['image/bmp', Buffer.from('BM')],
];

/** ZenTao can label previews as octet-stream or return a login page with HTTP 200. */
function previewContentType(bytes) {
  if (bytes.length < 12) return null;
  if (bytes.toString('latin1', 0, 4) === 'RIFF' && bytes.toString('latin1', 8, 12) === 'WEBP') {
    return 'image/webp';
  }
  return IMAGE_SIGNATURES.find(([, signature]) => bytes.subarray(0, signature.length).equals(signature))?.[0] ?? null;
}

/** Read an attachment through an allowed binary endpoint; only a 403 falls back to /read. */
async function getFileBinary(client, id, endpoint) {
  try {
    if (endpoint === 'preview') return await client.getBinary(`/files/${id}/preview?fileID=${id}`);
    if (endpoint === 'download') return await client.getBinary(`/files/${id}/download`);
    throw new Error('Unsupported attachment endpoint');
  } catch (error) {
    if (endpoint !== 'read' && error?.status === 403) {
      return client.getBinary(`/files/${id}/read?fileID=${id}`);
    }
    throw error;
  }
}

/** Tool call budget per process hour. */
const TOOL_RATE_LIMIT = { windowMs: 60 * 60 * 1000, max: 240 };

/** JSON response helper (no-store: bug data is live). */
function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(payload));
}

/** 405 with the route's supported methods. */
function sendMethodNotAllowed(res, allow) {
  res.statusCode = 405;
  res.setHeader('allow', allow);
  res.end();
}

/** Collect a bounded request body as UTF-8 text; null past the ceiling. */
async function readBoundedBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) {
      req.resume();
      return null;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, size).toString('utf8');
}

/** Parse one proxy-request body; null when malformed or oversized in shape. */
function parseProxyBody(text) {
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof body !== 'object' || body === null) return null;
  if (typeof body.action !== 'string') return null;
  const args = body.args;
  if (args !== undefined && (typeof args !== 'object' || args === null || Array.isArray(args))) return null;
  return { action: body.action, args: args ?? {} };
}

/** Bounded 5xx text for proxy/image failures; never echo credentials or tokens. */
function describeError(error) {
  const status = typeof error?.status === 'number' ? ` (HTTP ${error.status})` : '';
  const message = error instanceof Error ? error.message : String(error);
  return message.includes('token') ? '禅道请求失败：认证信息异常' : `${message}${status}`;
}

/** Host services for the read-only panel and Work tools. */
function apply(ctx, config) {
  let client = new ZenTaoClient();
  let allowWrites = writeEnabled(config);
  let active = true;
  ctx.effect(() => () => { active = false; client.invalidatePanelLists(); });

  function checkWrite(current) {
    if (!active || !allowWrites || current !== client || !current.configured) {
      throw new Error('请核对禅道连接，并在连接设置中开启「允许写操作」');
    }
  }

  async function approve(current, toolName, reason, exec) {
    checkWrite(current);
    if (!exec?.agent || !exec.callId) throw new Error('需要在 Work 会话中确认');
    const decision = await ctx.approval.request({ agent: exec.agent, callId: exec.rootCallId ?? exec.callId,
      toolName, reason, signal: exec.signal });
    if (decision !== 'allowed-once') throw new Error('本次操作未获确认');
    exec.signal?.throwIfAborted();
    checkWrite(current);
  }

  /** Push the resolved config snapshot into the client. */
  const snapshot = {
    baseURL: config.baseURL,
    account: config.account,
    password: config.password,
  };
  if (snapshot.baseURL && snapshot.account && snapshot.password) {
    try { client.configure(snapshot); } catch { /* surfaced through connection status */ }
  }

  /** Connection state for the panel (never includes the password). */
  const connectionStatus = () => ({
    configured: client.configured,
    baseURL: client.displayBase,
    account: client.credentials?.account ?? null,
    allowWrites, allowWrite: allowWrites,
  });

  async function checkConnection(signal) {
    const connection = connectionStatus();
    if (!connection.configured) return { status: 'unconfigured', connection };
    const checked = client;
    try {
      const products = await checked.panelProducts(signal, true);
      if (checked !== client) return { status: 'error', message: '禅道连接已更改，请重试。' };
      return { status: 'ready', connection, products };
    } catch (error) {
      if (error.status === 401) return { status: 'needs-auth', connection, message: '禅道登录信息无效，请重新登录。' };
      let message = describeError(error);
      if (error.status === 403) message = '当前禅道账号没有读取产品的权限。';
      if (error.name === 'TimeoutError' || error.cause?.name === 'TimeoutError') message = '连接禅道超时，请重试。';
      if (error.cause?.code && error instanceof TypeError) message = '无法连接禅道，请检查服务器地址和网络。';
      return { status: 'error', connection, message };
    }
  }

  /** Sliding-window per-process rate limit for agent tool calls. */
  const callTimes = [];
  function toolBudgetExceeded() {
    const now = Date.now();
    while (callTimes.length > 0 && now - callTimes[0] > TOOL_RATE_LIMIT.windowMs) callTimes.shift();
    if (callTimes.length >= TOOL_RATE_LIMIT.max) return true;
    callTimes.push(now);
    return false;
  }

  /** One proxy action resolved against the ZenTao client. */
  async function runAction(action, args, signal, work = false) {
    switch (action) {
      case 'connection':
        return { ok: true, connection: connectionStatus() };
      case 'checkConnection':
        client.lists = new Map();
        return { ok: true, state: await checkConnection(signal) };
      case 'saveConnection': {
        const candidate = { baseURL: String(args.baseURL ?? ''), account: String(args.account ?? ''), password: String(args.password ?? '') };
        if (!candidate.password && candidate.baseURL === client.displayBase && candidate.account === client.credentials?.account) {
          candidate.password = client.credentials.password;
        }
        // Validate the candidate with the data that opens the panel before persisting it.
        const probe = new ZenTaoClient();
        let products;
        try {
          probe.configure(candidate);
          products = await probe.panelProducts(signal);
          signal?.throwIfAborted();
        } catch (error) {
          return { ok: false, code: 'login-failed', message: describeError(error) };
        }
        // Persist the new connection through the host config editor when available.
        // `inherited` holds values from lower layers; keep them where the form left a field blank.
        const editor = ctx.configEditor;
        if (editor !== undefined && ctx.fiber?.entry !== undefined) {
          try {
            await editor.edit(ctx.fiber.entry, (current, inherited) => {
              const next = { ...inherited, ...current };
              next.baseURL = candidate.baseURL;
              next.account = candidate.account;
              next.allowWrite = next.allowWrites = writeEnabled(args);
              if (candidate.password !== '') next.password = candidate.password;
              return next;
            });
          } catch (error) {
            return { ok: false, code: 'save-failed', message: `连接配置保存失败：${describeError(error)}` };
          }
        }
        client.invalidatePanelLists();
        client = probe;
        allowWrites = writeEnabled(args);
        return { ok: true, connection: connectionStatus(), products };
      }
      case 'users': {
        if (!client.configured) return { ok: false, code: 'not-configured', message: '尚未配置禅道连接' };
        return { ok: true, users: await client.users(signal) };
      }
      case 'products':
        return { ok: true, products: await client.products() };
      case 'productBugs':
      case 'productStories': {
        const view = args.view ?? (args.browseType === 'all' ? 'all' : 'unclosed');
        const entity = action === 'productBugs' ? 'bugs' : 'stories';
        if (!work && args.offset === undefined) {
          const data = await client.browseItems(entity, { ...args, view }, signal);
          return { ok: true, ...data, [entity]: data.items };
        }
        const offset = Number(args.offset ?? 0);
        if (!Number.isSafeInteger(offset) || offset < 0) throw new Error('分页位置无效');
        return { ok: true, ...await client.listItems(entity, { ...args, view, offset, limit: MAX_PAGE_BUGS }, signal) };
      }
      case 'bug': {
        const bugId = Number(args.bugId);
        if (!Number.isInteger(bugId) || bugId <= 0) return { ok: false, code: 'bad-request', message: 'bugId 必须是正整数' };
        const detail = await client.bug(bugId, { includeHistory: true, signal });
        return { ok: true, ...detail };
      }
      case 'story': {
        const storyId = Number(args.storyId);
        if (!Number.isInteger(storyId) || storyId <= 0) return { ok: false, code: 'bad-request', message: 'storyId 必须是正整数' };
        const detail = await client.story(storyId, { includeHistory: true, signal });
        return { ok: true, ...detail };
      }
      case 'fileMeta': {
        const fileId = Number(args.fileId);
        if (!Number.isInteger(fileId) || fileId <= 0) return { ok: false, code: 'bad-request', message: 'fileId 必须是正整数' };
        return { ok: true, file: await client.fileMeta(fileId) };
      }
      default:
        return { ok: false, code: 'unknown-action', message: `未知操作：${action}` };
    }
  }

  // --- Authenticated browser proxy routes ---

  /** Only the owner can use the ZenTao account saved in this profile. */
  const rejectNonOwner = (peer, res) => {
    if (peer?.principal?.kind === 'owner') return false;
    sendJson(res, 403, { ok: false, code: 'forbidden', message: '当前工作区用户无权访问禅道连接' });
    return true;
  };

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE_PREFIX,
    auth: 'required',
    handler: async (req, res, peer) => {
      if (rejectNonOwner(peer, res)) return;
      if (req.method !== 'POST') {
        sendMethodNotAllowed(res, 'POST');
        return;
      }
      if (String(req.headers['content-type']).split(';', 1)[0]?.trim().toLowerCase() !== 'application/json') {
        sendJson(res, 415, { ok: false, code: 'unsupported-media-type', message: 'content-type 必须是 application/json' });
        return;
      }
      let text;
      try {
        text = await readBoundedBody(req);
      } catch {
        sendJson(res, 400, { ok: false, code: 'bad-request', message: '请求体不可读' });
        return;
      }
      if (text === null) {
        sendJson(res, 413, { ok: false, code: 'payload-too-large', message: '请求体过大' });
        return;
      }
      const parsed = parseProxyBody(text);
      if (parsed === null) {
        sendJson(res, 400, { ok: false, code: 'bad-request', message: '请求体必须是 { action, args? } JSON' });
        return;
      }
      const controller = new AbortController();
      res.once?.('close', () => { if (!res.writableFinished) controller.abort(); });
      try {
        const response = await runAction(parsed.action, parsed.args, controller.signal);
        if (!res.destroyed) sendJson(res, 200, response);
      } catch (error) {
        if (!res.destroyed) sendJson(res, 502, { ok: false, code: 'upstream-failed', message: describeError(error) });
      }
    },
  }), 'zentao-panel: POST /zentao-api');

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: `${ROUTE_PREFIX}/file`,
    auth: 'required',
    handler: async (req, res, peer) => {
      if (rejectNonOwner(peer, res)) return;
      if (req.method !== 'GET') {
        sendMethodNotAllowed(res, 'GET');
        return;
      }
      const requestURL = new URL(String(req.url), 'http://localhost');
      const id = requestURL.pathname.slice(ROUTE_PREFIX.length + '/file/'.length);
      if (!/^\d+$/.test(id)) {
        sendJson(res, 400, { ok: false, code: 'bad-request', message: '文件 ID 必须是数字' });
        return;
      }
      const meta = await client.fileMeta(id).catch(() => null);
      const ext = String(meta?.extension ?? '').trim().replace(/^\./, '').toLowerCase();
      const preview = requestURL.searchParams.get('preview') === '1' || IMAGE_EXTENSIONS.has(ext);
      try {
        const file = await getFileBinary(client, id, preview ? 'preview' : 'download');
        const contentType = preview ? previewContentType(file.bytes) : (IMAGE_EXTENSIONS.has(ext) ? previewContentType(file.bytes) : file.contentType);
        if (contentType === null) throw new Error('禅道未返回有效的图片');
        res.statusCode = 200;
        res.setHeader('content-type', contentType);
        res.setHeader('x-content-type-options', 'nosniff');
        res.setHeader('cache-control', 'private, max-age=600');
        const disposition = preview ? 'inline' : 'attachment';
        res.setHeader('content-disposition', file.fileName
          ? disposition + "; filename*=UTF-8''" + encodeURIComponent(file.fileName) : disposition);
        res.end(file.bytes);
      } catch (error) {
        sendJson(res, 502, { ok: false, code: 'upstream-failed', message: describeError(error) });
      }
    },
  }), 'zentao-panel: GET /zentao-api/file/<id>');

  ctx.effect(() => ctx.skills.register({
    name: 'zentao-workflow', source: 'runtime', description: '查询禅道工单、审阅截图或转交开发修复备注。',
    content: [
      '默认只读。用 zentao_my_items 查询指派给当前账号且未关闭的 Bug 和研发需求，留意不完整的产品。',
      '查看单票时读取正文、全部历史动作的备注、内嵌截图和正式附件。用 zentao_file 查看图片。缺失证据应说明。',
      '按实际验证情况拟定 YYYY-MM-DD 开发修复与回归交接，依次写问题、修改、测试重点、开发验证及限制、发布环境与提交。优先引用已验证的截图。需要附图时，用 read_image 读取用户指定的截图，把图片引用传入 screenshots。',
      '提出研发需求时，先用 zentao_products 核对产品，再调用 zentao_draft_story。核对模块、计划、负责人、产品评审人及抄送人，按 notes 追问并重新草拟，展示描述和验收标准。',
      '用户确认创建且 readyToCreate 为 true 时，将 draft 原样交给 zentao_create_story，等待 Work 单次审批。回读取到编号、产品与标题后再报告成功；结果不确定时先查询产品，避免重复创建。',
      '仅在用户明确要求转交时，核对指定账号并调用 zentao_assign_note。审批通过后追加备注与指派，保留工单状态，检查回读的负责人和新增动作编号。',
    ].join('\n'),
  }), 'zentao workflow');

  function register(toolName, description, properties, required, execute, write = false, render) {
    ctx.effect(() => ctx.tools.register({
      name: toolName, description, parameters: { type: 'object', properties, required },
      output: { schema: { type: 'object' }, render: render ?? ((_args, value) => [{ type: 'text', text: JSON.stringify(value) }]) },
      async execute(args, exec) {
        if (toolBudgetExceeded()) throw new Error('禅道工具调用超出本小时限额');
        return execute(args, exec);
      },
      presentCall: () => ({ card: 'generic', kind: write ? 'execute' : 'read', title: description }),
      isConcurrencySafe: () => !write,
    }), toolName);
  }
  const read = action => async (args, exec) => {
    const result = await runAction(action, args, exec.signal, true);
    if (!result.ok) throw new Error(result.message);
    return result;
  };
  const id = { type: 'integer' };
  const list = { productId: { ...id, description: '省略时查询全部产品' },
    view: { type: 'string', enum: ['assignedToMe', 'unclosed', 'all', 'openedByMe'] },
    offset: { type: 'integer' }, query: { type: 'string' } };
  register('zentao_connection', '查看禅道连接状态', {}, [], read('connection'));
  register('zentao_products', '列出可见产品', {}, [], read('products'));
  register('zentao_bugs', '查询禅道 Bug', list, [], read('productBugs'));
  register('zentao_stories', '查询研发需求', list, [], read('productStories'));
  register('zentao_bug', '审阅 Bug 正文、附件与历史', { bugId: id }, ['bugId'], read('bug'));
  register('zentao_story', '审阅需求、验收标准与历史', { storyId: id }, ['storyId'], read('story'));
  register('zentao_my_items', '跨产品查询指派给我的未关闭工单', { offset: list.offset }, [], async (args, exec) => {
    const options = { offset: args.offset, view: 'assignedToMe' };
    const bugs = await client.listItems('bugs', options, exec.signal);
    const stories = await client.listItems('stories', options, exec.signal);
    return { bugs, stories };
  });
  register('zentao_file', '查看附件信息或读取图片', { fileId: id, preview: { type: 'boolean' } }, ['fileId'], async (args, exec) => {
    const result = await read('fileMeta')(args, exec);
    if (!args.preview) return result;
    const { bytes } = await getFileBinary(client, args.fileId, 'preview');
    const mimeType = previewContentType(bytes);
    if (!mimeType) throw new Error('禅道未返回有效的图片');
    const attachments = ctx.get('attachments');
    if (!attachments) throw new Error('当前 Work 无法载入图片，请通过面板预览');
    const attachment = await attachments.saveImage({ data: bytes, mediaType: mimeType, name: result.file.title || 'zentao-' + args.fileId });
    return { ...result, attachment };
  }, false, (_args, { file, attachment }) => [
    { type: 'text', text: JSON.stringify(file) }, ...(attachment ? [{ type: 'image', attachment }] : []),
  ]);
  function storyApproval(productName, draft) {
    const lines = ['创建研发需求 · ' + productName + ' #' + draft.productId + ' · ' + draft.title];
    for (const [key, label] of Object.entries({
      module: '模块编号', plan: '计划编号', branch: '分支编号', category: '类别', pri: '优先级', estimate: '预计工时',
      assignedTo: '负责人', reviewer: '评审人', mailto: '抄送人', source: '来源', sourceNote: '来源备注', keywords: '关键词',
    })) {
      const value = draft[key];
      if (value !== undefined) lines.push(label + '：' + (Array.isArray(value) ? value.join('、') : value));
    }
    lines.push('评审：' + (draft.needNotReview ? '免评审' : '需要评审'), '保存方式：' + (draft.draft ? '禅道草稿' : '正式需求'));
    if (draft.spec) lines.push('需求描述\n' + draft.spec);
    if (draft.verify) lines.push('验收标准\n' + draft.verify);
    return lines.join('\n');
  }

  register('zentao_draft_story', '只读草拟研发需求，解析名称并返回 draft、待确认项和就绪状态',
    storyFields, ['productId', 'title'], (args, exec) => prepareStory(client, args, exec.signal));
  register('zentao_create_story', '审批后创建已核对的研发需求，并按新编号回读验证',
    storyFields, ['productId', 'title'], async (args, exec) => {
      const current = client;
      checkWrite(current);
      const { productName, draft, notes } = await prepareStory(current, args, exec.signal);
      if (notes.length) throw new Error(notes.join('。'));
      await approve(current, 'zentao_create_story', storyApproval(productName, draft), exec);
      const detail = await current.createStory(draft.productId, draft, () => checkWrite(current), exec.signal);
      return { ok: true, ...detail };
    }, true);
  const screenshot = { type: 'object', description: 'Work 图片附件引用，来自 read_image 的 image 字段', properties: {
    attachmentId: { type: 'string' }, mediaType: { type: 'string', enum: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'] },
    bytes: id, width: id, height: id, name: { type: 'string' },
  }, required: ['attachmentId', 'mediaType', 'bytes', 'width', 'height'] };
  register('zentao_assign_note', '追加交接备注并指派 Bug，回读核对', {
    bugId: id, assignedTo: { type: 'string' }, comment: { type: 'string' }, screenshots: { type: 'array', items: screenshot },
  }, ['bugId', 'assignedTo', 'comment'], async ({ bugId, assignedTo, comment, screenshots = [] }, exec) => {
    const current = client;
    const ensureCurrent = () => checkWrite(current);
    ensureCurrent();
    if (!Number.isSafeInteger(bugId) || bugId < 1 || !assignedTo.trim() || !comment.trim()) throw new Error('请填写工单编号、负责人账号和备注');
    if (!exec.agent || !exec.callId) throw new Error('需要在 Work 会话中确认');
    if (!(await client.users(exec.signal)).some(user => user.account === assignedTo)) throw new Error('未找到指定的负责人账号');
    if (screenshots.length > 8 || screenshots.reduce((sum, image) => sum + image.bytes, 0) > current.maxPayloadBytes) {
      throw new Error('单次交接最多附 8 张、共 20 MB 的截图');
    }
    const labels = screenshots.map(image => image.name || image.attachmentId);
    await approve(current, 'zentao_assign_note', '指派 Bug #' + bugId + ' 给 ' + assignedTo + '\n' + comment +
      (labels.length ? '\n上传截图：' + labels.join('、') : ''), exec);
    const pictures = [];
    for (const ref of screenshots) {
      const stored = await ctx.get('attachments').readImage(ref, exec.signal);
      pictures.push({ mediaType: stored.ref.mediaType, data: stored.data });
    }
    return current.assignBugWithNote(bugId, assignedTo, comment, ensureCurrent, exec.signal, pictures);
  }, true);
}

export { name, inject, apply, Config };
