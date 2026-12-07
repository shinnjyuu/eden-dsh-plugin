window.__ModuleLoader__.load({
  id: '@local/dev-zhoubao',
  factory(require) {
    const React = require('react');
    const primitives = require('@deepseek-ai/dsh-client-ui-primitives/client');
    // @eden-panel-ui
    const h = React.createElement;
    const panelId = 'dev-zhoubao';
    const ns = 'dev-zhoubao.panel';
    const defaultBaseURL = 'http://192.168.2.253:8888';

    const zh = {
      ...panel.words.zh,
      panel: '周报',
      connect: '连接 GitLab',
      save: '验证并登录',
      cancel: '取消',
      close: '关闭',
      saving: '正在验证…',
      address: 'GitLab 地址',
      account: '账号',
      auth: '认证方式',
      password: '密码',
      token: '访问令牌',
      commitEmail: '提交邮箱（可选）',
      commitEmailHint: '留空则使用 GitLab 账号的 commit_email；统计只包含这个邮箱的提交。',
      insecure: '这是可信内网，允许用 HTTP 传输密码',
      passwordHint: '密码只用于换取 OAuth 令牌，不会保存在本机。',
      tokenHint: '账号启用了双因素认证时，请改用 read_api 权限的访问令牌。',
    };

    const en = {
      ...panel.words.en,
      panel: 'Dev weekly',
      connect: 'Connect GitLab',
      save: 'Verify and sign in',
      cancel: 'Cancel',
      close: 'Close',
      saving: 'Verifying…',
      address: 'GitLab URL',
      account: 'Account',
      auth: 'Authentication',
      password: 'Password',
      token: 'Access token',
      commitEmail: 'Commit email (optional)',
      commitEmailHint: 'Leave empty to use the GitLab account commit_email. Only commits from this address count.',
      insecure: 'Trusted intranet: allow sending the password over HTTP',
      passwordHint: 'The password only buys an OAuth token and is never stored.',
      tokenHint: 'Use a read_api token when the account enforces two-factor authentication.',
    };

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

    function ConnectionDialog({ t, connection, message, onClose, onSaved }) {
      const [baseURL, setBaseURL] = React.useState(connection?.baseURL ?? defaultBaseURL);
      const [account, setAccount] = React.useState(connection?.account ?? '');
      const [authMode, setAuthMode] = React.useState(connection?.authMode === 'pat' ? 'pat' : 'oauth');
      const [secret, setSecret] = React.useState('');
      const [commitEmail, setCommitEmail] = React.useState(connection?.commitEmail ?? '');
      const [allowInsecure, setAllowInsecure] = React.useState(false);
      const insecure = /^http:/iu.test(baseURL.trim()) && authMode === 'oauth';
      return h(panel.ConnectionForm, {
        title: t('connect'), closeLabel: t('close'), cancelLabel: t('cancel'),
        saveLabel: t('save'), savingLabel: t('saving'), onClose, onSaved, message,
        disabled: !baseURL.trim() || !account.trim() || !secret || (insecure && !allowInsecure),
        onSave: signal => api('saveConnection', {
          baseURL, account, authMode, secret, commitEmail, allowInsecure,
        }, signal),
      }, busy => h(React.Fragment, null,
        h('label', null, h('span', null, t('address')), h(panel.Field, {
          name: 'baseURL', type: 'url', required: true, disabled: busy, value: baseURL,
          onChange: event => setBaseURL(event.target.value), placeholder: 'https://gitlab.example.com',
          'data-modal-autofocus': '',
        })),
        h('label', null, h('span', null, t('account')), h(panel.Field, {
          name: 'account', required: true, disabled: busy, autoComplete: 'username', value: account,
          onChange: event => setAccount(event.target.value), placeholder: 'GitLab 用户名',
        })),
        h('label', null, h('span', null, t('auth')), h(panel.Field, {
          as: 'select', name: 'authMode', value: authMode, disabled: busy,
          onChange: event => { setAuthMode(event.target.value); setSecret(''); },
        }, h('option', { value: 'oauth' }, t('password')), h('option', { value: 'pat' }, t('token')))),
        h('label', null, h('span', null, t(authMode === 'pat' ? 'token' : 'password')), h(panel.Field, {
          name: 'secret', type: 'password', required: true, disabled: busy, autoComplete: 'current-password',
          value: secret, onChange: event => setSecret(event.target.value),
        }), h('small', null, t(authMode === 'pat' ? 'tokenHint' : 'passwordHint'))),
        h('label', null, h('span', null, t('commitEmail')), h(panel.Field, {
          name: 'commitEmail', type: 'email', disabled: busy, value: commitEmail,
          onChange: event => setCommitEmail(event.target.value),
        }), h('small', null, t('commitEmailHint'))),
        insecure ? h('label', { className: 'dz-check' },
          h('input', {
            type: 'checkbox', checked: allowInsecure, disabled: busy,
            onChange: event => setAllowInsecure(event.target.checked),
          }),
          h('span', null, t('insecure'))) : null));
    }


    const probe = signal => api('checkConnection', {}, signal);
    function Summary({ data }) {
      return h('div', { className: 'ep-week' },
        h('aside', { className: 'ep-stats' },
          h('h3', null, 'GitLab 提交统计'),
          h('strong', null, data.totalCommits), ' 次提交 · ' + data.projects.length + ' 个活跃项目',
          h('div', { className: 'ep-meta' }, data.range.since + ' ～ ' + data.range.until),
          data.projects.map(project => h('div', { key: project.name, className: 'ep-distribution' },
            h('div', { className: 'ep-group' }, project.name, h('code', null, project.percentage + '% (' + project.commits + ')')),
            h('div', { className: 'ep-track', 'aria-hidden': true }, h('div', { style: { width: project.percentage + '%' } }))))),
        h('div', { className: 'ep-commits' }, data.projects.length === 0 && h(panel.EmptyState, { title: '此周期没有提交' }),
          data.projects.map(project => h('section', { key: project.name },
            h('h3', { className: 'ep-group' }, project.name, h('span', { className: 'ep-meta' }, project.commits + ' 个提交 · ' + project.percentage + '%')),
            project.repositories.flatMap(repo => repo.commits.map(commit => ({ ...commit, repo: repo.path })))
              .sort((a, b) => Date.parse(b.authoredDate) - Date.parse(a.authoredDate)).map(commit =>
                h('div', { className: 'ep-commit', key: commit.repo + ':' + commit.sha },
                  h('code', { title: commit.repo + ' · ' + commit.sha }, commit.shortId),
                  h('span', { title: commit.message }, commit.title || commit.message),
                  h('time', { dateTime: commit.authoredDate }, commit.authoredDate && new Date(commit.authoredDate).toLocaleString('zh-CN', {
                    timeZone: 'Asia/Shanghai', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
                  }))))))));
    }

    function Panel({ ctx, t }) {
      const connection = panel.useConnection(probe);
      const { state } = connection;
      const [period, setPeriod] = React.useState('本周');
      const [revision, refresh] = React.useReducer(n => n + 1, 0);
      const read = panel.useRead(api, 'collect', state.status === 'ready' ? { range: period } : null, revision);
      const data = read.value;
      const prompt = data && '请用 gitlab-weekly-report 生成我的' + period + '开发周报。\n统计周期：' + data.range.since + ' ～ ' +
        data.range.until + '（东八区）。请读取该周期的 GitLab 提交和代表性代码差异，按项目归纳，给出提交数、占比及 ①②③ 工作条目。';
      return h('section', { className: 'eden-service-panel' },
        h(panel.PanelHeader, { t, title: t('panel'), state, onConnect: connection.show, onRefresh: refresh, refreshLabel: '刷新提交',
          controls: h(panel.Segment, { value: period, options: [['本周', '本周'], ['上周', '上周']], onChange: setPeriod }),
          action: h(panel.DiscussInChat, { ctx, prompt, label: '去对话生成周报' }) }),
        h(panel.ConnectionState, { t, state, onConnect: connection.show, retry: connection.check }),
        h(panel.ReadState, { read }),
        data && !data.complete && h('p', { className: 'ep-notice', role: 'status' }, '统计不完整：' + data.failedRepositories.map(f => f.repository).join('、')),
        data && h(Summary, { data }),
        connection.open && h(ConnectionDialog, { t, connection: state.connection, onClose: connection.close, message: state.message,
          onSaved: saved => { connection.accept(saved); refresh(); } }));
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
