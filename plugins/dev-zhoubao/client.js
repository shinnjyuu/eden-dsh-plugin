window.__ModuleLoader__.load({
  id: '@local/dev-zhoubao',
  factory(require) {
    const React = require('react');
    const primitives = require('@deepseek-ai/dsh-client-ui-primitives/client');
    // @eden-panel-ui
    const h = React.createElement;
    const panelId = 'dev-zhoubao';
    const ns = 'dev-zhoubao.panel';
    const platforms = {
      local: ['本机', ''], gitlab: ['GitLab', 'https://gitlab.com'], gitea: ['Gitea', 'https://gitea.com'],
      github: ['GitHub', 'https://api.github.com'], gitee: ['Gitee', 'https://gitee.com'], gitcode: ['GitCode', 'https://api.gitcode.com'],
    };
    const zh = { ...panel.words.zh, panel: '周报', settings: '仓库配置', count: '{n} 个源', add: '添加仓库源', edit: '编辑',
      remove: '删除', confirm: '确认删除', cancel: '取消', close: '关闭', save: '验证并保存', saving: '正在验证…',
      enable: '启用', disable: '停用', enabled: '已启用', disabled: '已停用', local: '本机', provider: '仓库类型', name: '名称',
      address: '平台地址', account: 'GitLab 账号', auth: '认证方式', password: '密码', token: '访问令牌',
      keep: '留空保留已保存的凭据', insecure: '这是可信内网，允许用 HTTP 传输密码',
      paths: '本机目录（每行一个绝对路径）', depth: '扫描深度（1–4 层）', emails: '提交邮箱（可选，逗号分隔）',
      repos: '限定仓库（可选，每行一个 owner/repo）', repoLocal: '限定仓库（可选，每行一个仓库名或 owner/repo）',
      localHint: '留空时使用每个仓库的 git config user.email。', remoteHint: '留空时使用平台账号的提交身份。',
      noSources: '尚未配置仓库源', allOff: '所有仓库源均已停用', refresh: '刷新提交', discuss: '去对话生成周报',
      stats: '提交统计', totals: '次提交 · {n} 个活跃项目', group: '{n} 个提交', empty: '此周期没有提交', partial: '部分仓库读取失败', failed: '读取失败', enabledSources: '已有启用的仓库源',
      noData: '已读取的仓库中没有匹配提交', thisWeek: '本周', lastWeek: '上周' };
    const en = { ...panel.words.en, panel: 'Weekly report', settings: 'Repositories', count: '{n} enabled', add: 'Add source',
      edit: 'Edit', remove: 'Delete', confirm: 'Confirm deletion', cancel: 'Cancel', close: 'Close', save: 'Verify and save',
      saving: 'Verifying…', enable: 'Enable', disable: 'Disable', enabled: 'Enabled', disabled: 'Disabled', local: 'Local',
      provider: 'Source type', name: 'Name', address: 'Platform URL', account: 'GitLab account', auth: 'Authentication',
      password: 'Password', token: 'Access token', keep: 'Leave blank to keep the saved credential',
      insecure: 'Trusted intranet — allow sending the password over HTTP', paths: 'Local directories (one absolute path per line)',
      depth: 'Scan depth (1–4 levels)', emails: 'Commit emails (optional, comma-separated)',
      repos: 'Limit repositories (optional, one owner/repo per line)', repoLocal: 'Limit repositories (optional, one name or owner/repo per line)',
      localHint: 'Defaults to git config user.email in each repository.', remoteHint: 'Defaults to your platform identity.',
      noSources: 'No repository sources configured', allOff: 'All repository sources are disabled', refresh: 'Refresh commits',
      discuss: 'Prepare report in chat', stats: 'Commit statistics', totals: 'commits · {n} active projects',
      group: '{n} commits', empty: 'No commits in this period', partial: 'Some repositories could not be read', failed: 'Read failed', enabledSources: 'Repository sources enabled',
      noData: 'No matching commits in the available results', thisWeek: 'This week', lastWeek: 'Last week' };

    async function api(action, args, signal) {
      const response = await fetch('/dev-zhoubao/api', {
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

    const providerName = (value, t) => value === 'local' ? t('local') : platforms[value][0];
    function SourceForm({ t, source, onBack, onSaved }) {
      const [form, setForm] = React.useState(() => ({
        provider: source?.provider ?? 'local', name: source?.name ?? '', baseURL: source?.baseURL ?? '',
        account: source?.account ?? '', authMode: source?.authMode ?? 'oauth', secret: '', allowInsecure: false,
        localPaths: source?.localPaths.join('\n') ?? '', maxDepth: source?.maxDepth ?? 2,
        commitEmails: source?.commitEmails.join(', ') ?? '', repos: source?.repos.join('\n') ?? '',
      }));
      const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
      const local = form.provider === 'local';
      const oauth = form.provider === 'gitlab' && form.authMode === 'oauth';
      const canKeep = source?.hasSecret && source.provider === form.provider && source.baseURL === form.baseURL
        && source.authMode === (oauth ? 'oauth' : 'pat') && source.account === form.account;
      const insecure = oauth && form.secret && /^http:/iu.test(form.baseURL);
      return h(panel.ConnectionForm, {
        title: t(source ? 'edit' : 'add'), closeLabel: t('close'), cancelLabel: t('cancel'), saveLabel: t('save'),
        savingLabel: t('saving'), onClose: onBack, onSaved,
        disabled: local ? !form.localPaths.trim() : (!form.baseURL.trim() || (oauth && !form.account.trim()) ||
          (!form.secret && !canKeep) || (insecure && !form.allowInsecure)),
        onSave: signal => api('saveSource', { ...form, id: source?.id, authMode: oauth ? 'oauth' : 'pat' }, signal),
      }, busy => {
        function field(key, label, extra = {}, hint) {
          return h('label', null, h('span', null, t(label)), h(panel.Field, { name: key, disabled: busy,
            value: form[key], onChange: e => set(key, e.target.value), ...extra }), hint && h('small', null, t(hint)));
        }
        return h(React.Fragment, null,
          h('label', null, h('span', null, t('provider')), h(panel.Field, { as: 'select', name: 'provider',
            disabled: busy || Boolean(source), value: form.provider, onChange: e => {
              const provider = e.target.value;
              setForm(prev => ({ ...prev, provider, baseURL: platforms[provider][1], account: '', secret: '', allowInsecure: false }));
            } }, Object.keys(platforms).map(p => h('option', { key: p, value: p }, providerName(p, t))))),
          field('name', 'name', { placeholder: providerName(form.provider, t) }),
          local ? h(React.Fragment, null,
            field('localPaths', 'paths', { as: 'textarea', rows: 3, required: true }),
            field('maxDepth', 'depth', { type: 'number', min: 1, max: 4, required: true }))
            : h(React.Fragment, null,
              field('baseURL', 'address', { type: 'url', required: true }),
              form.provider === 'gitlab' && h('label', null, h('span', null, t('auth')), h(panel.Field, { as: 'select',
                value: form.authMode, disabled: busy, onChange: e => setForm(prev => ({ ...prev, authMode: e.target.value, secret: '' })) },
                h('option', { value: 'oauth' }, t('password')), h('option', { value: 'pat' }, t('token')))),
              oauth && field('account', 'account', { required: true, autoComplete: 'username' }),
              field('secret', oauth ? 'password' : 'token', { type: 'password', required: !canKeep,
                autoComplete: 'new-password', placeholder: canKeep ? t('keep') : '' }),
              insecure ? h('label', null, h('input', { type: 'checkbox', disabled: busy, checked: form.allowInsecure,
                onChange: e => set('allowInsecure', e.target.checked) }), t('insecure')) : null),
          field('commitEmails', 'emails', {}, local ? 'localHint' : 'remoteHint'),
          field('repos', local ? 'repoLocal' : 'repos', { as: 'textarea', rows: 2 }));
      });
    }

    function SourceManager({ sources, t, onClose, onChange }) {
      const [editor, edit] = React.useState(undefined);
      const [confirm, setConfirm] = React.useState(null);
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState('');
      const operation = React.useRef(null);
      React.useEffect(() => () => operation.current?.abort(), []);
      async function mutate(action, args) {
        if (operation.current) return;
        const controller = new AbortController();
        operation.current = controller;
        setBusy(true);
        setError('');
        try {
          await api(action, args, controller.signal);
          if (!controller.signal.aborted) { setConfirm(null); onChange(); }
        } catch (failure) {
          if (!controller.signal.aborted) setError(failure.message);
        } finally {
          operation.current = null;
          if (!controller.signal.aborted) setBusy(false);
        }
      }
      if (editor !== undefined) return h(SourceForm, { source: editor, t, onBack: () => edit(undefined),
        onSaved: () => { edit(undefined); onChange(); } });
      const button = (label, fn, extra) => h(primitives.Button, { size: 'sm', variant: 'outline', disabled: busy,
        onClick: fn, ...extra }, t(label));
      return h(panel.Modal, { open: true, title: t('settings'), closeLabel: t('close'), onClose: () => { if (!busy) onClose(); },
        className: 'eden-service-dialog', footer: button('add', () => { setError(''); edit(null); }) },
        h('div', { className: 'eden-service-form' }, !sources.length && h('p', null, t('noSources')),
          sources.map(s => h('section', { key: s.id, className: 'dz-source' },
            h('div', { className: 'dz-source-heading' }, h('span', { className: 'dz-badge' }, providerName(s.provider, t)),
              h('strong', null, s.name), h('i', { className: 'ep-dot', 'data-state': s.enabled ? 'ready' : 'unconfigured' }),
              t(s.enabled ? 'enabled' : 'disabled')),
            h('small', null, s.provider === 'local' ? s.localPaths.join(' · ') : [s.baseURL, s.username].filter(Boolean).join(' · ')),
            h('div', { className: 'dz-source-controls' },
              button(s.enabled ? 'disable' : 'enable', () => mutate('toggleSource', { id: s.id, enabled: !s.enabled }),
                { 'aria-label': t(s.enabled ? 'disable' : 'enable') + ' ' + s.name }),
              button('edit', () => { setError(''); edit(s); }, { 'aria-label': t('edit') + ' ' + s.name }),
              confirm === s.id ? h(React.Fragment, null,
                button('confirm', () => mutate('deleteSource', { id: s.id })), button('cancel', () => setConfirm(null)))
                : button('remove', () => setConfirm(s.id), { 'aria-label': t('remove') + ' ' + s.name })))),
          error && h('p', { role: 'alert' }, error)));
    }

    function Summary({ data, t }) {
      return h('div', { className: 'ep-week' },
        h('aside', { className: 'ep-stats' },
          h('h3', null, t('stats')), h('strong', null, data.totalCommits), ' ' + t('totals', { n: data.projects.length }),
          h('div', { className: 'ep-meta' }, data.range.since + ' ～ ' + data.range.until),
          h('p', { className: 'ep-meta' }, data.sources.map(s => s.name + ' ' + (s.status === 'error' ? t('failed') : s.commits)).join(' · ')),
          data.projects.map(p => h('div', { key: p.name, className: 'ep-distribution' },
            h('div', { className: 'ep-group' }, p.name, h('code', null, p.percentage + '% (' + p.commits + ')')),
            h('div', { className: 'ep-track', 'aria-hidden': true }, h('div', { style: { width: p.percentage + '%' } }))))),
        h('div', { className: 'ep-commits' }, !data.projects.length && h(panel.EmptyState, { title: t(data.incomplete ? 'noData' : 'empty') }),
          data.projects.map(p => h('section', { key: p.name },
            h('h3', { className: 'ep-group' }, p.name, h('span', { className: 'ep-meta' }, t('group', { n: p.commits }) + ' · ' + p.percentage + '%')),
            p.repositories.flatMap(r => r.commits.map(c => ({ ...c, repo: r.path, provider: r.provider })))
              .sort((a, b) => Date.parse(b.authoredDate) - Date.parse(a.authoredDate)).map(c =>
                h('div', { className: 'ep-commit', key: c.sha },
                  h('code', { title: c.sha }, c.shortId),
                  h('div', null, h('span', { title: c.message }, c.title || c.message),
                    h('div', { className: 'ep-meta' }, c.repo, data.sources.length > 1 && h('span', { className: 'dz-badge' }, providerName(c.provider, t)))),
                  h('time', { dateTime: c.authoredDate }, c.authoredDate && new Date(c.authoredDate).toLocaleString(undefined, {
                    timeZone: 'Asia/Shanghai', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
                  }))))))));
    }

    const probe = async signal => {
      const sources = await api('list', {}, signal);
      const active = sources.some(s => s.enabled);
      return { status: active ? 'ready' : 'unconfigured', connection: sources };
    };
    function Panel({ ctx, t }) {
      const connection = panel.useConnection(probe);
      const { state } = connection;
      const sources = state.connection ?? [];
      const enabled = sources.filter(s => s.enabled).length;
      const [period, setPeriod] = React.useState('本周');
      const [revision, refresh] = React.useReducer(n => n + 1, 0);
      const read = panel.useRead(api, 'collect', state.status === 'ready' ? { range: period } : null, revision, true);
      const data = read.value;
      const prompt = data && '请用 gitlab-weekly-report 生成我的' + period + '开发周报。统计周期 ' + data.range.since + ' ～ ' +
        data.range.until + '（东八区）。请读取已启用仓库源的提交和代表性差异，按项目归纳工作，并说明遗漏。';
      const headerLabel = key => key === 'service.connect' ? t('settings') + ' · ' + t('count', { n: enabled })
        : key === 'service.ready' ? t('enabledSources') : t(key);
      return h('section', { className: 'eden-service-panel' },
        h('style', null, '.dz-warnings{max-height:25%;overflow:auto}.dz-source{display:grid;gap:6px;overflow-wrap:anywhere}.dz-source-heading,.dz-source-controls{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.dz-badge{font-size:11px;border:1px solid currentColor;border-radius:4px;padding:0 4px;color:var(--dsw-alias-label-secondary)}'),
        h(panel.PanelHeader, { t: headerLabel, title: t('panel'), state, onConnect: connection.show,
          onRefresh: refresh, refreshLabel: t('refresh'), controls: h(panel.Segment, { value: period,
            options: [['本周', t('thisWeek')], ['上周', t('lastWeek')]], onChange: setPeriod }),
          action: h(panel.DiscussInChat, { ctx, prompt, label: t('discuss') }) }),
        h(panel.ConnectionState, { t: key => key === 'service.connect' ? t('settings')
          : key === 'service.unconfigured' ? t(sources.length ? 'allOff' : 'noSources') : t(key),
          state, onConnect: connection.show, retry: connection.check }),
        h(panel.ReadState, { read }),
        data?.incomplete && h('details', { className: 'ep-notice dz-warnings' }, h('summary', null, t('partial') + ' (' + data.warnings.length + ')'),
          h('ul', null, data.warnings.map((w, i) => h('li', { key: i }, w)))),
        data && h(Summary, { data, t }),
        connection.open && h(SourceManager, { sources, t, onClose: connection.close,
          onChange: () => { connection.check(); refresh(); } }));
    }

    return {
      inject: ['slots', 'locale', 'layout', 'sessions', 'conversation'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(ns, { zh, en }), panelId + ': locale');
        const t = ctx.locale.bind(ns);
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: panelId, locale: ns },
          () => h(Panel, { ctx, t })));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: panelId, order: 22, locale: ns, label: () => t('panel'),
        }, panel.Icon));
      },
    };
  },
});
