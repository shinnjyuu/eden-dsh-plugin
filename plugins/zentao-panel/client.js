window.__ModuleLoader__.load({
  id: '@local/zentao-panel',
  factory(require) {
    const React = require('react');
    const { createPortal } = require('react-dom');
    const primitives = require('@deepseek-ai/dsh-client-ui-primitives/client');
    const { Button, Switch } = primitives;
    // @eden-panel-ui
    const h = React.createElement;

    const ns = 'zentao.panel';
    const panelId = 'zentao';
    const API_URL = '/zentao-api';
    const FILE_PREFIX = '/zentao-api/file/';
    const zh = {
      ...panel.words.zh,
      'browse.limited': '搜索和计数基于每个产品最近读取的工单。选择单个产品并清空搜索可翻看更早的记录。',
      'browse.failed': '部分产品读取失败。可刷新重试。',
      'panel': '禅道',
      // connection settings
      'settings.title': '连接禅道',
      'settings.close': '关闭',
      'settings.baseURL': '服务器地址',
      'settings.baseURL.hint': '例如 https://zentao.example.com/zentao',
      'settings.account': '账号',
      'settings.password': '密码',
      'settings.keepPassword': '留空保持现有密码',
      'settings.allowWrites': '允许写操作（Work 审批后创建需求或指派 Bug 并备注）',
      'settings.save': '保存并登录',
      'settings.saving': '正在验证…',
      'settings.cancel': '取消',
      // write operations
      'actions.resolution.fixed': '已解决',
      'actions.resolution.wontfix': '不予解决',
      'actions.resolution.duplicate': '重复 Bug',
      'actions.resolution.postponed': '延期处理',
      'actions.resolution.willnotfix': '暂不解决',
      'actions.resolution.notrepro': '无法重现',
      'actions.resolution.bydesign': '设计如此',
      'actions.closedReason.done': '已完成',
      'actions.closedReason.duplicate': '重复',
      'actions.closedReason.postponed': '延期',
      'actions.closedReason.willnotdo': '不做',
      'actions.closedReason.cancel': '已取消',
      'actions.closedReason.bydesign': '设计如此',
      'history.title': '历史记录 / 备注',
      'history.jump': '查看历史',
      'history.empty': '暂无历史记录。',
      'history.unavailable': '当前禅道接口未返回历史记录。',
      'history.more': '查看后续记录（{count}）',
      'history.changes': '字段变更',
      'history.unknownActor': '未知用户',
      'history.action.opened': '创建',
      'history.action.assigned': '指派',
      'history.action.assignedTo': '指派给 {name}',
      'history.action.confirmed': '确认',
      'history.action.resolved': '解决',
      'history.action.closed': '关闭',
      'history.action.activated': '激活',
      'history.action.edited': '编辑',
      'history.action.commented': '添加备注',
      'history.action.changed': '变更',
      'history.action.reviewed': '评审',
      'history.action.unknown': '更新工单',
      'field.title': '标题',
      'field.status': '状态',
      'field.stage': '阶段',
      'field.severity': '严重程度',
      'field.pri': '优先级',
      'field.type': '类型',
      'field.estimate': '预计工时',
      'field.assignedTo': '当前指派',
      'field.openedBy': '由谁创建',
      'field.openedDate': '创建时间',
      'field.assignedDate': '指派时间',
      'field.deadline': '截止日期',
      'field.resolution': '解决方案',
      'field.closedReason': '关闭原因',
      'field.steps': '描述与复现步骤',
      'field.spec': '需求描述',
      'field.verify': '验收标准',
      'attachments.label': '图片与附件',
      'attachments.empty': '详情中未发现内嵌图片或附件',
      'attachments.count': '{count} 个文件',
      'attachment.open': '打开附件 #{id}',
      'image.alt': '正文图片',
      'image.open': '预览图片：{name}',
      'image.preview': '图片预览',
      'image.close': '关闭图片预览',
      'image.zoomIn': '放大',
      'image.zoomOut': '缩小',
      'image.reset': '重置为适应窗口',
      'image.actualSize': '原始像素尺寸',
      'image.rotate': '顺时针旋转 90°',
      'image.failed': '图片加载失败',
      'error.title': '无法加载禅道数据',
      'error.notConfigured': '尚未配置禅道连接，请点击右上角「连接」填写地址和账号',
      'meta.status.active': '激活',
      'meta.status.resolved': '已解决',
      'meta.status.closed': '已关闭',
      'meta.status.unclosed': '未关闭',
      'meta.status.draft': '草稿',
      'meta.status.opened': '已创建',
      'meta.status.changing': '变更中',
      'meta.status.reviewing': '评审中',
      'meta.stage.wait': '未开始',
      'meta.stage.planned': '已计划',
      'meta.stage.projected': '已立项',
      'meta.stage.developing': '研发中',
      'meta.stage.developed': '研发完毕',
      'meta.stage.testing': '测试中',
      'meta.stage.tested': '测试完毕',
      'meta.stage.verified': '已验收',
      'meta.stage.released': '已发布',
      'meta.stage.closed': '已关闭',
    };

    const en = {
      ...panel.words.en,
      'browse.limited': 'Search and counts cover recent records from each product. Select one product and clear the search to browse older records.',
      'browse.failed': 'Some products could not be loaded. Refresh to retry.',
      'panel': 'ZenTao',
      'settings.title': 'Connect to ZenTao',
      'settings.close': 'Close',
      'settings.baseURL': 'Server URL',
      'settings.baseURL.hint': 'e.g. https://zentao.example.com/zentao',
      'settings.account': 'Account',
      'settings.password': 'Password',
      'settings.keepPassword': 'Leave blank to keep the saved password',
      'settings.allowWrites': 'Allow approved Work story creation and bug handoffs',
      'settings.save': 'Save & sign in',
      'settings.saving': 'Verifying…',
      'settings.cancel': 'Cancel',
      'actions.resolution.fixed': 'Fixed',
      'actions.resolution.wontfix': "Won't fix",
      'actions.resolution.duplicate': 'Duplicate',
      'actions.resolution.postponed': 'Postponed',
      'actions.resolution.willnotfix': 'Will not fix',
      'actions.resolution.notrepro': 'Not reproducible',
      'actions.resolution.bydesign': 'By design',
      'actions.closedReason.done': 'Done',
      'actions.closedReason.duplicate': 'Duplicate',
      'actions.closedReason.postponed': 'Postponed',
      'actions.closedReason.willnotdo': 'Will not do',
      'actions.closedReason.cancel': 'Cancelled',
      'actions.closedReason.bydesign': 'By design',
      'history.title': 'History',
      'history.jump': 'View history',
      'history.empty': 'No history yet.',
      'history.unavailable': 'This ZenTao API did not return history.',
      'history.more': 'Show later entries ({count})',
      'history.changes': 'Field changes',
      'history.unknownActor': 'Unknown user',
      'history.action.opened': 'Created',
      'history.action.assigned': 'Assigned',
      'history.action.assignedTo': 'Assigned to {name}',
      'history.action.confirmed': 'Confirmed',
      'history.action.resolved': 'Resolved',
      'history.action.closed': 'Closed',
      'history.action.activated': 'Reactivated',
      'history.action.edited': 'Edited',
      'history.action.commented': 'Added a comment',
      'history.action.changed': 'Changed',
      'history.action.reviewed': 'Reviewed',
      'history.action.unknown': 'Updated the record',
      'field.title': 'Title',
      'field.status': 'Status',
      'field.stage': 'Stage',
      'field.severity': 'Severity',
      'field.pri': 'Priority',
      'field.type': 'Type',
      'field.estimate': 'Estimate',
      'field.assignedTo': 'Assigned to',
      'field.openedBy': 'Opened by',
      'field.openedDate': 'Opened',
      'field.assignedDate': 'Assigned',
      'field.deadline': 'Deadline',
      'field.resolution': 'Resolution',
      'field.closedReason': 'Closed reason',
      'field.steps': 'Description & repro steps',
      'field.spec': 'Description',
      'field.verify': 'Acceptance criteria',
      'attachments.label': 'Images & attachments',
      'attachments.empty': 'No embedded images or attachments found',
      'attachments.count': '{count} files',
      'attachment.open': 'Open attachment #{id}',
      'image.alt': 'Inline image',
      'image.open': 'Preview image: {name}',
      'image.preview': 'Image preview',
      'image.close': 'Close image preview',
      'image.zoomIn': 'Zoom in',
      'image.zoomOut': 'Zoom out',
      'image.reset': 'Reset to fit',
      'image.actualSize': 'Actual pixel size',
      'image.rotate': 'Rotate 90° clockwise',
      'image.failed': 'Could not load image',
      'error.title': 'Cannot load ZenTao data',
      'error.notConfigured': 'No ZenTao connection configured — click "Connect" to fill in the server URL and account',
      'meta.status.active': 'Active',
      'meta.status.resolved': 'Resolved',
      'meta.status.closed': 'Closed',
      'meta.status.unclosed': 'Unclosed',
      'meta.status.draft': 'Draft',
      'meta.status.opened': 'Opened',
      'meta.status.changing': 'Changing',
      'meta.status.reviewing': 'Reviewing',
      'meta.stage.wait': 'Wait',
      'meta.stage.planned': 'Planned',
      'meta.stage.projected': 'Projected',
      'meta.stage.developing': 'Developing',
      'meta.stage.developed': 'Developed',
      'meta.stage.testing': 'Testing',
      'meta.stage.tested': 'Tested',
      'meta.stage.verified': 'Verified',
      'meta.stage.released': 'Released',
      'meta.stage.closed': 'Closed',
    };

    /** One JSON call through the Host proxy route. */
    async function api(action, args, signal) {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action, args: args ?? {} }),
        signal,
      });
      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('json')) throw new Error(`代理返回了非 JSON 响应（HTTP ${response.status}）`);
      const payload = await response.json();
      if (!payload.ok) throw new Error(payload.message ?? String(payload.code ?? '未知错误'));
      return payload;
    }

    const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp']);

    function previewFileUrl(id) {
      return `${FILE_PREFIX}${id}?preview=1`;
    }

    function resolveWebUrl(value, base) {
      if (!value?.trim()) return null;
      try {
        const url = new URL(value, base);
        if ((url.protocol === 'http:' || url.protocol === 'https:') && !url.username && !url.password) return url;
      } catch { /* Invalid relative or absolute address. */ }
      return null;
    }

    function richImageSource(src, base) {
      const url = resolveWebUrl(src, base);
      if (url && base && url.origin === base.origin && url.pathname.startsWith(base.pathname)) {
        const file = /^file-read-(\d+)(?:\.[a-z0-9]+)?$/i.exec(url.pathname.slice(base.pathname.length));
        if (file) return previewFileUrl(file[1]);
      }
      if (/^data:image\/(?:png|jpeg|gif|webp|bmp);base64,/i.test(src)) return src;
      return url?.href ?? null;
    }

    const RICH_TEXT_TAGS = new Set(
      'a b blockquote br caption code col colgroup dd del div dl dt em h1 h2 h3 h4 h5 h6 hr i li mark ol p pre s small span strong sub sup table tbody td tfoot th thead tr u ul'.split(' '),
    );
    const RICH_TEXT_OMIT = new Set(['script', 'style', 'iframe', 'object', 'embed', 'template', 'noscript', 'form']);
    const RICH_TEXT_STYLE = [
      'fontSize', 'fontStyle', 'fontWeight', 'lineHeight',
      'textAlign', 'textDecoration', 'verticalAlign', 'whiteSpace', 'paddingLeft', 'width',
    ];

    /** Render formatting from an inert document fragment with explicit tags and attributes. */
    function renderRichText(nodes, t, base) {
      return Array.from(nodes, (node, key) => {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent;
        if (!(node instanceof HTMLElement) || RICH_TEXT_OMIT.has(node.localName)) return null;
        if (node.localName === 'img') {
          const src = richImageSource(node.getAttribute('src')?.trim() ?? '', base);
          const alt = node.getAttribute('alt') || t('image.alt');
          const width = node.getAttribute('width')?.trim() ?? '';
          const size = /^\d+(?:\.\d+)?%?$/.test(width) ? (width.endsWith('%') ? width : `${width}px`) : undefined;
          return h(PreviewImage, { key, t, src, alt, width: node.style.width || size });
        }

        const children = node.childNodes.length > 0 ? renderRichText(node.childNodes, t, base) : undefined;
        // A linked image has its own button, so its surrounding link becomes formatting.
        const tag = node.localName === 'a' && node.querySelector('img') ? 'span' : node.localName;
        if (!RICH_TEXT_TAGS.has(tag)) return h(React.Fragment, { key }, children);
        const style = {};
        for (const property of RICH_TEXT_STYLE) {
          if (node.style[property]) style[property] = node.style[property];
        }
        const props = { key, style, title: node.getAttribute('title') ?? undefined };
        if (tag === 'a') {
          props.href = resolveWebUrl(node.getAttribute('href'), base)?.href;
          props.target = '_blank';
          props.rel = 'noopener noreferrer';
        }
        if (tag === 'td' || tag === 'th') {
          props.colSpan = node.getAttribute('colspan') ?? undefined;
          props.rowSpan = node.getAttribute('rowspan') ?? undefined;
        }
        return h(tag, props, children);
      });
    }

    function RichText({ t, html, baseURL }) {
      const base = resolveWebUrl(baseURL ? `${baseURL.replace(/\/+$/, '')}/` : '');
      const template = document.createElement('template');
      template.innerHTML = html;
      return h('div', { className: 'zentao-steps' }, renderRichText(template.content.childNodes, t, base));
    }

    function formatDateTime(value) {
      if (!value || typeof value !== 'string') return null;
      const parsed = Date.parse(value.includes('T') ? value : value.replace(' ', 'T'));
      if (Number.isNaN(parsed)) return value;
      return new Date(parsed).toLocaleString();
    }

    function ConnectionDialog({ t, status, needsAuth, message, onClose, onSaved }) {
      const [baseURL, setBaseURL] = React.useState(status?.baseURL ?? '');
      const [account, setAccount] = React.useState(status?.account ?? '');
      const [password, setPassword] = React.useState('');
      const [allowWrites, setAllowWrites] = React.useState(status?.allowWrite ?? status?.allowWrites ?? false);
      const requiresPassword = needsAuth || !status?.configured || baseURL !== status.baseURL || account !== status.account;
      return h(panel.ConnectionForm, {
        title: t('settings.title'), closeLabel: t('settings.close'), cancelLabel: t('settings.cancel'),
        saveLabel: t('settings.save'), savingLabel: t('settings.saving'), onClose, onSaved, message,
        disabled: !baseURL.trim() || !account.trim() || (requiresPassword && !password),
        onSave: signal => api('saveConnection', { baseURL, account, password: password || undefined, allowWrite: allowWrites }, signal),
      }, busy => h(React.Fragment, null,
        h('label', null, h('span', null, t('settings.baseURL')), h(panel.Field, {
          name: 'baseURL', required: true, disabled: busy, value: baseURL, placeholder: t('settings.baseURL.hint'),
          onChange: event => setBaseURL(event.target.value), 'data-modal-autofocus': '',
        })),
        h('label', null, h('span', null, t('settings.account')), h(panel.Field, {
          name: 'account', required: true, disabled: busy, value: account, autoComplete: 'off',
          onChange: event => setAccount(event.target.value),
        })),
        h('label', null, h('span', null, t('settings.password')), h(panel.Field, {
          name: 'password', type: 'password', required: requiresPassword, disabled: busy, value: password,
          placeholder: requiresPassword ? '' : t('settings.keepPassword'), autoComplete: 'new-password',
          onChange: event => setPassword(event.target.value),
        })),
        h('div', { className: 'eden-service-form-switch' },
          h('span', null, t('settings.allowWrites')),
          h(Switch, { label: t('settings.allowWrites'), checked: allowWrites, disabled: busy, onChange: setAllowWrites }))));
    }

    function PreviewImage({ t, src, alt, width, thumbnail = false }) {
      const [status, setStatus] = React.useState('loading');
      const [open, setOpen] = React.useState(false);
      const closePreview = React.useCallback(() => setOpen(false), []);
      if (!src || status === 'failed') {
        return h('span', { className: 'zentao-image-failed', role: 'status', title: alt }, t('image.failed'));
      }
      return h(React.Fragment, null,
        h('button', {
          type: 'button',
          className: `zentao-image-button ${thumbnail ? 'zentao-attachment-frame' : 'zentao-inline-image'}`,
          style: width ? { width } : undefined,
          'aria-label': t('image.open', { name: alt }),
          'aria-haspopup': 'dialog',
          disabled: status !== 'ready',
          onClick: (event) => {
            event.currentTarget.focus();
            setOpen(true);
          },
        }, h('img', {
          src, alt, loading: thumbnail ? 'lazy' : undefined, referrerPolicy: 'no-referrer',
          onLoad: () => setStatus('ready'),
          onError: () => setStatus('failed'),
        })),
        open ? createPortal(h(panel.ImageViewer, {
          key: src, src, alt, onClose: closePreview,
          labels: {
            dialog: t('image.preview'), close: t('image.close'), zoomIn: t('image.zoomIn'), zoomOut: t('image.zoomOut'),
            reset: t('image.reset'), actualSize: t('image.actualSize'), rotate: t('image.rotate'),
          },
        }), document.body) : null,
      );
    }

    /** Attachments section of the detail pane. */
    function Attachments({ t, richFiles }) {
      if (!richFiles || richFiles.length === 0) {
        return h('div', { className: 'zentao-attachments-empty' }, t('attachments.empty'));
      }
      return h('div', { className: 'zentao-attachments' },
        h('div', { className: 'zentao-section-label' }, `${t('attachments.label')} · ${t('attachments.count', { count: richFiles.length })}`),
        h('div', { className: 'zentao-attachment-grid' }, richFiles.map((file) => {
          const ext = String(file.extension ?? '').trim().replace(/^\./, '').toLowerCase();
          const isImage = IMAGE_EXTENSIONS.has(ext);
          const url = `${FILE_PREFIX}${file.id}`;
          const name = file.title || (ext ? `#${file.id} .${ext}` : `#${file.id}`);
          return h('div', { className: 'zentao-attachment', key: file.id },
            isImage
              ? h(PreviewImage, { t, src: previewFileUrl(file.id), alt: name, thumbnail: true })
              : h('a', { href: url, target: '_blank', rel: 'noreferrer', className: 'zentao-attachment-link' },
                  `${t('attachment.open', { id: file.id })}`),
            h('span', { className: 'zentao-attachment-name', title: name }, name),
          );
        })),
      );
    }

    const HISTORY_PAGE_SIZE = 8;

    function RecordHistory({ t, history, baseURL, names, headingRef }) {
      const [limit, setLimit] = React.useState(HISTORY_PAGE_SIZE);
      const title = t('history.title');
      const person = account => names?.get(account) || account;
      const valueLabel = (field, value) => {
        if (!value) return '—';
        if (field === 'assignedTo') return person(value);
        const key = field === 'status' || field === 'stage' ? `meta.${field}.${value}` : `actions.${field}.${value}`;
        return Object.hasOwn(zh, key) ? t(key) : value;
      };
      return h('section', { className: 'zentao-section zentao-history', 'aria-label': title },
        h('h3', { className: 'zentao-history-title', tabIndex: -1, ref: headingRef }, title),
        !history?.length ? h('p', { className: 'zentao-history-empty' }, t(history ? 'history.empty' : 'history.unavailable'))
          : h('ol', { className: 'zentao-history-list' }, history.slice(0, limit).map(entry => {
              const actionKey = `history.action.${entry.action}`;
              const action = entry.assignee
                ? t('history.action.assignedTo', { name: person(entry.assignee) })
                : t(Object.hasOwn(zh, actionKey) ? actionKey : 'history.action.unknown');
              return h('li', { className: 'zentao-history-item', key: entry.id },
                h('div', { className: 'zentao-history-entry' },
                  h('strong', null, person(entry.actor) || t('history.unknownActor')),
                  h('span', { className: 'zentao-history-action' }, action),
                  entry.date ? h('time', { dateTime: entry.date.replace(' ', 'T') }, formatDateTime(entry.date)) : null,
                ),
                entry.comment ? h('div', { className: 'zentao-history-comment' },
                  h(RichText, { t, html: entry.comment, baseURL })) : null,
                entry.changes.length ? h('details', { className: 'zentao-history-changes' },
                  h('summary', null, t('history.changes')),
                  h('dl', null, entry.changes.map(({ field, before, after }, index) =>
                    h('div', { key: index },
                      h('dt', null, t(`field.${field}`)),
                      h('dd', null, valueLabel(field, before), ' → ', valueLabel(field, after)),
                    ),
                  )),
                ) : null,
              );
            })),
        history?.length > limit ? h(Button, {
          variant: 'outline', size: 'sm', className: 'zentao-history-more',
          onClick: () => setLimit(value => value + HISTORY_PAGE_SIZE),
        }, t('history.more', { count: Math.min(HISTORY_PAGE_SIZE, history.length - limit) })) : null,
      );
    }


    const probe = signal => api('checkConnection', {}, signal).then(result => result.state);
    const tabs = [['assignedToMe', '指派给我'], ['unclosed', '未关闭'], ['all', '全部'], ['openedByMe', '由我创建']];
    function statusLabel(t, value) {
      return Object.hasOwn(zh, 'meta.status.' + value) ? t('meta.status.' + value) : value || '—';
    }

    function Detail({ t, ctx, item, kind, product, baseURL, revision }) {
      const read = panel.useRead(api, kind, { [kind + 'Id']: item.id }, revision);
      if (!read.value) return h(panel.ReadState, { read });
      const record = read.value[kind];
      const status = statusLabel(t, record.status);
      const label = kind === 'bug' ? 'Bug' : '研发需求';
      const prompt = '请用 zentao-workflow 查看禅道' + label + ' #' + record.id + '「' + record.title + '」。\n产品：' + product +
        '；状态：' + status + '。\n请先审阅详情、历史备注和截图，结合相关代码分析原因。如需撰写交接备注并指派，我会补充接收人。';
      const sections = kind === 'bug' ? [['描述', record.description], ['复现步骤', record.steps]]
        : [['需求描述', record.spec], ['验收标准', record.verify]];
      return h(React.Fragment, null,
        h('header', { className: 'ep-detail-head' },
          h('div', null,
            h('div', { className: 'ep-meta' }, h('code', null, '#' + record.id), h('span', { className: 'ep-pill' }, product), status),
            h('h2', null, record.title),
            h('div', { className: 'ep-meta' }, h('span', null, '指派给 ' + (record.assignedTo || '—')),
              h('span', null, '创建人 ' + (record.openedBy || '—')), h('span', null, '优先级 ' + (record.pri || '—')),
              record.severity && h('span', null, '严重程度 ' + record.severity))),
          h(panel.DiscussInChat, { ctx, prompt, newSession: true })),
        sections.filter(([, html]) => html).map(([heading, html]) => h('section', { key: heading },
          h('h3', null, heading), h(RichText, { t, html, baseURL }))),
        read.value.richFiles?.length ? h(Attachments, { t, richFiles: read.value.richFiles }) : null,
        h(RecordHistory, { t, history: read.value.history, baseURL }));
    }

    function StoryRequest({ ctx, productId, products }) {
      const product = products.find(item => String(item.id) === String(productId));
      const scope = product ? '所属产品：' + product.name + ' #' + product.id + '。' : '请先协助我选择所属产品。';
      const prompt = '我想提一条禅道研发需求。' + scope + '\n请用 zentao-workflow 和 zentao_draft_story 整理草稿，核对评审人、需求描述和验收标准。'
        + '待我确认后，再用 zentao_create_story 发起创建审批。\n\n需求背景与目标：';
      return h(panel.DiscussInChat, { ctx, prompt, label: '提需求', secondary: true });
    }

    function Panel({ ctx, t }) {
      const connection = panel.useConnection(probe);
      const { state } = connection;
      const [revision, refresh] = React.useReducer(n => n + 1, 0);
      const [kind, setKind] = React.useState('bug');
      const [selectedProduct, setProduct] = React.useState('all');
      const [view, setView] = React.useState('assignedToMe');
      const [query, setQuery] = React.useState('');
      const [page, setPage] = React.useState(1);
      const [catalog, setCatalog] = React.useState(null);
      const [selection, select] = React.useState(null);
      const [detailOpen, setDetailOpen] = React.useState(false);
      const listRef = React.useRef(null);
      const navigate = next => {
        setPage(next);
        select(null);
        setDetailOpen(false);
        if (listRef.current) listRef.current.scrollTop = 0;
      };
      const change = setter => value => { setter(value); navigate(1); };
      const products = (catalog?.initial === state.products ? catalog?.products : state.products) ?? [];
      const productId = products.some(p => String(p.id) === selectedProduct) ? selectedProduct : 'all';
      const productName = row => row.productName || products.find(p => String(p.id) === String(row.product))?.name || String(row.product ?? '—');
      const read = panel.useRead(api, kind === 'bug' ? 'productBugs' : 'productStories',
        state.status === 'ready' ? { productId, view, query, page } : null, revision, true);
      const data = read.value;
      React.useEffect(() => {
        if (data?.products) setCatalog({ initial: state.products, products: data.products });
      }, [data, state.products]);
      const rows = data?.items ?? [];
      const current = rows.find(row => row.id === selection) ?? rows[0];
      return h('section', { className: 'eden-service-panel' },
        h(panel.PanelHeader, { t, title: t('panel'), state, onConnect: connection.show, onRefresh: () => { navigate(1); refresh(); },
          action: state.status === 'ready' && h(StoryRequest, { ctx, productId, products }),
          controls: h(React.Fragment, null, h('select', { value: productId, 'aria-label': '产品', onChange: e => change(setProduct)(e.target.value) },
            h('option', { value: 'all' }, '全部产品'), products.map(p => h('option', { key: p.id, value: p.id }, p.name))),
            h(panel.Segment, { options: [['bug', 'Bug'], ['story', '研发需求']], value: kind, onChange: change(setKind) })) }),
        h(panel.ConnectionState, { t, state, onConnect: connection.show, retry: connection.check }),
        state.status === 'ready' && h(React.Fragment, null,
          h(panel.BrowseBar, { tabs, counts: data?.counts, view, setView: change(setView), query, setQuery: change(setQuery), placeholder: '搜索标题、编号或关键词...' }),
          h(panel.ReadState, { read }),
          data?.failedProductIds.length > 0 && h('p', { role: 'status', className: 'ep-notice' }, t('browse.failed')),
          data?.incompleteProductIds.length > 0 && h('p', { className: 'ep-notice' }, t('browse.limited')),
          h('div', { className: 'ep-split', 'data-detail-open': detailOpen },
            h('div', { className: 'ep-list-pane' },
              h('div', { className: 'ep-list', ref: listRef }, rows.map(row =>
                h('button', { type: 'button', className: 'ep-row', key: row.id, 'aria-pressed': current?.id === row.id, onClick: () => { select(row.id); setDetailOpen(true); } },
                  h('span', { className: 'ep-meta' }, h('code', null, '#' + row.id), productId === 'all' && h('span', { className: 'ep-pill' }, productName(row)), row.updated),
                  h('strong', null, row.title), h('span', { className: 'ep-meta' }, h('i', { className: 'ep-dot' }), h('span', null, statusLabel(t, row.status)),
                    h('span', null, 'P' + (row.pri || '—')), row.severity && h('span', null, 'S' + row.severity), h('span', null, row.assignedTo || '未指派')))),
                data && !rows.length && h(panel.EmptyState, { title: '没有匹配的工单' })),
              h(panel.Pagination, { t, page: data?.page ?? page, totalPages: data?.totalPages, total: data?.total,
                pageSize: data?.pageSize, hasMore: data?.hasMore, loading: read.loading, onChange: navigate })),
            h('article', { className: 'ep-detail' }, h(panel.BackToList, { t, open: detailOpen, onBack: () => setDetailOpen(false), listRef }),
              current && h(Detail, { key: kind + current.id, ctx, t, kind, item: current, product: productName(current), baseURL: state.connection.baseURL, revision })))),
        connection.open && h(ConnectionDialog, { t, status: state.connection, needsAuth: state.status === 'needs-auth', message: state.message,
          onClose: connection.close, onSaved: saved => { change(setProduct)('all'); refresh(); connection.accept(saved.connection, saved.products); } }));
    }

    return {
      inject: ['slots', 'locale', 'layout', 'sessions', 'conversation', 'uiWorkspace'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(ns, { zh, en }), panelId + ': locale');
        const t = ctx.locale.bind(ns);
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: panelId, locale: ns },
          () => h(Panel, { ctx, t })));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: panelId, order: 20, locale: ns, label: () => t('panel'),
        }, panel.Icon));
      },
    };
  },
});
