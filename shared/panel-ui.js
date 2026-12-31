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

  const viewerFit = { scale: 1, x: 0, y: 0, rotation: 0 };
  const viewerOrigin = { x: 0, y: 0 };
  const viewerZoomStep = 1.2;

  function clampViewerZoom(scale) {
    return Math.min(8, Math.max(0.25, scale));
  }

  function zoomViewerAt({ scale, x, y }, nextScale, pointer, center) {
    const zoom = clampViewerZoom(nextScale);
    const ratio = zoom / scale;
    return {
      scale: zoom,
      x: x + (pointer.x - center.x - x) * (1 - ratio),
      y: y + (pointer.y - center.y - y) * (1 - ratio),
    };
  }

  function nextDoubleClickScale(currentScale, fitScale, naturalRatio) {
    return currentScale > fitScale ? fitScale : clampViewerZoom(Math.max(2, naturalRatio));
  }

  function viewerButton(label, onClick, content, props) {
    return h('button', { type: 'button', title: label, 'aria-label': label, onClick, ...props }, content);
  }

  function viewerIcon(path) {
    return h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
      'aria-hidden': true }, h('path', { d: path }));
  }

  function ImageViewer({ src, alt, labels, onClose }) {
    const dialog = React.useRef(null);
    const stage = React.useRef(null);
    const image = React.useRef(null);
    const drag = React.useRef(null);
    const dragged = React.useRef(false);
    const [dragging, setDragging] = React.useState(false);
    const [view, setView] = React.useState(viewerFit);
    const [natural, setNatural] = React.useState({ width: 0, height: 0 });
    const [viewport, setViewport] = React.useState({ width: 0, height: 0 });
    // Fit the rotated image to the stage and keep small originals at their natural size.
    const sideways = view.rotation % 180 !== 0;
    const fit = natural.width && natural.height && Math.min(1,
      viewport.width / (sideways ? natural.height : natural.width),
      viewport.height / (sideways ? natural.width : natural.height));

    function centerAt(element) {
      const rect = element.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    const zoomBy = React.useCallback((factor, pointer = viewerOrigin, center = viewerOrigin) => {
      setView(current => ({ ...current, ...zoomViewerAt(current, current.scale * factor, pointer, center) }));
    }, []);
    const reset = React.useCallback(() => setView(viewerFit), []);
    const actualSize = React.useCallback(() => {
      if (fit) setView(current => ({ ...current, scale: clampViewerZoom(1 / fit), x: 0, y: 0 }));
    }, [fit]);
    const rotate = React.useCallback(() => {
      setView(current => ({ ...current, rotation: (current.rotation + 90) % 360 }));
    }, []);

    React.useLayoutEffect(() => {
      const layer = dialog.current;
      const surface = stage.current;
      layer.showModal();
      const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => setViewport({ width, height }));
      observer.observe(surface);
      const wheel = event => {
        event.preventDefault();
        if (event.deltaY === 0) return;
        zoomBy(event.deltaY < 0 ? viewerZoomStep : 1 / viewerZoomStep,
          { x: event.clientX, y: event.clientY }, centerAt(surface));
      };
      surface.addEventListener('wheel', wheel, { passive: false });
      return () => {
        surface.removeEventListener('wheel', wheel);
        observer.disconnect();
        layer.close();
      };
    }, [zoomBy]);

    React.useLayoutEffect(() => {
      const layer = dialog.current;
      const shortcuts = new Map([
        ['Escape', onClose], ['+', () => zoomBy(viewerZoomStep)], ['=', () => zoomBy(viewerZoomStep)],
        ['-', () => zoomBy(1 / viewerZoomStep)], ['0', reset], ['1', actualSize], ['r', rotate], ['R', rotate],
      ]);
      function keydown(event) {
        const active = layer.ownerDocument.activeElement;
        if (!layer.open || event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey
          || (active && active !== layer.ownerDocument.body && !layer.contains(active))) return;
        if (event.key === 'Tab') {
          const buttons = [...layer.querySelectorAll('button:not(:disabled)')];
          if (!buttons.includes(active) || active === (event.shiftKey ? buttons[0] : buttons.at(-1))) {
            event.preventDefault();
            (event.shiftKey ? buttons.at(-1) : buttons[0]).focus();
          }
          return;
        }
        const action = shortcuts.get(event.key);
        if (!action) return;
        event.preventDefault();
        event.stopPropagation();
        action();
      }
      const options = { capture: true };
      window.addEventListener('keydown', keydown, options);
      return () => window.removeEventListener('keydown', keydown, options);
    }, [actualSize, onClose, reset, rotate, zoomBy]);

    function startDrag(event) {
      const { pointerId, clientX, clientY, target } = event;
      const pan = target === image.current;
      if (event.button !== 0 || drag.current || (!pan && target !== stage.current && target !== dialog.current)) return;
      target.setPointerCapture(pointerId);
      drag.current = { pointerId, x: clientX, y: clientY, distance: 0, pan };
      dragged.current = false;
      if (pan) setDragging(true);
    }

    function moveDrag(event) {
      const active = drag.current;
      if (!active || active.pointerId !== event.pointerId) return;
      const dx = event.clientX - active.x;
      const dy = event.clientY - active.y;
      if (dx === 0 && dy === 0) return;
      active.x = event.clientX;
      active.y = event.clientY;
      active.distance += Math.hypot(dx, dy);
      dragged.current = active.distance > 4;
      if (active.pan) setView(current => ({ ...current, x: current.x + dx, y: current.y + dy }));
    }

    function stopDrag(event) {
      if (drag.current?.pointerId !== event.pointerId) return;
      if (event.type === 'pointerup') moveDrag(event);
      drag.current = null;
      setDragging(false);
      // The browser releases pointer capture after pointerup or pointercancel.
    }

    function doubleClick(event) {
      if (dragged.current || !fit) return;
      const pointer = { x: event.clientX, y: event.clientY };
      const center = centerAt(stage.current);
      setView(current => {
        const scale = nextDoubleClickScale(current.scale, viewerFit.scale, 1 / fit);
        return { ...current, ...(scale === viewerFit.scale ? { scale, x: 0, y: 0 } : zoomViewerAt(current, scale, pointer, center)) };
      });
    }

    const percent = `${Math.round(view.scale * 100)}%`;
    const closeIcon = 'm6 6 12 12M18 6 6 18';
    return h('dialog', { ref: dialog, className: 'ep-viewer-backdrop', role: 'dialog', 'aria-modal': true,
      'aria-label': labels.dialog, onCancel: event => { event.preventDefault(); onClose(); },
      onPointerDown: startDrag, onPointerMove: moveDrag, onPointerUp: stopDrag,
      onPointerCancel: stopDrag, onLostPointerCapture: stopDrag,
      onClick: event => {
        if (!dragged.current && (event.target === event.currentTarget || event.target === stage.current)) onClose();
      } },
      viewerButton(labels.close, onClose, viewerIcon(closeIcon), { className: 'ep-viewer-close' }),
      h('div', { ref: stage, className: 'ep-viewer-stage', 'data-dragging': dragging || undefined },
        h('img', { ref: image, className: 'ep-viewer-img', src, alt, draggable: false, referrerPolicy: 'no-referrer',
          onLoad: ({ currentTarget }) => setNatural({ width: currentTarget.naturalWidth, height: currentTarget.naturalHeight }),
          onDoubleClick: doubleClick,
          style: { width: natural.width * fit, height: natural.height * fit,
            transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale}) rotate(${view.rotation}deg)` } })),
      h('div', { className: 'ep-viewer-bar' },
        viewerButton(labels.zoomOut, () => zoomBy(1 / viewerZoomStep), viewerIcon('M5 12h14')),
        viewerButton(labels.reset, reset, percent, { 'aria-label': `${labels.reset} (${percent})`, className: 'ep-viewer-percent' }),
        viewerButton(labels.zoomIn, () => zoomBy(viewerZoomStep), viewerIcon('M5 12h14M12 5v14')),
        viewerButton(labels.actualSize, actualSize, '1:1', { disabled: !fit }),
        viewerButton(labels.rotate, rotate, viewerIcon('M20 4v5h-5m5 0a8 8 0 1 0 .4 6')),
        viewerButton(labels.reset, reset, viewerIcon('M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5')),
        viewerButton(labels.close, onClose, viewerIcon(closeIcon))));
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
    for (let frame = 0; doc && frame < 16; frame++) {
      await new Promise(resolve => (globalThis.requestAnimationFrame ?? setTimeout)(resolve));
      if (ctx.layout?.panelInfo?.getSnapshot().activePanelId != null) return 'cancelled';
      // Eden's right bar can host a second conversation. Only edit the main occurrence.
      const main = doc.querySelector('.eden-dsh-content');
      if (main?.hasAttribute('data-global-panel')) continue;
      const scope = main ?? doc;
      const surface = Array.from(scope.querySelectorAll('[data-conversation-content]:not([data-conversation-variant="embedded"])'))
        .find(node => node.getClientRects().length && !node.closest('[inert]'));
      const selector = '[data-composer-input][contenteditable="true"], textarea[data-composer-input], [data-composer-card] textarea';
      const editor = (surface ?? scope).querySelector(selector);
      if (!editor?.getClientRects().length || editor.closest('[inert], [data-conversation-variant="embedded"]')) continue;
      const id = surface?.dataset.conversationSession;
      const binding = id && ctx.sessions?.binding?.(id);
      const input = binding && ctx.conversation?.input?.for?.(binding.ctx);
      const draft = editor.tagName === 'TEXTAREA' ? editor.value : editor.textContent;
      if (draft?.trim() || input?.state?.getSnapshot()?.draft?.trim()) {
        await globalThis.navigator.clipboard.writeText(text);
        return 'copied-preserve-draft';
      }
      if (editor.disabled || editor.readOnly) continue;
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
    await globalThis.navigator.clipboard.writeText(text);
    return 'copied';
  }

  function openNewChatWithPrompt(ctx, text) {
    if (typeof ctx.uiWorkspace?.startSession !== 'function') return 'unavailable';
    ctx.uiWorkspace.startSession(undefined, { prompt: text, whenDraftExists: 'replace' });
    return 'started';
  }

  function DiscussInChat({ ctx, prompt, label = '去对话中讨论', secondary = false, newSession = false, onOpen }) {
    async function open() {
      onOpen?.();
      let outcome;
      try {
        outcome = newSession ? openNewChatWithPrompt(ctx, prompt) : await openChatWithPrompt(ctx, prompt);
        if (outcome === 'prefilled' || outcome === 'cancelled' || outcome === 'started') return;
      } catch { /* Offer selectable text when clipboard access is unavailable. */ }
      if (!globalThis.document) return;
      // The button has unmounted after navigation. Show the hint on Work itself.
      const hint = document.createElement('div');
      hint.setAttribute('role', 'status');
      hint.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9999;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l4);border-radius:6px;padding:8px 14px';
      hint.textContent = outcome === 'copied-preserve-draft' ? '当前对话框已有草稿，已复制提示词，可按需粘贴。'
        : outcome === 'copied' ? '已复制提示词，可粘贴到对话。' : '可手动复制提示词。';
      if (!outcome) {
        const field = document.createElement('textarea');
        field.value = prompt;
        field.readOnly = true;
        field.setAttribute('aria-label', '可复制的提示词');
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

  function ConnectionForm({ title, closeLabel, cancelLabel, saveLabel, savingLabel, onClose, onSave, onSaved,
    children, disabled = false, message, className, contentClassName }) {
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
      open: true, title, closeLabel, onClose: close,
      className: className ? 'eden-service-dialog ' + className : 'eden-service-dialog', contentClassName,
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
  return { words, Icon, Field, Modal, DiscussInChat, openChatWithPrompt, Segment, BrowseBar, Pagination, useRead, ReadState, useConnection, PanelHeader, ConnectionState, EmptyState, ConnectionForm, BackToList,
    ImageViewer, clampViewerZoom, zoomViewerAt, nextDoubleClickScale };
}
