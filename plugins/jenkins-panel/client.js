window.__ModuleLoader__.load({
  id: '@local/jenkins-panel',
  factory(require) {
    const React = require('react');
    const { Button, Modal, IconCodeOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives/client');
    const h = React.createElement;
    const panelId = 'jenkins';
    const ns = 'jenkins.panel';
    const pollMs = 4000;
    const subscriptions = new Set();
    let pendingTarget = null;

    const zh = {
      panel: 'Jenkins', connect: '连接', connection: 'Jenkins 连接', save: '验证并保存', cancel: '取消', close: '关闭',
      saving: '正在验证…', connected: '已保存 {username} 的连接', connectFirst: '连接 Jenkins 后查看任务和构建记录。',
      address: '服务器地址', username: '用户名', auth: '认证方式', password: '密码', token: 'API Token',
      refresh: '刷新', loading: '正在加载…', busy: '正在提交…', failed: '无法访问 Jenkins，请稍后重试。',
      jobs: '任务', allJobs: '全部任务', allViews: '全部视图', view: '视图', search: '搜索当前范围的任务',
      emptyJobs: '当前范围没有匹配的任务。', selectJob: '选择任务以查看构建记录。',
      openJenkins: '在 Jenkins 打开', start: '触发构建', confirm: '确认构建', task: '任务',
      unsupported: '此任务包含需在 Jenkins 页面填写的参数。', noParameters: '此任务使用无参数构建。',
      recent: '最近构建', recentEmpty: '暂无构建', queue: '队列', showQueue: '查看队列', emptyQueue: '此任务暂无排队项。',
      stages: '流水线阶段', logs: '构建日志', emptyLog: '暂无日志输出。', tail: '显示近期日志，较早内容可在 Jenkins 查看。',
      queueId: '队列 #{id}', buildNumber: '构建 #{id}', duration: '耗时', launch: '在面板查看',
      changed: '连接已更改，请切换到记录对应的 Jenkins 实例。', cardError: '无法读取这条 Jenkins 记录。',
      uncertain: '受理状态待核对。请查看队列和近期构建后再决定是否重试。',
      unknownQueue: '这条队列记录已无法定位。请查看队列和近期构建。',
      'status.queued': '已排队', 'status.running': '运行中', 'status.success': '成功', 'status.failure': '失败',
      'status.unstable': '不稳定', 'status.cancelled': '已取消', 'status.not-built': '未构建',
      'status.no-build': '暂无构建', 'status.uncertain': '待核对', 'status.unknown': '状态未知',
    };
    const en = {
      panel: 'Jenkins', connect: 'Connect', connection: 'Jenkins connection', save: 'Verify and save', cancel: 'Cancel', close: 'Close',
      saving: 'Verifying…', connected: 'Saved connection for {username}', connectFirst: 'Connect to Jenkins to browse jobs and builds.',
      address: 'Server URL', username: 'Username', auth: 'Authentication', password: 'Password', token: 'API token',
      refresh: 'Refresh', loading: 'Loading…', busy: 'Submitting…', failed: 'Could not reach Jenkins. Try again.',
      jobs: 'Jobs', allJobs: 'All jobs', allViews: 'All views', view: 'View', search: 'Search jobs in this scope',
      emptyJobs: 'No matching jobs in this scope.', selectJob: 'Select a job to see its builds.',
      openJenkins: 'Open in Jenkins', start: 'Trigger build', confirm: 'Confirm build', task: 'Job',
      unsupported: 'Enter this job’s parameters on its Jenkins page.', noParameters: 'This job runs without parameters.',
      recent: 'Recent builds', recentEmpty: 'No builds yet', queue: 'Queue', showQueue: 'Show queue', emptyQueue: 'No queued items for this job.',
      stages: 'Pipeline stages', logs: 'Build log', emptyLog: 'No log output yet.', tail: 'Showing recent output. View earlier output in Jenkins.',
      queueId: 'Queue #{id}', buildNumber: 'Build #{id}', duration: 'Duration', launch: 'Open in panel',
      changed: 'The connection changed. Switch to the Jenkins instance for this record.', cardError: 'Could not read this Jenkins record.',
      uncertain: 'Submission status is uncertain. Check the queue and recent builds before retrying.',
      unknownQueue: 'This queue item is unavailable. Check the queue and recent builds.',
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

    function useRead(action, args, revision = 0) {
      const input = args === null ? null : JSON.stringify(args);
      const key = action + ':' + revision + ':' + input;
      const [state, setState] = React.useState(null);
      React.useEffect(() => {
        if (input === null) return;
        const controller = new AbortController();
        api(action, JSON.parse(input), controller.signal).then(
          value => { if (!controller.signal.aborted) setState({ key, value }); },
          error => { if (!controller.signal.aborted) setState({ key, error: error.message }); },
        );
        return () => controller.abort();
      }, [key]);
      return state?.key === key ? state : { loading: input !== null };
    }

    function Styles() {
      return h('style', null, styles);
    }

    function ReadState({ t, state }) {
      if (state.error) return h('p', { className: 'jp-error', role: 'alert' }, state.error);
      if (state.loading) return h('p', { className: 'jp-muted', role: 'status' }, t('loading'));
      return null;
    }

    function formatDuration(duration) {
      if (duration === null || duration === undefined) return '–';
      const seconds = Math.round(duration / 1000);
      return seconds < 60 ? seconds + 's' : Math.floor(seconds / 60) + 'm ' + seconds % 60 + 's';
    }

    function Status({ t, state }) {
      return h('span', { className: 'jp-status', 'data-state': state }, t('status.' + state));
    }

    function ConnectionDialog({ t, connection, onClose, onSaved }) {
      const [baseURL, setBaseURL] = React.useState(connection?.baseURL ?? '');
      const [username, setUsername] = React.useState(connection?.username ?? '');
      const [authMode, setAuthMode] = React.useState(connection?.authMode ?? 'password');
      const [secret, setSecret] = React.useState('');
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const submitting = React.useRef(false);
      const lifetime = React.useRef(null);
      const form = React.useRef(null);
      React.useEffect(() => () => lifetime.current?.abort(), []);
      const close = React.useCallback(() => { if (!submitting.current) onClose(); }, [onClose]);
      async function save(event) {
        event.preventDefault();
        if (submitting.current) return;
        submitting.current = true;
        setBusy(true);
        setError('');
        const controller = new AbortController();
        lifetime.current = controller;
        try {
          const state = await api('saveConnection', { baseURL, username, authMode, secret }, controller.signal);
          if (!controller.signal.aborted) onSaved(state);
        } catch (failure) {
          if (!controller.signal.aborted) setError(failure.message || t('failed'));
        } finally {
          submitting.current = false;
          if (!controller.signal.aborted) setBusy(false);
        }
      }
      return h(Modal, {
        open: true, onClose: close, title: t('connection'), closeLabel: t('close'), className: 'jp-modal',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'outline', disabled: busy, onClick: close }, t('cancel')),
          h(Button, { disabled: busy, onClick: () => form.current?.requestSubmit() }, t(busy ? 'saving' : 'save'))),
      }, h('form', { className: 'jp-form', onSubmit: save, ref: form },
        h('label', null, t('address'), h('input', {
          name: 'baseURL', type: 'url', required: true, value: baseURL, onChange: event => setBaseURL(event.target.value),
          placeholder: 'http://jenkins.example/jenkins', 'data-modal-autofocus': '',
        })),
        h('label', null, t('username'), h('input', {
          name: 'username', required: true, autoComplete: 'off', value: username, onChange: event => setUsername(event.target.value),
        })),
        h('label', null, t('auth'), h('select', {
          name: 'authMode', value: authMode, onChange: event => { setAuthMode(event.target.value); setSecret(''); },
        }, h('option', { value: 'password' }, t('password')), h('option', { value: 'token' }, t('token')))),
        h('label', null, t(authMode), h('input', {
          name: 'secret', type: 'password', required: true, autoComplete: 'new-password',
          value: secret, onChange: event => setSecret(event.target.value),
        })),
        error ? h('p', { className: 'jp-error', role: 'alert' }, error) : null,
      ));
    }

    function ParameterField({ parameter, value, onChange }) {
      if (parameter.type === 'boolean') {
        return h('label', { className: 'jp-checkbox' },
          h('input', { type: 'checkbox', checked: value, onChange: event => onChange(event.target.checked) }),
          h('span', null, parameter.name, parameter.description ? h('small', null, parameter.description) : null));
      }
      const props = { value, onChange: event => onChange(event.target.value) };
      return h('label', null, parameter.name,
        parameter.type === 'choice'
          ? h('select', props, parameter.choices.map(choice => h('option', { key: choice, value: choice }, choice)))
          : h(parameter.type === 'text' ? 'textarea' : 'input', { ...props, maxLength: 12000 }),
        parameter.description ? h('small', null, parameter.description) : null);
    }

    function BuildDialog({ t, job, connectionId, onClose, onSubmitted }) {
      const [parameters, setParameters] = React.useState(() => Object.fromEntries(job.parameters.map(field => [field.name, field.defaultValue])));
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const submitting = React.useRef(false);
      const requestId = React.useRef(null);
      const close = React.useCallback(() => { if (!submitting.current) onClose(); }, [onClose]);
      async function submit() {
        if (submitting.current) return;
        submitting.current = true;
        setBusy(true);
        setError('');
        requestId.current ??= crypto.randomUUID();
        try {
          await api('start', { job: job.fullName, connectionId, parameters, requestId: requestId.current })
            .then(onSubmitted);
        } catch (failure) {
          if (failure.code) {
            setError(failure.message);
            requestId.current = null;
          } else {
            onSubmitted({ state: 'uncertain' });
          }
        } finally {
          submitting.current = false;
          setBusy(false);
        }
      }
      return h(Modal, {
        open: true, onClose: close, title: t('confirm'), closeLabel: t('close'),
        description: job.fullName, className: 'jp-modal',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'outline', disabled: busy, onClick: close }, t('cancel')),
          h(Button, { disabled: busy, onClick: submit }, t(busy ? 'busy' : 'confirm'))),
      }, h('div', { className: 'jp-form' },
        job.parameters.length === 0 ? h('p', { className: 'jp-muted' }, t('noParameters')) : null,
        job.parameters.map(parameter => h(ParameterField, {
          key: parameter.name, parameter, value: parameters[parameter.name],
          onChange: value => setParameters(previous => ({ ...previous, [parameter.name]: value })),
        })),
        error ? h('p', { className: 'jp-error', role: 'alert' }, error) : null,
      ));
    }

    function BuildLog({ t, connectionId, job, number }) {
      const [state, setState] = React.useState({ text: '', stages: [], waiting: true, truncated: false });
      React.useEffect(() => {
        const controller = new AbortController();
        let timer;
        let start = 0;
        async function read() {
          try {
            const args = { connectionId, job, buildNumber: number };
            const [log, stages] = await Promise.all([
              api('log', { ...args, start }, controller.signal),
              api('stages', args, controller.signal).catch(() => []),
            ]);
            if (controller.signal.aborted) return;
            start = log.cursor;
            setState(previous => {
              const text = (log.reset ? '' : previous.text) + log.text;
              return { text: text.slice(-64 * 1024), stages, truncated: previous.truncated || log.truncated || text.length > 64 * 1024 };
            });
            if (log.more) timer = setTimeout(read, pollMs);
          } catch (error) {
            if (!controller.signal.aborted) setState(previous => ({ ...previous, error: error.message, waiting: false }));
          }
        }
        void read();
        return () => { controller.abort(); clearTimeout(timer); };
      }, [connectionId, job, number]);
      return h(React.Fragment, null,
        state.stages.length > 0 ? h('section', { className: 'jp-section' },
          h('h3', null, t('stages')),
          h('ol', { className: 'jp-stages' }, state.stages.map((stage, index) => h('li', { key: index },
            h('span', null, stage.name), h('small', null, stage.status + ' · ' + formatDuration(stage.duration)),
          )))) : null,
        h('section', { className: 'jp-section' },
          h('h3', null, t('logs')),
          state.truncated ? h('p', { className: 'jp-muted' }, t('tail')) : null,
          h(ReadState, { t, state: { loading: state.waiting, error: state.error } }),
          state.text ? h('pre', { className: 'jp-log', tabIndex: 0, 'aria-label': t('logs') }, state.text)
            : !state.waiting && !state.error ? h('p', { className: 'jp-muted' }, t('emptyLog')) : null,
        ),
      );
    }

    function BuildStatus({ t, connectionId, job, target, revision }) {
      const [snapshot, setSnapshot] = React.useState({ loading: true });
      const { queueId, buildNumber } = target;
      React.useEffect(() => {
        const controller = new AbortController();
        let timer;
        let number = buildNumber;
        async function tick() {
          try {
            const location = number ? { buildNumber: number } : { queueId };
            const result = await api('status', { connectionId, job, ...location }, controller.signal);
            if (controller.signal.aborted) return;
            setSnapshot({ value: result });
            if (result.build) number = result.build.number;
            if (result.state === 'queued' || result.state === 'running') timer = setTimeout(tick, pollMs);
          } catch (error) {
            if (!controller.signal.aborted) setSnapshot({ error: error.message });
          }
        }
        void tick();
        return () => { controller.abort(); clearTimeout(timer); };
      }, [connectionId, job, buildNumber, queueId, revision]);
      const state = snapshot.value;
      if (!state) return h(ReadState, { t, state: snapshot });
      const build = state.build;
      const label = build ? t('buildNumber', { id: build.number }) : t('queueId', { id: queueId });
      return h('section', { className: 'jp-section' },
        h('div', { className: 'jp-actions' }, h('h3', null, label), h(Status, { t, state: state.state }),
          build ? h('span', { className: 'jp-muted' }, t('duration') + ' ' + formatDuration(build.duration)) : null),
        state.reason ? h('p', { className: 'jp-muted' }, state.reason) : null,
        state.state === 'unknown' && !build ? h('p', { className: 'jp-muted' }, t('unknownQueue')) : null,
        build ? h(BuildLog, { key: build.number, t, connectionId, job, number: build.number }) : null,
      );
    }

    function JobDetail({ t, connectionId, selection, onSelect, refresh }) {
      const job = selection.job;
      const [revision, setRevision] = React.useState(0);
      const [confirm, setConfirm] = React.useState(false);
      const [showQueue, setShowQueue] = React.useState(false);
      const detail = useRead('job', { job, connectionId }, revision + refresh);
      const queue = useRead('queue', showQueue || selection.state === 'uncertain' ? { job, connectionId } : null, revision + refresh);
      if (!detail.value) return h(ReadState, { t, state: detail });
      const data = detail.value;
      const choose = target => onSelect({ job, ...target });
      const target = selection.buildNumber ? { buildNumber: selection.buildNumber }
        : selection.queueId ? { queueId: selection.queueId }
          : selection.state === 'uncertain' ? null
            : data.builds[0] ? { buildNumber: data.builds[0].number } : null;
      return h('article', { className: 'jp-detail' },
        h('header', { className: 'jp-job-heading' },
          h('h2', null, job),
          h('div', { className: 'jp-actions' },
            h('a', { href: data.url, target: '_blank', rel: 'noreferrer', className: 'jp-link' }, t('openJenkins')),
            data.buildable && data.unsupported.length === 0 ? h(Button, {
              onClick: () => setConfirm(true),
            }, t('start')) : null)),
        data.unsupported.length > 0 ? h('p', { className: 'jp-muted' }, t('unsupported')) : null,
        selection.state === 'uncertain' ? h('p', { className: 'jp-error', role: 'status' }, t('uncertain')) : null,
        target ? h(BuildStatus, { key: JSON.stringify(target), t, connectionId, job, target, revision: revision + refresh }) : null,
        h('section', { className: 'jp-section' },
          h('div', { className: 'jp-actions jp-split' },
            h('h3', null, t('recent')),
            h(Button, { variant: 'outline', onClick: () => {
              setShowQueue(true);
              setRevision(value => value + 1);
            } }, t('showQueue'))),
          queue.value ? h('section', { className: 'jp-queue' },
            h('strong', null, t('queue')),
            queue.value.length === 0 ? h('p', { className: 'jp-muted' }, t('emptyQueue')) : queue.value.map(item =>
              h('button', { type: 'button', key: item.id, className: 'jp-row', onClick: () => choose({ queueId: item.id }) },
                h('span', null, t('queueId', { id: item.id })), h('small', null, item.reason)),
            )) : h(ReadState, { t, state: queue }),
          data.builds.length === 0 ? h('p', { className: 'jp-muted' }, t('recentEmpty')) : h('ul', { className: 'jp-list' }, data.builds.map(build =>
            h('li', { key: build.number }, h('button', {
              type: 'button', className: 'jp-row', 'aria-pressed': target?.buildNumber === build.number,
              onClick: () => choose({ buildNumber: build.number }),
            }, h('span', null, '#' + build.number), h(Status, { t, state: build.status }),
            h('small', null, build.timestamp === null ? '–' : new Date(build.timestamp).toLocaleString()),
            h('small', null, formatDuration(build.duration)))),
          )),
        ),
        confirm ? h(BuildDialog, {
          t, job: data, connectionId, onClose: () => setConfirm(false),
          onSubmitted: result => {
            setConfirm(false);
            setShowQueue(true);
            setRevision(value => value + 1);
            choose({ state: result.state, ...(result.queueId ? { queueId: result.queueId } : {}) });
          },
        }) : null,
      );
    }

    function JobsPanel({ t, connectionId, refresh }) {
      const [view, setView] = React.useState('');
      const [folder, setFolder] = React.useState('');
      const [query, setQuery] = React.useState('');
      const [selection, setSelection] = React.useState(null);
      const [notice, setNotice] = React.useState('');
      const root = useRead('list', { connectionId }, refresh);
      const scope = useRead('list', view || folder ? { connectionId, view, folder } : null, refresh);
      const result = view || folder ? scope : root;
      React.useEffect(() => {
        const reveal = () => {
          const target = pendingTarget;
          if (!target) return;
          pendingTarget = null;
          if (target.connectionId !== connectionId) {
            setNotice(t('changed'));
            return;
          }
          setFolder(target.job.split('/').slice(0, -1).join('/'));
          setView('');
          setQuery('');
          setNotice('');
          setSelection(target);
        };
        reveal();
        subscriptions.add(reveal);
        return () => subscriptions.delete(reveal);
      }, [connectionId, t]);
      const pick = job => {
        setNotice('');
        if (job.folder) {
          setFolder(job.fullName);
          setQuery('');
        } else {
          setSelection({ job: job.fullName });
        }
      };
      const needle = query.trim().toLowerCase();
      const matches = result.value?.jobs.filter(job => (job.fullName + ' ' + job.name).toLowerCase().includes(needle)) ?? [];
      const folders = folder ? folder.split('/') : [];
      return h(React.Fragment, null,
        notice ? h('p', { className: 'jp-error', role: 'status' }, notice) : null,
        h('div', { className: 'jp-grid' },
          h('aside', { className: 'jp-browser', 'aria-label': t('jobs') },
            h('div', { className: 'jp-filters' },
              h('label', null, t('view'), h('select', {
                value: view, onChange: event => { setView(event.target.value); setFolder(''); setQuery(''); },
              }, h('option', { value: '' }, t('allViews')),
              (root.value?.views ?? []).map(name => h('option', { key: name, value: name }, name)))),
              h('div', { className: 'jp-crumbs' },
                h('button', { type: 'button', onClick: () => { setFolder(''); setQuery(''); } }, t('allJobs')),
                folders.map((part, index) => h('button', {
                  type: 'button', key: index, onClick: () => { setFolder(folders.slice(0, index + 1).join('/')); setQuery(''); },
                }, part)),
              ),
              h('input', {
                type: 'search', 'aria-label': t('search'), placeholder: t('search'), value: query,
                onChange: event => setQuery(event.target.value),
              }),
            ),
            h(ReadState, { t, state: result }),
            result.value && matches.length === 0 ? h('p', { className: 'jp-muted' }, t('emptyJobs')) : null,
            h('ul', { className: 'jp-list' }, matches.map(job => h('li', { key: job.fullName },
              h('button', {
                type: 'button', className: 'jp-row', 'aria-pressed': selection?.job === job.fullName,
                'data-jenkins-job': job.fullName, onClick: () => pick(job),
              }, h('span', null, job.name), job.folder ? h('span', { 'aria-hidden': true }, '›') : null),
            ))),
          ),
          h('div', { className: 'jp-details' },
            selection ? h(JobDetail, { key: selection.job, t, connectionId, selection, onSelect: setSelection, refresh })
              : h('p', { className: 'jp-muted jp-empty' }, t('selectJob')),
          ),
        ),
      );
    }

    function JenkinsPanel({ t }) {
      const [showConnection, setShowConnection] = React.useState(false);
      const [saved, setSaved] = React.useState(null);
      const [refresh, setRefresh] = React.useState(0);
      const connection = useRead('connection', {});
      const info = saved ?? connection.value;
      const close = React.useCallback(() => setShowConnection(false), []);
      return h('section', { className: 'jp-panel', 'aria-label': t('panel') },
        h(Styles),
        h('header', { className: 'jp-heading' },
          h('div', null, h('h1', null, t('panel')), info?.configured
            ? h('small', { className: 'jp-muted' }, t('connected', { username: info.username })) : null),
          h('div', { className: 'jp-actions' },
            h(Button, { variant: 'outline', onClick: () => setShowConnection(true) }, t('connect')),
            info?.configured ? h(Button, { variant: 'outline', onClick: () => setRefresh(value => value + 1) }, t('refresh')) : null)),
        h(ReadState, { t, state: connection }),
        info?.configured ? h(JobsPanel, { key: info.id, t, connectionId: info.id, refresh })
          : info ? h('p', { className: info.recoveryMessage ? 'jp-error' : 'jp-muted' }, info.recoveryMessage || t('connectFirst')) : null,
        showConnection ? h(ConnectionDialog, {
          t, connection: info, onClose: close,
          onSaved: state => { setSaved(state); setRefresh(value => value + 1); close(); },
        }) : null,
      );
    }

    function parseCard(text) {
      try {
        const card = JSON.parse(text);
        if (card?.format !== 'jenkins.build' || card.version !== 1 || typeof card.job !== 'string' || typeof card.connectionId !== 'string') return null;
        return card;
      } catch {
        return null;
      }
    }

    function BuildCard({ t, data, error, openRecord }) {
      const number = Number.isSafeInteger(data?.build?.number) ? data.build.number : undefined;
      const queueId = Number.isSafeInteger(data?.queueId) ? data.queueId : undefined;
      return h('div', { className: 'jp-card' },
        h(Styles),
        h('strong', null, 'Jenkins'),
        data ? h(React.Fragment, null,
          h('div', { className: 'jp-card-body jp-actions' }, h('span', null, data.job),
            number ? h('small', null, t('buildNumber', { id: number }))
              : queueId ? h('small', null, t('queueId', { id: queueId })) : null,
            h(Status, { t, state: data.state })),
          data.state === 'uncertain' ? h('p', { className: 'jp-muted' }, t('uncertain')) : null,
          h(Button, { variant: 'outline', onClick: () => openRecord({
            job: data.job, connectionId: data.connectionId, buildNumber: number, queueId, state: data.state,
          }) }, t('launch')),
        ) : h('p', { className: 'jp-muted' }, error || t('cardError')),
      );
    }

    function JenkinsCommandCard({ t, node, openRecord }) {
      if (!node?.outcome) return h('p', { role: 'status' }, t('loading'));
      const text = node.outcome.text ?? '';
      return h(BuildCard, { t, openRecord, data: parseCard(text), error: node.outcome.kind === 'error' ? text : '' });
    }

    function JenkinsToolCard({ t, phase, block, openRecord }) {
      if (phase !== 'result') return h('span', null, t('loading'));
      const text = (Array.isArray(block?.content) ? block.content : [])
        .filter(part => part?.type === 'text').map(part => part.text).join('');
      return h(BuildCard, { t, openRecord, data: parseCard(text), error: text });
    }

    const styles = `
.jp-panel { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base); height: 100%; padding: 20px; box-sizing: border-box; overflow: auto; container-type: inline-size; }
.jp-heading, .jp-job-heading, .jp-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }
.jp-heading, .jp-job-heading, .jp-split { justify-content: space-between; }
.jp-heading h1, .jp-job-heading h2, .jp-section h3 { margin: 0; overflow-wrap: anywhere; }
.jp-heading h1 { font-size: 21px; }
.jp-job-heading h2 { font-size: 17px; }
.jp-section h3 { font-size: 14px; }
.jp-grid { display: grid; grid-template-columns: minmax(205px, 290px) minmax(0, 1fr); gap: 12px; margin-top: 16px; align-items: start; }
.jp-browser, .jp-details, .jp-card { border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; min-width: 0; }
.jp-browser { padding: 10px; max-height: min(76vh, 780px); overflow: auto; }
.jp-filters, .jp-form, .jp-detail, .jp-section { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.jp-filters { margin-bottom: 10px; }
.jp-filters label, .jp-form label { display: flex; flex-direction: column; gap: 5px; }
.jp-form .jp-checkbox { flex-direction: row; align-items: start; }
.jp-form small, .jp-muted, .jp-row small, .jp-stages small { color: var(--dsw-alias-label-secondary); }
.jp-form small { display: block; }
.jp-form input:not([type="checkbox"]), .jp-form textarea, .jp-form select, .jp-filters input, .jp-filters select {
  background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l2); color: inherit;
  padding: 7px 9px; border-radius: 6px; font: inherit; width: 100%; box-sizing: border-box; min-width: 0;
}
.jp-form textarea { min-height: 70px; resize: vertical; }
.jp-form p, .jp-section p, .jp-card p { margin: 0; }
.jp-modal { width: 460px; max-width: calc(100vw - 36px); }
.jp-crumbs { display: flex; flex-wrap: wrap; gap: 4px 8px; }
.jp-crumbs button { border: 0; padding: 1px 0; background: transparent; color: var(--dsw-alias-brand-primary); cursor: pointer; overflow-wrap: anywhere; }
.jp-list, .jp-stages { list-style: none; padding: 0; margin: 0; display: grid; gap: 4px; }
.jp-row { width: 100%; display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center; padding: 7px 8px; border: 1px solid transparent; border-radius: 6px; background: transparent; color: inherit; text-align: left; cursor: pointer; font: inherit; overflow-wrap: anywhere; }
.jp-browser .jp-row { justify-content: space-between; }
.jp-row:hover, .jp-row[aria-pressed="true"] { background: var(--dsw-alias-bg-layer-2); }
.jp-row[aria-pressed="true"] { border-color: var(--dsw-alias-border-l2); }
.jp-detail, .jp-empty { padding: 14px; }
.jp-link { color: var(--dsw-alias-brand-primary); }
.jp-error { color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
.jp-log { margin: 0; padding: 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-2); white-space: pre-wrap; overflow-wrap: anywhere; overflow: auto; max-height: 340px; min-height: 66px; font-size: 12px; }
.jp-stages li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; padding: 5px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.jp-queue { display: grid; gap: 4px; padding: 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; }
.jp-status { border: 1px solid currentColor; border-radius: 999px; padding: 1px 7px; white-space: nowrap; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.jp-status[data-state="queued"], .jp-status[data-state="unstable"], .jp-status[data-state="uncertain"] { color: var(--dsw-alias-state-warn-primary); }
.jp-status[data-state="running"] { color: var(--dsw-alias-brand-primary); }
.jp-status[data-state="success"] { color: var(--dsw-alias-state-success-primary); }
.jp-status[data-state="failure"] { color: var(--dsw-alias-state-error-primary); }
.jp-card { padding: 10px; overflow-wrap: anywhere; }
.jp-card-body { margin: 6px 0 8px; }
@container (max-width: 575px) {
  .jp-grid { grid-template-columns: minmax(0, 1fr); }
  .jp-browser { max-height: min(32vh, 270px); }
}
`;

    return {
      inject: ['slots', 'locale', 'layout'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(ns, { zh, en }), 'jenkins-panel: dictionaries');
        const t = ctx.locale.bind(ns);
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: panelId, locale: ns,
        }, JenkinsPanel));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: panelId, order: 21, locale: ns, label: () => t('panel'),
        }, () => h(IconCodeOutlineRegular, { size: 18 })));

        const actions = {
          openRecord(target) {
            pendingTarget = target;
            try {
              ctx.layout.selectPanel(panelId);
              for (const reveal of subscriptions) reveal();
            } catch {
              pendingTarget = null;
            }
          },
        };
        ctx.slots.inject('conversation.chat.commandview', () => ctx.slots.register({
          name: 'conversation.chat.commandview', key: 'jenkins', locale: ns, inject: () => actions,
        }, JenkinsCommandCard));
        ctx.slots.inject('tool.call.toolview', function* () {
          for (const key of ['jenkins_build_status', 'jenkins_start_build']) {
            yield ctx.slots.register({ name: 'tool.call.toolview', key, locale: ns, inject: () => actions }, JenkinsToolCard);
          }
        });
      },
    };
  },
});
