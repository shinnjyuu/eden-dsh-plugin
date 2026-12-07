function createPanelUI(React, primitives, iconPath) {
  const { Button, Modal } = primitives;
  const h = React.createElement;
  const words = {
    zh: {
      'service.checking': '正在检查连接…',
      'service.ready': '已连接',
      'service.unconfigured': '尚未连接',
      'service.needs-auth': '需要重新登录',
      'service.error': '无法检查连接',
      'service.unreachable': '暂时无法连接，请检查网络后重试。',
      'service.connect': '连接设置',
      'service.retry': '重试',
      'service.back': '返回列表',
      'pager.label': '分页',
      'pager.previous': '上一页',
      'pager.next': '下一页',
      'pager.page': '第 {page} / {pages} 页 · 共 {total} 条',
      'pager.unknown': '第 {page} 页',
    },
    en: {
      'service.checking': 'Checking connection…',
      'service.ready': 'Connected',
      'service.unconfigured': 'Not connected',
      'service.needs-auth': 'Sign in again',
      'service.error': 'Could not check the connection',
      'service.unreachable': 'The service could not be reached. Check your network and try again.',
      'service.connect': 'Connection settings',
      'service.retry': 'Retry',
      'service.back': 'Back to list',
      'pager.label': 'Pagination',
      'pager.previous': 'Previous',
      'pager.next': 'Next',
      'pager.page': '{page} / {pages} · {total} items',
      'pager.unknown': 'Page {page}',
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
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
      'aria-hidden': true }, h('path', { d: iconPath }));
  }

  function Field({ as = 'input', className, ...props }) {
    return h(as, {
      ...props,
      className: className ? 'eden-service-field ' + className : 'eden-service-field',
    });
  }

  async function openChatWithPrompt(ctx, text) {
    const doc = globalThis.document;
    ctx.layout?.selectPanel?.(null);
    let pendingInput;
    for (let frame = 0; doc && frame < 16; frame++) {
      await new Promise(resolve => (globalThis.requestAnimationFrame ?? setTimeout)(resolve));
      if (ctx.layout?.panelInfo?.getSnapshot().activePanelId != null) return 'cancelled';
      // Eden's right bar can host a second conversation. Only edit the main occurrence.
      const main = doc.querySelector('.eden-dsh-content');
      if (main?.hasAttribute('data-global-panel')) continue;
      const scope = main ?? doc;
      const surface = Array.from(scope.querySelectorAll('[data-conversation-content]:not([data-conversation-variant="embedded"])'))
        .find(node => node.getClientRects().length && !node.closest('[inert]'));
      const id = surface?.dataset.conversationSession;
      const binding = id && ctx.sessions?.binding?.(id);
      const input = binding && ctx.conversation?.input?.for?.(binding.ctx);
      pendingInput = input;
      const selector = '[data-composer-input][contenteditable="true"], textarea[data-composer-input], [data-composer-card] textarea';
      const editor = (surface ?? main)?.querySelector(selector) ?? (!main && !surface ? doc.querySelector(selector) : null);
      if (!editor?.getClientRects().length || editor.disabled || editor.readOnly || editor.closest('[inert], [data-conversation-variant="embedded"]')) continue;
      if (input) {
        try {
          input.setDraft(text);
          input.focus();
          return 'prefilled';
        } catch { /* The Work input remounted; use the visible editor below. */ }
      }
      if (editor.tagName === 'TEXTAREA') {
        Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(editor, text);
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        editor.dispatchEvent(new Event('change', { bubbles: true }));
        editor.focus();
        editor.setSelectionRange(text.length, text.length);
      } else {
        editor.textContent = text;
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        editor.focus();
        const range = doc.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
        const selection = doc.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      return 'prefilled';
    }
    if (pendingInput) {
      try {
        pendingInput.setDraft(text);
        pendingInput.focus();
        return 'prefilled';
      } catch { /* The conversation may have closed while mounting. */ }
    }
    await globalThis.navigator.clipboard.writeText(text);
    return 'copied';
  }

  function DiscussInChat({ ctx, prompt, label = '去对话中讨论', secondary = false, onOpen }) {
    async function open() {
      onOpen?.();
      let copied = false;
      try {
        if (await openChatWithPrompt(ctx, prompt) !== 'copied') return;
        copied = true;
      } catch { /* Offer selectable text when clipboard access is unavailable. */ }
      if (!globalThis.document) return;
      // The button has unmounted after navigation. Show the hint on Work itself.
      const hint = document.createElement('div');
      hint.setAttribute('role', 'status');
      hint.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9999;background:#18181b;color:white;border-radius:6px;padding:8px 14px';
      hint.textContent = copied ? '已复制提示词，可粘贴到对话。' : '预填失败，可手动复制提示词。';
      if (!copied) {
        const field = document.createElement('textarea');
        field.value = prompt;
        field.readOnly = true;
        hint.append(field);
      }
      document.body.append(hint);
      setTimeout(() => hint.remove(), 8000);
    }
    return h('button', { type: 'button', className: secondary ? 'ep-button' : 'ep-button ep-primary', disabled: !prompt, onClick: open }, label);
  }

  function Segment({ options, value, onChange }) {
    return h('div', { className: 'ep-segment' }, options.map(([id, label]) =>
      h('button', { key: id, type: 'button', 'aria-pressed': value === id, onClick: () => onChange(id) }, label)));
  }

  function BrowseBar({ tabs, counts, view, setView, query, setQuery, placeholder }) {
    return h('div', { className: 'ep-subbar' },
      h('div', { className: 'ep-tabs' }, tabs.map(([id, label]) =>
        h('button', { type: 'button', key: id, 'aria-pressed': view === id, onClick: () => setView(id) },
          label, h('small', null, counts?.[id] ?? '–')))),
      h('input', { type: 'search', placeholder, 'aria-label': placeholder, value: query,
        onChange: event => setQuery(event.target.value) }));
  }

  function Pagination({ page, totalPages, total, pageSize = 20, loading, hasMore, onChange, t }) {
    const pages = totalPages ?? (total == null ? null : Math.max(1, Math.ceil(total / pageSize)));
    const label = (key, values = {}) => t ? t(key, values) : words.zh[key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
    const summary = pages == null ? label('pager.unknown', { page }) : label('pager.page', { page, pages, total });
    const canAdvance = hasMore ?? (pages !== null && page < pages);
    return h('nav', { className: 'ep-pager', 'aria-label': label('pager.label'), 'aria-busy': Boolean(loading) },
      h('button', { type: 'button', className: 'ep-button', 'aria-disabled': loading || page <= 1,
        onClick: () => { if (!loading && page > 1) onChange(page - 1); } }, label('pager.previous')),
      h('span', { 'aria-live': 'polite' }, summary),
      h('button', { type: 'button', className: 'ep-button', 'aria-disabled': loading || !canAdvance,
        onClick: () => { if (!loading && canAdvance) onChange(page + 1); } }, label('pager.next')));
  }

  function PanelHeader({ t, title, controls, action, state, onConnect, refreshLabel = '刷新', onRefresh }) {
    return h(React.Fragment, null, h('style', null, styles),
      h('header', { className: 'ep-head' },
        h('h1', null, title), controls,
        h('div', { className: 'ep-actions' },
          h('button', { type: 'button', className: 'ep-button', onClick: onConnect,
            title: t('service.' + state.status), disabled: state.status === 'checking' },
            h('i', { className: 'ep-dot', 'data-state': state.status }), t('service.connect')),
          h('button', { type: 'button', className: 'ep-button', disabled: state.status !== 'ready', onClick: onRefresh }, refreshLabel), action)));
  }

  function useRead(api, action, args, revision = 0, refreshOnRevision = false) {
    const key = args == null ? null : JSON.stringify(args);
    const [result, setResult] = React.useState({});
    const previousRevision = React.useRef(revision);
    React.useEffect(() => {
      if (key === null) return;
      const controller = new AbortController();
      const request = JSON.parse(key);
      if (refreshOnRevision && revision !== previousRevision.current) request.refresh = true;
      previousRevision.current = revision;
      const accept = data => {
        if (!controller.signal.aborted) setResult({ action, key, revision, ...data });
      };
      api(action, request, controller.signal).then(value => accept({ value }), error => accept({ error: error.message }));
      return () => controller.abort();
    }, [api, action, key, revision, refreshOnRevision]);
    return result.action === action && result.key === key && result.revision === revision ? result : { loading: key !== null };
  }

  function ReadState({ read }) {
    return read.error ? h('p', { className: 'ep-notice', role: 'alert' }, read.error)
      : read.loading ? h('p', { className: 'ep-notice', role: 'status' }, '正在读取…') : null;
  }

  function EmptyState({ title, children, action, alert = false }) {
    return h('div', { className: 'eden-service-empty', ...(alert ? { role: 'alert' } : {}) },
      h('strong', null, title), children ? h('p', null, children) : null, action ?? null);
  }

  function ConnectionState({ t, state, onConnect, retry, connectHint }) {
    if (state.status === 'ready') return null;
    if (state.status === 'checking') {
      return h('div', { className: 'eden-service-loading', role: 'status', 'aria-busy': true },
        h('span', { className: 'eden-service-status' }, h('i', { className: 'ep-dot' }), t('service.checking')),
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
  return { words, Icon, Field, Modal, DiscussInChat, openChatWithPrompt, Segment, BrowseBar, Pagination, useRead, ReadState, useConnection, PanelHeader, ConnectionState, EmptyState, ConnectionForm, BackToList };
}
