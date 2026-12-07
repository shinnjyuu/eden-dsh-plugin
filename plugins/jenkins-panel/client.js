window.__ModuleLoader__.load({
  id: '@local/jenkins-panel',
  factory(require) {
    const React = require('react');
    const primitives = require('@deepseek-ai/dsh-client-ui-primitives/client');
    const { Modal } = primitives;
    // @eden-panel-ui
    const h = React.createElement;
    const panelId = 'jenkins';
    const ns = 'jenkins.panel';
    const zh = {
      ...panel.words.zh,
      'browse.select-job': '选择一个服务查看流水线详情',
      'browse.select-build': '选择一次构建查看详情',
      panel: 'Jenkins', connection: '连接 Jenkins', save: '验证并保存', cancel: '取消', close: '关闭',
      saving: '正在验证…', connectFirst: '连接 Jenkins 后查看任务和构建记录。',
      address: '服务器地址', username: '用户名', auth: '认证方式', password: '密码', token: 'API Token',
      'status.queued': '已排队', 'status.running': '运行中', 'status.success': '成功', 'status.failure': '失败',
      'status.unstable': '不稳定', 'status.cancelled': '已取消', 'status.not-built': '未构建',
      'status.no-build': '暂无构建', 'status.uncertain': '待核对', 'status.unknown': '状态未知',
    };
    const en = {
      ...panel.words.en,
      'browse.select-job': 'Select a job to view its pipeline',
      'browse.select-build': 'Select a build to view its details',
      panel: 'Jenkins', connection: 'Connect to Jenkins', save: 'Verify and save', cancel: 'Cancel', close: 'Close',
      saving: 'Verifying…', connectFirst: 'Connect to Jenkins to browse jobs and builds.',
      address: 'Server URL', username: 'Username', auth: 'Authentication', password: 'Password', token: 'API token',
      'status.queued': 'Queued', 'status.running': 'Running', 'status.success': 'Succeeded', 'status.failure': 'Failed',
      'status.unstable': 'Unstable', 'status.cancelled': 'Cancelled', 'status.not-built': 'Not built',
      'status.no-build': 'No builds yet', 'status.uncertain': 'Check submission', 'status.unknown': 'Unknown',
    };

    async function api(action, args, signal) {
      const response = await fetch('/jenkins-api', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action, args }),
        signal,
      });
      const data = await response.json();
      if (!data.ok) {
        const error = new Error(data.message);
        error.code = data.code;
        throw error;
      }
      return data.value;
    }

    function ConnectionDialog({ t, connection, message, onClose, onSaved }) {
      const [baseURL, setBaseURL] = React.useState(connection?.baseURL ?? '');
      const [username, setUsername] = React.useState(connection?.username ?? '');
      const [authMode, setAuthMode] = React.useState(connection?.authMode ?? 'password');
      const [secret, setSecret] = React.useState('');
      return h(panel.ConnectionForm, {
        title: t('connection'), closeLabel: t('close'), cancelLabel: t('cancel'),
        saveLabel: t('save'), savingLabel: t('saving'), onClose, onSaved, message,
        disabled: !baseURL.trim() || !username.trim() || !secret,
        onSave: signal => api('saveConnection', { baseURL, username, authMode, secret }, signal),
      }, busy => h(React.Fragment, null,
        h('label', null, h('span', null, t('address')), h(panel.Field, {
          name: 'baseURL', type: 'url', required: true, disabled: busy, value: baseURL,
          onChange: event => setBaseURL(event.target.value), placeholder: 'http://jenkins.example/jenkins',
          'data-modal-autofocus': '',
        })),
        h('label', null, h('span', null, t('username')), h(panel.Field, {
          name: 'username', required: true, disabled: busy, autoComplete: 'off', value: username,
          onChange: event => setUsername(event.target.value),
        })),
        h('label', null, h('span', null, t('auth')), h(panel.Field, {
          as: 'select',
          name: 'authMode', value: authMode, disabled: busy,
          onChange: event => { setAuthMode(event.target.value); setSecret(''); },
        }, h('option', { value: 'password' }, t('password')), h('option', { value: 'token' }, t('token')))),
        h('label', null, h('span', null, t(authMode)), h(panel.Field, {
          name: 'secret', type: 'password', required: true, disabled: busy, autoComplete: 'new-password',
          value: secret, onChange: event => setSecret(event.target.value),
        }))));
    }


    const probe = signal => api('checkConnection', {}, signal);
    const modes = [['recent', '发版动态'], ['jobs', '服务与流水线']];
    const tabs = [['all', '全部'], ['running', '构建中'], ['failure', '失败'], ['success', '成功']];

    function relativeTime(timestamp) {
      if (!timestamp) return '';
      const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
      if (minutes < 1) return '刚刚';
      if (minutes < 60) return minutes + ' 分钟前';
      if (minutes < 1440) return Math.floor(minutes / 60) + ' 小时前';
      return new Date(timestamp).toLocaleDateString();
    }

    function LogModal({ ctx, t, job, build, connectionId, onClose }) {
      const read = panel.useRead(api, 'log', { job, buildNumber: build.number, connectionId });
      const [copied, setCopied] = React.useState('');
      const prompt = '请用 jenkins-ops 分析 Jenkins 任务 ' + job + ' #' + build.number + '（' + t('status.' + build.status) +
        '）的构建日志与阶段，核对执行结果。如有异常，请指出原因、证据和下一步。';
      return h(Modal, { open: true, title: '构建日志 · ' + job + ' #' + build.number, closeLabel: t('close'),
        className: 'ep-log-dialog', onClose, footer: h(React.Fragment, null,
          h('span', { role: 'status' }, copied),
          h('button', { type: 'button', className: 'ep-button', disabled: !read.value?.text, onClick: async () => {
            try { await navigator.clipboard.writeText(read.value.text); setCopied('已复制日志'); } catch { setCopied('请选中日志复制'); }
          } }, '复制日志'), h(panel.DiscussInChat, { ctx, prompt, onOpen: onClose })) },
        h('p', { className: 'ep-meta' }, t('status.' + build.status), read.value?.truncated && '显示日志末段'),
        h(panel.ReadState, { read }), read.value && h('pre', { className: 'ep-log' }, read.value.text || '暂无日志输出'));
    }

    function Detail({ ctx, t, job, build, connectionId, revision, onLog }) {
      const recent = Boolean(build);
      const args = { job: job.fullName, connectionId };
      const info = panel.useRead(api, 'job', recent ? null : args, revision);
      const pipeline = panel.useRead(api, 'pipeline', recent ? null : args, revision);
      const stages = panel.useRead(api, 'stages', recent ? { ...args, buildNumber: build.number } : null, revision);
      const state = t('status.' + ((build ?? info.value?.builds[0])?.status ?? 'no-build'));
      const prompt = recent
        ? '关于 Jenkins 构建 ' + job.fullName + ' #' + build.number + '（' + state + '），请用 jenkins-ops 跟踪构建并分析日志。如需回滚，请先说明依据和方案。'
        : '关于 Jenkins 服务 ' + job.fullName + '，请用 jenkins-ops 读取流水线和参数，帮我准备部署并跟踪构建，或讨论流水线配置调整。\n目标环境与要求：';
      const params = recent ? build.parameters : info.value?.parameters;
      return h(React.Fragment, null,
        h('header', { className: 'ep-detail-head' }, h('div', null,
          h('div', { className: 'ep-meta' }, h('code', null, job.fullName), (recent || info.value) && h('span', { className: 'ep-pill' }, state)),
          h('h2', null, job.name, recent && ' #' + build.number),
          recent && h('div', { className: 'ep-meta' }, h('span', null, build.trigger || '未知触发人'), h('span', null, relativeTime(build.timestamp)),
            build.duration != null && Math.round(build.duration / 1000) + ' 秒')),
          h('div', { className: 'ep-actions' }, recent && h('button', { className: 'ep-button', onClick: () => onLog(build) }, '查看日志'),
            h(panel.DiscussInChat, { ctx, prompt }))),
        recent ? h(React.Fragment, null,
          h('h3', null, '本次变更'), h('p', null, build.changes.join(' · ') || '未提供提交摘要'),
          h('h3', null, '流水线阶段'), h(panel.ReadState, { read: stages }), stages.value &&
            h('p', null, stages.value.map(s => s.name + ' · ' + s.status).join(' / ') || '未提供阶段信息'))
          : h(React.Fragment, null, h('h3', null, '流水线信息'), h(panel.ReadState, { read: pipeline }),
            [['代码仓库', 'repo'], ['默认分支', 'branch'], ['脚本路径', 'scriptPath']].map(([label, key]) =>
              h('div', { key, className: 'ep-line' }, h('span', null, label), h('code', null, pipeline.value?.[key] || '—')))),
        h('h3', null, recent ? '构建参数' : '参数定义'), !recent && h(panel.ReadState, { read: info }),
        params?.map(p => h('div', { className: 'ep-line', key: p.name }, h('code', null, p.name),
          h('span', null, recent ? p.value : [p.type, p.choices?.join(' / '), String(p.defaultValue ?? ''), p.description].filter(Boolean).join(' · ')))),
        info.value?.unsupported.map(name => h('div', { className: 'ep-line', key: name }, name, ' · 扩展参数')),
        params?.length === 0 && h('p', { className: 'ep-meta' }, '无参数'),
        !recent && h(React.Fragment, null, h('h3', null, '近期构建'), info.value?.builds.map(b =>
          h('div', { className: 'ep-line', key: b.number }, h('code', null, '#' + b.number), t('status.' + b.status),
            b.trigger, relativeTime(b.timestamp), h('button', { type: 'button', className: 'ep-button', onClick: () => onLog(b) }, '查看日志')))));
    }

    function Panel({ ctx, t }) {
      const connection = panel.useConnection(probe);
      const { state } = connection;
      const connectionId = state.connection?.id;
      const [revision, refresh] = React.useReducer(n => n + 1, 0);
      const [scope, setScope] = React.useState('');
      const [mode, setMode] = React.useState('recent');
      const [view, setView] = React.useState('all');
      const [query, setQuery] = React.useState('');
      const [page, setPage] = React.useState(1);
      const [catalog, setCatalog] = React.useState(null);
      const [selected, select] = React.useState(null);
      const [log, setLog] = React.useState(null);
      const [detailOpen, setDetailOpen] = React.useState(false);
      const listRef = React.useRef(null);
      const navigate = next => {
        setPage(next);
        select(null);
        setDetailOpen(false);
        setLog(null);
        if (listRef.current) listRef.current.scrollTop = 0;
      };
      const change = setter => value => { setter(value); navigate(1); };
      const ready = state.status === 'ready';
      const scopeArgs = scope.startsWith('view:') ? { view: scope.slice(5) } : scope ? { folder: scope.slice(7) } : {};
      const read = panel.useRead(api, 'browse', ready ? { connectionId, ...scopeArgs, mode, status: view, query, page } : null, revision, true);
      const data = read.value;
      React.useEffect(() => {
        if (!scope && data) setCatalog({ views: data.views, folders: data.folders });
      }, [scope, data]);
      const rows = data?.items ?? [];
      const current = rows.find(row => row.id === selected);
      return h('section', { className: 'eden-service-panel' },
        h(panel.PanelHeader, { t, title: 'Jenkins', state, onConnect: connection.show, onRefresh: () => { navigate(1); refresh(); },
          controls: h(React.Fragment, null, h('select', { value: scope, 'aria-label': '视图或文件夹', onChange: e => change(setScope)(e.target.value) },
            h('option', { value: '' }, '全部视图'), (catalog?.views ?? []).map(v => h('option', { key: 'v' + v, value: 'view:' + v }, v)),
            (catalog?.folders ?? []).map(f => h('option', { key: 'f' + f, value: 'folder:' + f }, f + '/'))),
            h(panel.Segment, { value: mode, options: modes, onChange: change(setMode) })) }),
        h(panel.ConnectionState, { t, state, onConnect: connection.show, retry: connection.check }),
        ready && h(React.Fragment, null,
          h(panel.BrowseBar, { tabs, counts: data?.counts, view, setView: change(setView), query, setQuery: change(setQuery),
            placeholder: mode === 'recent' ? '搜索构建、服务或分支...' : '搜索服务、流水线或分支...' }),
          h(panel.ReadState, { read }), data?.failures.length > 0 && h('p', { className: 'ep-notice' }, '未读全的目录：' + data.failures.join('、')),
          h('div', { className: 'ep-split', 'data-detail-open': detailOpen },
            h('div', { className: 'ep-list-pane' },
              h('div', { className: 'ep-list', ref: listRef }, rows.map(({ id, job, build }) => h('button', { type: 'button', className: 'ep-row',
                key: id, 'aria-pressed': current?.id === id, onClick: () => { select(id); setDetailOpen(true); } },
                h('span', { className: 'ep-meta' }, h('code', null, job.fullName), build && h('span', null, '#' + build.number), h('span', null, relativeTime(build?.timestamp))),
                h('strong', null, mode === 'recent' ? build.changes[0] || job.name : job.name),
                h('span', { className: 'ep-meta' }, h('i', { className: 'ep-dot' }), h('span', null, t('status.' + (build?.status ?? 'no-build'))),
                  (build?.branch || job.branch) && h('span', null, build?.branch || job.branch),
                  job.scriptPath && h('span', null, job.scriptPath), build?.trigger && h('span', null, build.trigger)))),
                data && !rows.length && h(panel.EmptyState, { title: mode === 'recent' ? '暂无匹配的构建' : '暂无匹配的服务' })),
              h(panel.Pagination, { t, page: data?.page ?? page, totalPages: data?.totalPages, total: data?.total,
                pageSize: data?.pageSize, loading: read.loading, onChange: navigate })),
            h('article', { className: 'ep-detail' }, h(panel.BackToList, { t, open: detailOpen, onBack: () => setDetailOpen(false), listRef }),
              current ? h(Detail, { ctx, t, job: current.job, build: mode === 'recent' ? current.build : null, connectionId, revision,
                onLog: build => setLog({ job: current.job.fullName, build }) })
                : rows.length > 0 && h(panel.EmptyState, { title: t(mode === 'recent' ? 'browse.select-build' : 'browse.select-job') })))),
        ready && log && h(LogModal, { ...log, ctx, t, connectionId, onClose: () => setLog(null) }),
        connection.open && h(ConnectionDialog, { t, connection: state.connection, message: state.message, onClose: connection.close,
          onSaved: saved => { connection.accept(saved); setCatalog(null); change(setScope)(''); refresh(); } }));
    }

    return {
      inject: ['slots', 'locale', 'layout', 'sessions', 'conversation'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(ns, { zh, en }), panelId + ': locale');
        const t = ctx.locale.bind(ns);
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: panelId, locale: ns },
          () => h(Panel, { ctx, t })));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: panelId, order: 21, locale: ns, label: () => t('panel'),
        }, panel.Icon));
      },
    };
  },
});
