window.__ModuleLoader__.load({
  id: '@local/jenkins-panel',
  factory(require) {
    const React = require('react');
    const primitives = require('@deepseek-ai/dsh-client-ui-primitives/client');
    const { Button, Modal } = primitives;
    // @eden-panel-ui
    const h = React.createElement;
    const panelId = 'jenkins';
    const ns = 'jenkins.panel';
    const pollMs = 4000;
    const boardPollMs = 8000;
    const subscriptions = new Set();
    let pendingTarget = null;

    const zh = {
      ...panel.words.zh,
      panel: 'Jenkins', subtitle: '查看部署状态和构建进度', connection: '连接 Jenkins', save: '验证并保存', cancel: '取消', close: '关闭',
      saving: '正在验证…', connectFirst: '连接 Jenkins 后查看任务和构建记录。',
      address: '服务器地址', username: '用户名', auth: '认证方式', password: '密码', token: 'API Token',
      refresh: '刷新', loading: '正在加载…', busy: '正在提交…', failed: '无法访问 Jenkins，请稍后重试。',
      jobs: '任务', allJobs: '全部任务', allViews: '全部视图', view: '视图', search: '搜索任务或服务',
      emptyJobs: '当前范围没有匹配的任务。', selectJob: '选择任务以查看构建记录。',
      openJenkins: '在 Jenkins 打开', start: '触发构建', confirm: '确认构建', task: '任务',
      deploy: '选择服务并部署', confirmDeploy: '确认部署', chooseService: '部署服务', pickOption: '至少选择一项',
      andon: '部署看板', lastFailure: '最近构建失败', active: '正在运行和排队', queueUnavailable: '当前无法读取队列',
      queueDetailsUnavailable: '队列详情暂不可用',
      stale: '更新失败，显示上次获取的状态。', updated: '更新于 {time}', services: '服务',
      watchPending: '仍在进行，可继续跟踪这次构建。',
      unsupported: '此任务包含需在 Jenkins 页面填写的参数。', noParameters: '此任务使用无参数构建。',
      recent: '最近构建', recentEmpty: '暂无构建', queue: '队列', showQueue: '查看队列', hideQueue: '收起队列', emptyQueue: '此任务暂无排队项。',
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
      ...panel.words.en,
      panel: 'Jenkins', subtitle: 'See deployment status and build progress', connection: 'Connect to Jenkins', save: 'Verify and save', cancel: 'Cancel', close: 'Close',
      saving: 'Verifying…', connectFirst: 'Connect to Jenkins to browse jobs and builds.',
      address: 'Server URL', username: 'Username', auth: 'Authentication', password: 'Password', token: 'API token',
      refresh: 'Refresh', loading: 'Loading…', busy: 'Submitting…', failed: 'Could not reach Jenkins. Try again.',
      jobs: 'Jobs', allJobs: 'All jobs', allViews: 'All views', view: 'View', search: 'Search jobs or services',
      emptyJobs: 'No matching jobs in this scope.', selectJob: 'Select a job to see its builds.',
      openJenkins: 'Open in Jenkins', start: 'Trigger build', confirm: 'Confirm build', task: 'Job',
      deploy: 'Select services to deploy', confirmDeploy: 'Confirm deployment', chooseService: 'Services to deploy', pickOption: 'Select at least one option',
      andon: 'Deployment board', lastFailure: 'Latest build failed', active: 'Running and queued', queueUnavailable: 'Queue temporarily unavailable',
      queueDetailsUnavailable: 'Queue details unavailable',
      stale: 'Refresh failed. Showing the last known status.', updated: 'Updated at {time}', services: 'Services',
      watchPending: 'Still in progress. You can continue tracking this build.',
      unsupported: 'Enter this job’s parameters on its Jenkins page.', noParameters: 'This job runs without parameters.',
      recent: 'Recent builds', recentEmpty: 'No builds yet', queue: 'Queue', showQueue: 'Show queue', hideQueue: 'Hide queue', emptyQueue: 'No queued items for this job.',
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

    function useRead(action, args, revision = 0, interval = 0) {
      const input = args === null ? null : JSON.stringify(args);
      const key = action + ':' + input;
      const [state, setState] = React.useState(null);
      React.useEffect(() => {
        if (input === null) return;
        const controller = new AbortController();
        let timer;
        async function read() {
          try {
            const value = await api(action, JSON.parse(input), controller.signal);
            if (!controller.signal.aborted) setState({ key, value });
          } catch (error) {
            if (!controller.signal.aborted) setState(previous => ({
              key, error: error.message, value: previous?.key === key ? previous.value : undefined,
            }));
          } finally {
            if (!controller.signal.aborted && interval) timer = setTimeout(read, interval);
          }
        }
        void read();
        return () => { controller.abort(); clearTimeout(timer); };
      }, [key, revision, interval]);
      return state?.key === key ? state : { loading: input !== null };
    }

    function Styles() {
      return h('style', null, styles);
    }

    function ReadState({ t, state }) {
      if (state.error) return h('p', { className: 'jp-error', role: 'alert' },
        state.value === undefined ? state.error : t('stale'));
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

    const stageState = {
      IN_PROGRESS: 'running', PAUSED_PENDING_INPUT: 'queued', SUCCESS: 'success', FAILED: 'failure',
      UNSTABLE: 'unstable', ABORTED: 'cancelled', NOT_EXECUTED: 'not-built',
    };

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

    function ParameterField({ t, parameter, value, onChange, disabled }) {
      if (parameter.type === 'checkboxes') {
        return h('fieldset', { className: 'jp-choices', disabled },
          h('legend', null, parameter.name === 'SERVICE' ? t('chooseService') : parameter.name),
          h('div', { className: 'jp-choice-grid' }, parameter.choices.map(choice => h('label', { key: choice, className: 'jp-checkbox' },
            h('input', {
              type: 'checkbox', checked: value.includes(choice),
              onChange: event => onChange(event.target.checked ? [...value, choice] : value.filter(item => item !== choice)),
            }),
            h('span', null, choice)))),
          h('small', null, parameter.description || t('pickOption')));
      }
      if (parameter.type === 'boolean') {
        return h('label', { className: 'jp-checkbox' },
          h('input', { type: 'checkbox', checked: value, onChange: event => onChange(event.target.checked), disabled }),
          h('span', null, parameter.name, parameter.description ? h('small', null, parameter.description) : null));
      }
      const props = { value, disabled, onChange: event => onChange(event.target.value) };
      return h('label', null, parameter.name,
        parameter.type === 'choice'
          ? h(panel.Field, { ...props, as: 'select' }, parameter.choices.map(choice => h('option', { key: choice, value: choice }, choice)))
          : h(panel.Field, { ...props, as: parameter.type === 'text' ? 'textarea' : 'input', maxLength: 12000 }),
        parameter.description ? h('small', null, parameter.description) : null);
    }

    function BuildDialog({ t, job, connectionId, onClose, onSubmitted }) {
      const [parameters, setParameters] = React.useState(() => Object.fromEntries(job.parameters.map(field => [field.name, field.defaultValue])));
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const submitting = React.useRef(false);
      const requestId = React.useRef(null);
      const incomplete = job.parameters.some(field => field.type === 'checkboxes' && parameters[field.name].length === 0);
      const title = t(job.parameters.some(field => field.name === 'SERVICE') ? 'confirmDeploy' : 'confirm');
      const close = React.useCallback(() => { if (!submitting.current) onClose(); }, [onClose]);
      async function submit() {
        if (submitting.current || incomplete) return;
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
        open: true, onClose: close, title, closeLabel: t('close'),
        description: job.fullName, className: 'jp-modal',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'outline', disabled: busy, onClick: close }, t('cancel')),
          h(Button, { disabled: busy || incomplete, onClick: submit }, busy ? t('busy') : title)),
      }, h('div', { className: 'jp-form' },
        job.parameters.length === 0 ? h('p', { className: 'jp-muted' }, t('noParameters')) : null,
        job.parameters.map(parameter => h(ParameterField, {
          key: parameter.name, t, parameter, value: parameters[parameter.name], disabled: busy,
          onChange: value => setParameters(previous => ({ ...previous, [parameter.name]: value })),
        })),
        error ? h('p', { className: 'jp-error', role: 'alert' }, error) : null,
      ));
    }

    function BuildLog({ t, connectionId, job, number }) {
      const [state, setState] = React.useState({ text: '', waiting: true, truncated: false });
      React.useEffect(() => {
        const controller = new AbortController();
        let timer;
        let start = 0;
        async function read() {
          try {
            const args = { connectionId, job, buildNumber: number };
            const log = await api('log', { ...args, start }, controller.signal);
            if (controller.signal.aborted) return;
            start = log.cursor;
            setState(previous => {
              const text = (log.reset ? '' : previous.text) + log.text;
              return { text: text.slice(-64 * 1024), truncated: previous.truncated || log.truncated || text.length > 64 * 1024 };
            });
            if (log.more) timer = setTimeout(read, pollMs);
          } catch (error) {
            if (!controller.signal.aborted) {
              setState(previous => ({ ...previous, error: error.message, waiting: false }));
              timer = setTimeout(read, pollMs);
            }
          }
        }
        void read();
        return () => { controller.abort(); clearTimeout(timer); };
      }, [connectionId, job, number]);
      return h('div', { className: 'jp-log-body' },
        state.truncated ? h('p', { className: 'jp-muted' }, t('tail')) : null,
        h(ReadState, { t, state: { loading: state.waiting, error: state.error } }),
        state.text ? h('pre', { className: 'jp-log', tabIndex: 0, 'aria-label': t('logs') }, state.text)
          : !state.waiting && !state.error ? h('p', { className: 'jp-muted' }, t('emptyLog')) : null);
    }

    function BuildStatus({ t, connectionId, job, target, revision }) {
      const [snapshot, setSnapshot] = React.useState({ loading: true });
      const [showLog, setShowLog] = React.useState(false);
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
            if (!controller.signal.aborted) {
              setSnapshot(previous => ({ ...previous, loading: false, error: error.message }));
              timer = setTimeout(tick, pollMs);
            }
          }
        }
        void tick();
        return () => { controller.abort(); clearTimeout(timer); };
      }, [connectionId, job, buildNumber, queueId, revision]);
      const state = snapshot.value;
      const build = state?.build;
      const number = build?.number ?? buildNumber;
      const stages = useRead('stages', number ? { connectionId, job, buildNumber: number } : null, revision,
        state?.state === 'running' ? pollMs : 0);
      const label = number ? t('buildNumber', { id: number }) : t('queueId', { id: queueId });
      const services = build?.services ?? state?.services ?? [];
      return h('section', { className: 'jp-section jp-build-detail' },
        h('div', { className: 'jp-actions' }, h('h3', null, label), state ? h(Status, { t, state: state.state }) : null,
          build ? h('span', { className: 'jp-muted' }, t('duration') + ' ' + formatDuration(build.duration)) : null),
        h(ReadState, { t, state: snapshot }),
        services.length > 0 ? h('p', { className: 'jp-services' }, t('services') + ' · ' + services.join('、')) : null,
        state?.reason ? h('p', { className: 'jp-muted' }, state.reason) : null,
        state?.state === 'unknown' && !build ? h('p', { className: 'jp-muted' }, t('unknownQueue')) : null,
        h(ReadState, { t, state: stages }),
        stages.value?.length ? h('section', { className: 'jp-section' },
          h('h3', null, t('stages')),
          h('ol', { className: 'jp-stages' }, stages.value.map((stage, index) => h('li', { key: index },
            h('span', null, stage.name),
            h('span', { className: 'jp-actions' },
              h(Status, { t, state: Object.hasOwn(stageState, stage.status) ? stageState[stage.status] : 'unknown' }),
              h('small', null, formatDuration(stage.duration))),
          )))) : null,
        number ? h('details', { className: 'jp-log-section', onToggle: event => setShowLog(event.currentTarget.open) },
          h('summary', null, t('logs')),
          showLog ? h(BuildLog, { key: number, t, connectionId, job, number }) : null) : null,
      );
    }

    function JobDetail({ t, connectionId, selection, onSelect, refresh, overviewJob, overviewCheckedAt }) {
      const job = selection.job;
      const [revision, setRevision] = React.useState(0);
      const [confirm, setConfirm] = React.useState(null);
      const [queueOpen, setQueueOpen] = React.useState(null);
      const showQueue = queueOpen ?? (selection.state === 'uncertain');
      const detail = useRead('job', { job, connectionId }, revision + refresh);
      const queue = useRead('queue', showQueue ? { job, connectionId } : null,
        revision + refresh, boardPollMs);
      const data = detail.value;
      const detailBuilds = data?.builds ?? [];
      const overviewBuilds = overviewJob?.builds ?? [];
      const orderedBuilds = (data?.checkedAt ?? 0) > overviewCheckedAt
        ? [...overviewBuilds, ...detailBuilds]
        : [...detailBuilds, ...overviewBuilds];
      const builds = [...new Map(orderedBuilds.map(build => [build.number, build])).values()]
        .sort((first, second) => second.number - first.number).slice(0, 30);
      const latestNumber = builds[0]?.number;
      React.useEffect(() => {
        if (!latestNumber || selection.buildNumber || selection.queueId || selection.state === 'uncertain') return;
        onSelect(previous => previous === selection ? { ...selection, buildNumber: latestNumber } : previous);
      }, [latestNumber, selection, onSelect]);
      if (!data) return h(ReadState, { t, state: detail });
      const deployment = data.parameters.some(parameter => parameter.name === 'SERVICE');
      const choose = target => onSelect({ job, ...target });
      const target = selection.buildNumber ? { buildNumber: selection.buildNumber }
        : selection.queueId ? { queueId: selection.queueId }
          : selection.state === 'uncertain' ? null
            : latestNumber ? { buildNumber: latestNumber } : null;
      const reference = target?.buildNumber ? ' #' + target.buildNumber : target?.queueId ? ' queue:' + target.queueId : '';
      const command = '/jenkins ' + job + reference;
      return h('article', { className: 'jp-detail' },
        h('header', { className: 'jp-job-heading' },
          h('h2', null, job),
          h('div', { className: 'jp-actions' },
            h('a', { href: data.url, target: '_blank', rel: 'noreferrer', className: 'jp-link' }, t('openJenkins')),
            data.buildable && data.unsupported.length === 0 ? h(Button, {
              onClick: () => setConfirm(data),
            }, t(deployment ? 'deploy' : 'start')) : null)),
        h(panel.SendToChat, { key: command, t, command }),
        data.unsupported.length > 0 ? h('p', { className: 'jp-muted' }, t('unsupported')) : null,
        selection.state === 'uncertain' ? h('p', { className: 'jp-error', role: 'status' }, t('uncertain')) : null,
        h(ReadState, { t, state: detail }),
        h('section', { className: 'jp-section jp-history' },
          h('div', { className: 'jp-actions jp-split' },
            h('h3', null, t('recent')),
            h(Button, { variant: 'outline', 'aria-expanded': showQueue,
              onClick: () => setQueueOpen(!showQueue) }, t(showQueue ? 'hideQueue' : 'showQueue'))),
          builds.length === 0 ? h('p', { className: 'jp-muted' }, t('recentEmpty')) : h('ul', { className: 'jp-list jp-build-list' }, builds.map(build =>
            h('li', { key: build.number }, h('button', {
              type: 'button', className: 'jp-row', 'aria-pressed': target?.buildNumber === build.number,
              onClick: () => choose({ buildNumber: build.number }),
            }, h('span', null, '#' + build.number), h(Status, { t, state: build.status }),
            build.services.length ? h('span', { className: 'jp-services' }, build.services.join('、')) : null,
            h('small', null, build.timestamp === null ? '–' : new Date(build.timestamp).toLocaleString()),
            h('small', null, formatDuration(build.duration)))),
          )),
          showQueue ? h('section', { className: 'jp-queue', 'aria-label': t('queue') },
            h(ReadState, { t, state: queue }),
            queue.value?.length === 0 ? h('p', { className: 'jp-muted' }, t('emptyQueue')) : queue.value?.map(item =>
              h('button', {
                type: 'button', key: item.id, className: 'jp-row', 'aria-pressed': selection.queueId === item.id,
                onClick: () => choose({ queueId: item.id }),
              }, h('span', null, t('queueId', { id: item.id })),
              item.services.length ? h('span', { className: 'jp-services' }, item.services.join('、')) : null,
              h('small', null, item.reason)),
            )) : null,
        ),
        target ? h(BuildStatus, { key: JSON.stringify(target), t, connectionId, job, target, revision: revision + refresh }) : null,
        confirm ? h(BuildDialog, {
          t, job: confirm, connectionId, onClose: () => setConfirm(null),
          onSubmitted: result => {
            setConfirm(null);
            setQueueOpen(true);
            setRevision(value => value + 1);
            choose({ state: result.state, ...(result.queueId ? { queueId: result.queueId } : {}) });
          },
        }) : null,
      );
    }

    function filterJobs(jobs, query) {
      const needle = query.trim().toLowerCase();
      if (!needle) return jobs;
      const includes = value => value.toLowerCase().includes(needle);
      const matchesService = item => item.services.some(includes);
      return jobs.flatMap(job => {
        if (includes(job.name) || includes(job.fullName)) return [job];
        const builds = job.builds.filter(matchesService);
        const queue = job.queue.filter(matchesService);
        return builds.length || queue.length ? [{ ...job, builds, queue, inQueue: queue.length > 0 }] : [];
      });
    }

    function jobState(job) {
      if (job.builds.some(build => build.status === 'running')) return 'running';
      if (job.queue.length > 0 || job.inQueue) return 'queued';
      return job.builds[0]?.status ?? 'no-build';
    }

    function DeploymentBoard({ t, response, jobs, scope, selection, onSelect }) {
      const data = response.value;
      if (!data) return h(ReadState, { t, state: response });
      const running = jobs.flatMap(job => job.builds.filter(build => build.status === 'running').map(build => ({
        ...build, job, target: { buildNumber: build.number }, status: 'running',
      })));
      const queued = jobs.flatMap(job => {
        if (job.queue.length > 0) return job.queue.map(item => ({
          ...item, job, target: { queueId: item.id }, status: 'queued',
        }));
        return job.inQueue && !job.builds.some(build => build.status === 'running')
          ? [{ job, target: {}, status: 'queued', services: [] }] : [];
      });
      const queueCountKnown = data.queueAvailable && queued.every(item => item.id);
      const active = [...running, ...queued];
      const failed = jobs.filter(job => job.builds[0]?.status === 'failure').length;
      const counts = [
        { label: t('status.running'), value: running.length, state: 'running' },
        { label: t('status.queued'), value: queueCountKnown ? queued.length : '–', state: 'queued' },
        { label: t('lastFailure'), value: failed, state: 'failure' },
      ];
      return h('section', { className: 'jp-board', 'aria-label': t('andon') },
        h('header', { className: 'jp-job-heading' },
          h('h2', null, t('andon')),
          h('span', { className: 'jp-muted' }, scope + ' · ' + t('updated', { time: new Date(data.checkedAt).toLocaleTimeString() }))),
        h('dl', { className: 'jp-board-counts' }, counts.map(({ label, value, state }) => h('div', { key: state, 'data-state': state },
          h('dt', null, label), h('dd', null, value)))),
        response.error ? h('p', { className: 'jp-error', role: 'status' }, t('stale')) : null,
        !data.queueAvailable ? h('p', { className: 'jp-muted', role: 'status' }, t('queueUnavailable')) : null,
        active.length ? h('ul', { className: 'jp-list jp-current', 'aria-label': t('active') }, active.map(item => h('li', {
          key: JSON.stringify([item.job.fullName, item.target]),
        }, h('button', {
          type: 'button', className: 'jp-row', onClick: () => onSelect({ job: item.job.fullName, ...item.target }),
          'aria-pressed': selection?.job === item.job.fullName && (
            item.number ? selection.buildNumber === item.number || Boolean(item.queueId && selection.queueId === item.queueId)
              : item.id ? selection.queueId === item.id : true
          ),
        },
          h(Status, { t, state: item.status }),
          h('strong', null, item.job.name),
          h('span', { className: 'jp-muted' }, item.number ? t('buildNumber', { id: item.number })
            : item.id ? t('queueId', { id: item.id }) : t('queueDetailsUnavailable')),
          item.services.length > 0 ? h('span', { className: 'jp-services' }, item.services.join('、')) : null)))) : null,
      );
    }

    function JobsPanel({ t, connectionId, refresh }) {
      const [view, setView] = React.useState('');
      const [folder, setFolder] = React.useState('');
      const [query, setQuery] = React.useState('');
      const [selection, setSelection] = React.useState(null);
      const [detailOpen, setDetailOpen] = React.useState(false);
      const [notice, setNotice] = React.useState('');
      const listRef = React.useRef(null);
      const detailRef = React.useRef(null);
      const focusDetail = React.useRef(false);
      const root = useRead('list', { connectionId }, refresh);
      const result = useRead('overview', { connectionId, view, folder }, refresh, boardPollMs);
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
          focusDetail.current = true;
          setSelection(target);
          setDetailOpen(true);
        };
        reveal();
        subscriptions.add(reveal);
        return () => subscriptions.delete(reveal);
      }, [connectionId, t]);
      React.useEffect(() => {
        if (!detailOpen || !focusDetail.current) return;
        focusDetail.current = false;
        detailRef.current?.focus({ preventScroll: true });
        detailRef.current?.scrollIntoView({ block: 'nearest' });
      }, [selection, detailOpen]);
      const show = target => {
        setSelection(target);
        setDetailOpen(true);
      };
      const openScope = (nextView, nextFolder) => {
        setView(nextView);
        setFolder(nextFolder);
        setQuery('');
        setSelection(null);
        setDetailOpen(false);
      };
      const pick = job => {
        setNotice('');
        if (job.folder) openScope(view, job.fullName);
        else show({ job: job.fullName });
      };
      const jobs = result.value?.jobs ?? [];
      const matches = filterJobs(jobs, query);
      const scope = [folder || view || t('allJobs'), query.trim()].filter(Boolean).join(' · ');
      const folders = folder ? folder.split('/') : [];
      return h(React.Fragment, null,
        notice ? h('p', { className: 'jp-error', role: 'status' }, notice) : null,
        h(DeploymentBoard, {
          t, response: result, jobs: matches, scope, selection,
          onSelect: target => { focusDetail.current = true; show(target); },
        }),
        h('div', { className: 'jp-grid eden-service-split', 'data-detail-open': detailOpen },
          h('aside', { className: 'jp-browser eden-service-list', 'aria-label': t('jobs'), ref: listRef },
            h('div', { className: 'jp-filters' },
              h('label', null, t('view'), h(panel.Field, {
                as: 'select',
                value: view, onChange: event => openScope(event.target.value, ''),
              }, h('option', { value: '' }, t('allViews')),
              (root.value?.views ?? []).map(name => h('option', { key: name, value: name }, name)))),
              h('div', { className: 'jp-crumbs' },
                h('button', { type: 'button', onClick: () => openScope(view, '') }, t('allJobs')),
                folders.map((part, index) => h('button', {
                  type: 'button', key: index, onClick: () => openScope(view, folders.slice(0, index + 1).join('/')),
                }, part)),
              ),
              h(panel.Field, {
                type: 'search', 'aria-label': t('search'), placeholder: t('search'), value: query,
                onChange: event => setQuery(event.target.value),
              }),
            ),
            result.value && matches.length === 0 ? h(panel.EmptyState, { title: t('emptyJobs') }) : null,
            h('ul', { className: 'jp-list' }, matches.map(job => h('li', { key: job.fullName },
              h('button', {
                type: 'button', className: 'jp-row', 'aria-pressed': selection?.job === job.fullName,
                'data-jenkins-job': job.fullName, onClick: () => pick(job),
              }, h('span', null, job.name), job.folder ? h('span', { 'aria-hidden': true }, '›') : h(Status, { t, state: jobState(job) })),
            ))),
          ),
          h('div', {
            className: 'jp-details eden-service-detail', ref: detailRef,
            role: 'region', tabIndex: -1, 'aria-label': selection?.job ?? t('selectJob'),
          },
            h(panel.BackToList, { t, open: detailOpen, onBack: () => setDetailOpen(false), listRef }),
            selection ? h(JobDetail, {
              key: selection.job, t, connectionId, selection, onSelect: setSelection, refresh,
              overviewJob: jobs.find(job => job.fullName === selection.job),
              overviewCheckedAt: result.value?.checkedAt ?? 0,
            })
              : h(panel.EmptyState, { title: t('selectJob') }),
          ),
        ),
      );
    }

    const probeConnection = signal => api('checkConnection', {}, signal);

    function JenkinsPanel({ t }) {
      const [refresh, setRefresh] = React.useState(0);
      const connection = panel.useConnection(probeConnection);
      const { state } = connection;
      const info = state.connection;
      return h('section', { className: 'jp-panel eden-service-panel', 'aria-label': t('panel') },
        h(Styles),
        h(panel.PanelHeader, {
          t, title: t('panel'), subtitle: t('subtitle'), state, onConnect: connection.show,
          refreshLabel: t('refresh'), onRefresh: () => setRefresh(value => value + 1),
        }),
        h(panel.ConnectionState, { t, state, onConnect: connection.show, retry: connection.check, connectHint: t('connectFirst') }),
        state.status === 'ready' ? h(JobsPanel, { key: info.id, t, connectionId: info.id, refresh }) : null,
        connection.open ? h(ConnectionDialog, {
          t, connection: info, onClose: connection.close, message: state.status === 'needs-auth' ? state.message : undefined,
          onSaved: saved => { connection.accept(saved); setRefresh(value => value + 1); },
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
      const services = data?.build?.services ?? data?.services;
      return h('div', { className: 'jp-card' },
        h(Styles),
        h('strong', null, 'Jenkins'),
        data ? h(React.Fragment, null,
          h('div', { className: 'jp-card-body jp-actions' }, h('span', null, data.job),
            number ? h('small', null, t('buildNumber', { id: number }))
              : queueId ? h('small', null, t('queueId', { id: queueId })) : null,
            h(Status, { t, state: data.state })),
          Array.isArray(services) && services.length > 0 ? h('p', { className: 'jp-services' }, t('services') + ' · ' + services.join('、')) : null,
          data.waitTimedOut ? h('p', { className: 'jp-muted' }, t('watchPending')) : null,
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
.jp-job-heading, .jp-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }
.jp-job-heading, .jp-split { justify-content: space-between; }
.jp-job-heading h2, .jp-section h3 { margin: 0; overflow-wrap: anywhere; }
.jp-job-heading h2 { font-size: 17px; }
.jp-section h3 { font-size: 14px; }
.jp-board { display: grid; gap: 12px; padding: 14px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
.jp-board p { margin: 0; }
.jp-board-counts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 0; }
.jp-board-counts > div { padding: 8px 12px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); }
.jp-board-counts dt { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.jp-board-counts dd { margin: 2px 0 0; font-size: 20px; font-weight: 600; font-variant-numeric: tabular-nums; }
.jp-board-counts [data-state="running"] dd { color: var(--dsw-alias-brand-primary); }
.jp-board-counts [data-state="queued"] dd { color: var(--dsw-alias-state-warn-primary); }
.jp-board-counts [data-state="failure"] dd { color: var(--dsw-alias-state-error-primary); }
.jp-grid { display: grid; grid-template-columns: minmax(205px, 290px) minmax(0, 1fr); gap: 12px; margin-top: 16px; align-items: start; }
.jp-browser, .jp-details, .jp-card { border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; min-width: 0; }
.jp-browser { padding: 10px; max-height: min(76vh, 780px); overflow: auto; }
.jp-filters, .jp-form, .jp-detail, .jp-section { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.jp-filters { margin-bottom: 10px; }
.jp-filters label, .jp-form label { display: flex; flex-direction: column; gap: 5px; }
.jp-form .jp-checkbox { flex-direction: row; align-items: start; }
.jp-choices { min-width: 0; margin: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; padding: 10px; }
.jp-choices legend { padding-inline: 4px; font-weight: 600; }
.jp-choice-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(126px, 100%), 1fr)); gap: 4px; }
.jp-choice-grid .jp-checkbox { align-items: center; min-width: 0; padding: 6px; border-radius: 6px; overflow-wrap: anywhere; }
.jp-choice-grid .jp-checkbox:has(input:checked) { background: var(--dsw-alias-bg-layer-2); }
.jp-choice-grid input { flex: none; margin: 0; accent-color: var(--dsw-alias-state-business-primary); }
.jp-choices small { margin-top: 5px; }
.jp-form small, .jp-muted, .jp-row small, .jp-stages small { color: var(--dsw-alias-label-secondary); }
.jp-form small { display: block; }
.jp-form textarea.eden-service-field { min-height: 70px; }
.jp-form p, .jp-section p, .jp-card p { margin: 0; }
.jp-modal { width: 460px; max-width: calc(100vw - 36px); }
.jp-crumbs { display: flex; flex-wrap: wrap; gap: 4px 8px; }
.jp-crumbs button { border: 0; padding: 1px 0; background: transparent; color: var(--dsw-alias-brand-primary); cursor: pointer; overflow-wrap: anywhere; }
.jp-list, .jp-stages { list-style: none; padding: 0; margin: 0; display: grid; gap: 4px; }
.jp-current, .jp-build-list { max-height: 156px; overflow: auto; scrollbar-gutter: stable; }
.jp-row { width: 100%; display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center; padding: 7px 8px; border: 1px solid transparent; border-radius: 6px; background: transparent; color: inherit; text-align: left; cursor: pointer; font: inherit; overflow-wrap: anywhere; }
.jp-browser .jp-row { justify-content: space-between; }
.jp-row:hover, .jp-row[aria-pressed="true"] { background: var(--dsw-alias-bg-layer-2); }
.jp-row[aria-pressed="true"] { border-color: var(--dsw-alias-border-l2); }
.jp-detail { padding: 14px; }
.jp-build-detail { min-height: 76px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-l1); }
.jp-build-detail p { margin: 0; }
.jp-services { color: var(--dsw-alias-label-secondary); font-size: 12px; overflow-wrap: anywhere; }
.jp-link { color: var(--dsw-alias-brand-primary); }
.jp-error { color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
.jp-log { margin: 0; padding: 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-2); white-space: pre-wrap; overflow-wrap: anywhere; overflow: auto; max-height: 340px; min-height: 66px; font-size: 12px; }
.jp-log-section summary { width: fit-content; color: var(--dsw-alias-label-primary); font-weight: 600; cursor: pointer; }
.jp-log-body { display: grid; gap: 6px; margin-top: 8px; }
.jp-stages li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; padding: 5px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.jp-queue { display: grid; gap: 4px; padding: 8px; max-height: 132px; overflow: auto; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; }
.jp-status { border: 1px solid currentColor; border-radius: 999px; padding: 1px 7px; white-space: nowrap; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.jp-status[data-state="queued"], .jp-status[data-state="unstable"], .jp-status[data-state="uncertain"] { color: var(--dsw-alias-state-warn-primary); }
.jp-status[data-state="running"] { color: var(--dsw-alias-brand-primary); }
.jp-status[data-state="success"] { color: var(--dsw-alias-state-success-primary); }
.jp-status[data-state="failure"] { color: var(--dsw-alias-state-error-primary); }
.jp-card { padding: 10px; overflow-wrap: anywhere; }
.jp-card-body { margin: 6px 0 8px; }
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
        }, panel.Icon));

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
          for (const key of ['jenkins_build_status', 'jenkins_start_build', 'jenkins_watch_build']) {
            yield ctx.slots.register({ name: 'tool.call.toolview', key, locale: ns, inject: () => actions }, JenkinsToolCard);
          }
        });
      },
    };
  },
});
