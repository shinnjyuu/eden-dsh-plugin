function createPanelUI(React, primitives, iconSource) {
  const { Button, Modal, StateDot } = primitives;
  const h = React.createElement;
  const words = {
    zh: {
      'service.checking': '正在检查连接…',
      'service.ready': '已连接',
      'service.unconfigured': '尚未连接',
      'service.needs-auth': '需要重新登录',
      'service.error': '无法检查连接',
      'service.unreachable': '暂时无法连接，请检查网络后重试。',
      'service.connect': '连接',
      'service.retry': '重试',
      'service.back': '返回列表',
      'service.sendToChat': '发送到对话',
      'service.commandCopied': '已复制命令，粘贴到对话输入框回车即可',
      'service.commandCopyFailed': '复制失败，可手动复制命令',
    },
    en: {
      'service.checking': 'Checking connection…',
      'service.ready': 'Connected',
      'service.unconfigured': 'Not connected',
      'service.needs-auth': 'Sign in again',
      'service.error': 'Could not check the connection',
      'service.unreachable': 'The service could not be reached. Check your network and try again.',
      'service.connect': 'Connect',
      'service.retry': 'Retry',
      'service.back': 'Back to list',
      'service.sendToChat': 'Send to chat',
      'service.commandCopied': 'Command copied. Paste it in the composer and press Enter.',
      'service.commandCopyFailed': 'Copy failed. You can copy the command manually.',
    },
  };

  function useConnection(probe) {
    const [state, setState] = React.useState({ status: 'checking' });
    const [open, setOpen] = React.useState(false);
    const active = React.useRef(null);
    const prompted = React.useRef(false);
    const check = React.useCallback(() => {
      active.current?.abort();
      const attempt = new AbortController();
      active.current = attempt;
      setState(previous => ({ status: 'checking', connection: previous.connection }));
      probe(attempt.signal).then(
        next => {
          if (attempt.signal.aborted) return;
          setState(next);
          if (!prompted.current && (next.status === 'unconfigured' || next.status === 'needs-auth')) {
            prompted.current = true;
            setOpen(true);
          }
        },
        error => {
          if (!attempt.signal.aborted) {
            setState(previous => ({ status: 'error', connection: previous.connection, message: error.message }));
          }
        },
      );
    }, [probe]);
    React.useEffect(() => {
      check();
      return () => active.current?.abort();
    }, [check]);
    const show = React.useCallback(() => {
      prompted.current = true;
      setOpen(true);
    }, []);
    const close = React.useCallback(() => setOpen(false), []);
    const accept = React.useCallback((connection, products) => {
      active.current?.abort();
      setState({ status: 'ready', connection, products });
      close();
    }, [close]);
    return { state, open, show, close, check, accept };
  }

  function Icon({ size = 18 }) {
    return h('img', {
      className: 'eden-service-icon', src: iconSource, alt: '', width: size, height: size, draggable: false,
    });
  }

  function Field({ as = 'input', className, ...props }) {
    return h(as, {
      ...props,
      className: className ? 'eden-service-field ' + className : 'eden-service-field',
    });
  }

  function SendToChat({ t, command }) {
    const [result, setResult] = React.useState(null);
    async function copy() {
      try {
        await navigator.clipboard.writeText(command);
        setResult('service.commandCopied');
      } catch {
        setResult('service.commandCopyFailed');
      }
    }
    return h('div', { className: 'eden-service-send-chat' },
      h('button', { type: 'button', className: 'eden-service-action-button', onClick: copy }, t('service.sendToChat')),
      h('span', { role: 'status', className: 'eden-service-send-hint' }, result ? t(result) : null),
      result === 'service.commandCopyFailed' ? h('code', null, command) : null,
    );
  }

  function PanelHeader({ t, title, subtitle, state, onConnect, refreshLabel, onRefresh, refreshing = false, extra = null }) {
    const { status, connection } = state;
    const name = connection?.account ?? connection?.username;
    return h(React.Fragment, null,
      h('style', null, styles),
      h('header', { className: 'eden-service-head' },
        h('div', { className: 'eden-service-heading' },
          h('span', { className: 'eden-service-mark', 'aria-hidden': true }, h(Icon, { size: 24 })),
          h('div', null, h('h1', null, title), subtitle ? h('p', null, subtitle) : null)),
        h('div', { className: 'eden-service-actions' },
          status !== 'checking'
            ? h('span', { className: 'eden-service-status' },
                h(StateDot, { state: status === 'ready' ? 'done' : status === 'error' ? 'error' : 'warning' }),
                status === 'ready' && name ? name : t('service.' + status))
            : null,
          extra,
          h(Button, { variant: 'outline', size: 'sm', onClick: onConnect, disabled: status === 'checking' }, t('service.connect')),
          onRefresh && status === 'ready'
            ? h(Button, { variant: 'outline', size: 'sm', onClick: onRefresh, disabled: refreshing }, refreshLabel)
            : null)));
  }

  function EmptyState({ title, children, action, alert = false }) {
    return h('div', { className: 'eden-service-empty', ...(alert ? { role: 'alert' } : {}) },
      h('strong', null, title), children ? h('p', null, children) : null, action ?? null);
  }

  function ConnectionState({ t, state, onConnect, retry, connectHint }) {
    if (state.status === 'ready') return null;
    if (state.status === 'checking') {
      return h('div', { className: 'eden-service-loading', role: 'status', 'aria-busy': true },
        h('span', { className: 'eden-service-status' }, h(StateDot, { state: 'ongoing' }), t('service.checking')),
        h('div', { className: 'eden-service-placeholders', 'aria-hidden': true },
          h('div', null), h('div', null)));
    }
    const failed = state.status === 'error';
    return h(EmptyState, {
      title: t('service.' + state.status),
      alert: failed || state.status === 'needs-auth',
      action: h(Button, { size: 'sm', variant: failed ? 'outline' : 'primary', onClick: failed ? retry : onConnect },
        t(failed ? 'service.retry' : 'service.connect')),
    }, state.message || (failed ? t('service.unreachable') : connectHint));
  }

  function ConnectionForm({ title, closeLabel, cancelLabel, saveLabel, savingLabel, onClose, onSave, onSaved, children, disabled = false, message }) {
    const formId = React.useId();
    const operation = React.useRef(null);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    React.useEffect(() => () => operation.current?.abort(), []);
    const close = () => { if (!operation.current) onClose(); };
    async function submit(event) {
      event.preventDefault();
      if (operation.current || disabled) return;
      const controller = new AbortController();
      operation.current = controller;
      setBusy(true);
      setError('');
      try {
        const result = await onSave(controller.signal);
        if (!controller.signal.aborted) onSaved(result);
      } catch (failure) {
        if (!controller.signal.aborted) setError(failure.message);
      } finally {
        operation.current = null;
        if (!controller.signal.aborted) setBusy(false);
      }
    }
    return h(Modal, {
      open: true, title, closeLabel, onClose: close, className: 'eden-service-dialog',
      footer: h(React.Fragment, null,
        h(Button, { variant: 'outline', onClick: close, disabled: busy }, cancelLabel),
        h(Button, { type: 'submit', form: formId, disabled: disabled || busy }, busy ? savingLabel : saveLabel)),
    }, h('form', { className: 'eden-service-form', id: formId, onSubmit: submit },
      children(busy),
      error || message ? h('p', { className: 'eden-service-form-error', role: 'alert' }, error || message) : null));
  }

  function BackToList({ t, open, onBack, listRef }) {
    const button = React.useRef(null);
    React.useEffect(() => {
      if (open && button.current?.getClientRects().length) button.current.focus();
    }, [open]);
    return open ? h(Button, {
      ref: button, variant: 'ghost', size: 'sm', className: 'eden-service-back',
      onClick: () => {
        onBack();
        requestAnimationFrame(() => {
          const list = listRef?.current;
          (list?.querySelector('button[aria-pressed="true"]') ?? list?.querySelector('button, input, select'))?.focus();
        });
      },
    }, t('service.back')) : null;
  }

  const styles = __EDEN_PANEL_STYLES__;
  return { words, Icon, Field, SendToChat, useConnection, PanelHeader, ConnectionState, EmptyState, ConnectionForm, BackToList };
}
