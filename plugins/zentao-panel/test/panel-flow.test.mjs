import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { test } from 'node:test';

const source = (await readFile(new URL('../client.bundle.js', import.meta.url), 'utf8')).replace(/\r\n/g, '\n');

// Exercise the shipped helpers directly, with small element fixtures for rich text.
const slice = (name) => {
  const start = source.indexOf(`function ${name}(`);
  const end = source.indexOf('\n    }\n', start);
  assert.ok(start >= 0 && end > start, `helper ${name} found`);
  return source.slice(start, end + 8);
};
const module = vm.runInNewContext(`
  const FILE_PREFIX = '/zentao-api/file/';
  ${slice('previewFileUrl')}
  ${slice('resolveWebUrl')}
  ${slice('richImageSource')}
  ({ richImageSource });
`, { URL });

class ElementFixture {
  constructor(localName, attributes = {}, childNodes = []) {
    this.localName = localName;
    this.attributes = attributes;
    this.childNodes = childNodes;
    this.style = {};
  }

  getAttribute(name) { return this.attributes[name] ?? null; }
  querySelector(tag) { return this.childNodes.find(node => node.localName === tag); }
}

const previewFixtures = (globals = {}) => vm.runInNewContext(`
  const FILE_PREFIX = '/zentao-api/file/';
  ${source.slice(source.indexOf('    function previewFileUrl('), source.indexOf('    function RichText('))}
  ${slice('PreviewImage')}
  ({ renderRichText, PreviewImage });
`, {
  URL,
  Node: { TEXT_NODE: 3 },
  HTMLElement: ElementFixture,
  React: { useState: (value) => [value, () => {}], useCallback: (fn) => fn },
  h: (type, props, ...children) => ({ type, props, children }),
  ...globals,
});
const view = previewFixtures();

test('linked rich images render as preview controls inside the original text order', () => {
  const base = new URL('https://zentao.example.test/zentao/');
  const linkedImage = new ElementFixture('a', { href: 'https://other.example.test/' }, [
    new ElementFixture('img', { src: 'file-read-7.png', alt: '截图', width: '320', height: '120' }),
  ]);
  const [before, wrapper, after] = view.renderRichText([
    { nodeType: 3, textContent: '[结果]' },
    linkedImage,
    { nodeType: 3, textContent: '[期望]' },
  ], (key) => key, base);
  assert.equal(before, '[结果]');
  assert.equal(after, '[期望]');
  assert.equal(wrapper.type, 'span');
  assert.equal(wrapper.props.href, undefined);
  const control = wrapper.children[0][0];
  assert.equal(control.type, view.PreviewImage);
  assert.equal(control.props.src, '/zentao-api/file/7?preview=1');
  assert.equal(control.props.width, '320px');
  assert.equal(control.props.height, undefined);
});

test('an unavailable image renders a localized placeholder', () => {
  const result = view.PreviewImage({ t: (key) => key, src: null, alt: '测试图片' });
  assert.equal(result.type, 'span');
  assert.equal(result.props.role, 'status');
  assert.equal(result.children[0], 'image.failed');
});

test('an open inline preview portals the shared viewer with localized controls', () => {
  const states = ['ready', true];
  const body = {};
  const ImageViewer = () => {};
  const { PreviewImage } = previewFixtures({
    React: { useState: () => [states.shift(), () => {}], useCallback: fn => fn },
    panel: { ImageViewer },
    document: { body },
    createPortal: (child, target) => ({ child, target }),
  });
  const result = PreviewImage({ t: key => key, src: '/screenshot.png', alt: 'Screenshot' });
  const { child, target } = result.children[1];
  assert.equal(target, body);
  assert.equal(child.type, ImageViewer);
  assert.equal(child.props.src, '/screenshot.png');
  assert.equal(child.props.alt, 'Screenshot');
  assert.deepEqual({ ...child.props.labels }, {
    dialog: 'image.preview', close: 'image.close', zoomIn: 'image.zoomIn', zoomOut: 'image.zoomOut',
    reset: 'image.reset', actualSize: 'image.actualSize', rotate: 'image.rotate',
  });
});

test('rich images resolve local file IDs from relative and absolute ZenTao URLs', () => {
  const base = new URL('https://zentao.example.test/work/zentao/');
  for (const src of [
    'file-read-14928.png',
    './file-read-14928.PNG',
    '/work/zentao/file-read-14928.png',
    'https://zentao.example.test/work/zentao/file-read-14928.png?cache=2#original',
    '//zentao.example.test/work/zentao/file-read-14928.png',
  ]) {
    assert.equal(module.richImageSource(src, base), '/zentao-api/file/14928?preview=1');
  }
});

test('images outside the configured ZenTao instance keep their own URL', () => {
  const base = new URL('https://zentao.example.test/zentao/');
  for (const src of [
    'https://example.test/zentao/file-read-7.png',
    'https://zentao.example.test/other/file-read-7.png',
  ]) {
    assert.equal(module.richImageSource(src, base), src);
  }
  assert.equal(module.richImageSource('javascript:example', base), null);
  assert.equal(module.richImageSource('', base), null);
});

const shared = await readFile(new URL('../../../shared/panel-ui.js', import.meta.url), 'utf8');

function sharedPanel(globals = {}) {
  return vm.runInNewContext(shared + '\ncreatePanelUI(React, {}, "")', { React: {}, __EDEN_PANEL_STYLES__: '', ...globals });
}

test('viewer zoom stays between 25% and 800%', () => {
  const { clampViewerZoom } = sharedPanel();
  assert.equal(clampViewerZoom(0.1), 0.25);
  assert.equal(clampViewerZoom(1.2), 1.2);
  assert.equal(clampViewerZoom(20), 8);
});

test('viewer zoom keeps the image point under the pointer even when clamped', () => {
  const { zoomViewerAt } = sharedPanel();
  const view = { scale: 2, x: 10, y: -40 };
  const center = { x: 100, y: 200 };
  const pointer = { x: 150, y: 100 };
  const zoomed = zoomViewerAt(view, 16, pointer, center);
  assert.deepEqual({ ...zoomed }, { scale: 8, x: -110, y: 140 });
  for (const axis of ['x', 'y']) {
    assert.equal((pointer[axis] - center[axis] - view[axis]) / view.scale,
      (pointer[axis] - center[axis] - zoomed[axis]) / zoomed.scale);
  }
});

test('double-click toggles fit with at least 200% zoom up to the cap', () => {
  const { nextDoubleClickScale } = sharedPanel();
  assert.equal(nextDoubleClickScale(1, 1, 1.5), 2);
  assert.equal(nextDoubleClickScale(1, 1, 3.5), 3.5);
  assert.equal(nextDoubleClickScale(1, 1, 20), 8);
  assert.equal(nextDoubleClickScale(3.5, 1, 3.5), 1);
});

function mountViewer() {
  const hooks = [];
  const effects = [];
  let cursor = 0;
  const captured = [];
  const capture = name => ({ setPointerCapture: id => captured.push([name, id]) });
  const img = capture('image');
  const stage = Object.assign(new EventTarget(), capture('stage'), {
    getBoundingClientRect: () => ({ left: 10, top: 20, width: 248, height: 428 }),
  });
  const closeButton = { focus: () => { dialog.ownerDocument.activeElement = closeButton; } };
  const toolbarClose = { focus: () => { dialog.ownerDocument.activeElement = toolbarClose; } };
  const dialog = {
    ownerDocument: { activeElement: null, body: {} },
    contains: element => element === closeButton || element === toolbarClose,
    querySelectorAll: () => [closeButton, toolbarClose],
    showModal() { this.open = true; this.ownerDocument.activeElement = closeButton; },
    close() { this.open = false; this.ownerDocument.activeElement = null; },
  };
  const window = new EventTarget();
  const { ImageViewer } = sharedPanel({ window, ResizeObserver: class {
    constructor(onResize) { this.onResize = onResize; }
    observe() { this.onResize([{ contentRect: { width: 200, height: 300 } }]); }
    disconnect() {}
  }, React: {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useRef: value => hooks[cursor++] ??= { current: value },
    useState(value) {
      const state = hooks[cursor++] ??= { value };
      return [state.value, update => { state.value = typeof update === 'function' ? update(state.value) : update; }];
    },
    useCallback(callback, deps) {
      const hook = hooks[cursor++] ??= {};
      if (!hook.deps || deps.some((dep, index) => !Object.is(dep, hook.deps[index]))) Object.assign(hook, { callback, deps });
      return hook.callback;
    },
    useLayoutEffect(effect, deps) {
      const hook = hooks[cursor++] ??= {};
      if (!hook.deps || deps.some((dep, index) => !Object.is(dep, hook.deps[index]))) {
        hook.deps = deps;
        effects.push(() => { hook.cleanup?.(); hook.cleanup = effect(); });
      }
    },
  } });
  let closed = 0;
  const onClose = () => { closed++; };
  const labels = { dialog: 'Preview', close: 'Close', zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Fit', actualSize: 'Actual size', rotate: 'Rotate' };
  function render() {
    cursor = 0;
    const layer = ImageViewer({ src: '/image', alt: 'Screenshot', labels, onClose });
    const [close, surface, bar] = layer.children;
    const [photo] = surface.children;
    layer.props.ref.current = dialog;
    surface.props.ref.current = stage;
    photo.props.ref.current = img;
    effects.splice(0).forEach(commit => commit());
    return { layer, close, surface, photo, bar };
  }
  function dispatch(target, type, props) {
    const event = Object.assign(new Event(type, { cancelable: true }), props);
    target.dispatchEvent(event);
    return event;
  }
  render().photo.props.onLoad({ currentTarget: { naturalWidth: 400, naturalHeight: 100 } });
  render();
  return { render, stage, img, captured, closed: () => closed, dialog, closeButton, toolbarClose,
    wheel: props => dispatch(stage, 'wheel', props), key: (key, props) => dispatch(window, 'keydown', { key, ...props }),
    unmount: () => hooks.forEach(hook => hook.cleanup?.()) };
}

test('viewer captures image and backdrop drags and only closes on a backdrop click', () => {
  const viewer = mountViewer();
  const { photo, layer } = viewer.render();
  assert.equal(layer.props.role, 'dialog');
  assert.equal(layer.props['aria-modal'], true);
  assert.equal(photo.props.draggable, false);
  const pointer = (type, clientX, target) => ({ type, clientX, clientY: 20, pointerId: 1, button: 0, target });
  layer.props.onPointerDown(pointer('pointerdown', 15, viewer.img));
  assert.equal(viewer.render().surface.props['data-dragging'], true);
  layer.props.onPointerMove(pointer('pointermove', 25));
  layer.props.onPointerUp(pointer('pointerup', 35));
  assert.equal(viewer.render().surface.props['data-dragging'], undefined);
  assert.equal(viewer.render().photo.props.style.transform, 'translate3d(20px, 0px, 0) scale(1) rotate(0deg)');
  const backdropClick = { target: viewer.stage, currentTarget: viewer.dialog };
  layer.props.onClick(backdropClick);
  assert.equal(viewer.closed(), 0);

  layer.props.onPointerDown(pointer('pointerdown', 20, viewer.stage));
  layer.props.onPointerMove(pointer('pointermove', 23));
  layer.props.onPointerUp(pointer('pointerup', 20));
  layer.props.onClick(backdropClick);
  assert.equal(viewer.closed(), 0, 'cumulative travel still counts after returning to the start');

  layer.props.onPointerDown(pointer('pointerdown', 20, viewer.stage));
  layer.props.onPointerUp(pointer('pointerup', 24));
  layer.props.onClick({ target: viewer.img, currentTarget: viewer.dialog });
  assert.equal(viewer.closed(), 0);
  layer.props.onClick(backdropClick);
  assert.equal(viewer.closed(), 1);
  assert.deepEqual(viewer.captured, [['image', 1], ['stage', 1], ['stage', 1]]);
  viewer.unmount();
});

test('viewer wheel and double-click stay anchored and reset to centered fit', () => {
  const viewer = mountViewer();
  assert.equal(viewer.wheel({ deltaY: -1, clientX: 184, clientY: 234 }).defaultPrevented, true);
  const offset = parseFloat(viewer.render().photo.props.style.transform.slice('translate3d('.length));
  assert.ok(Math.abs(offset + 10) < 1e-10);
  assert.match(viewer.render().photo.props.style.transform, /scale\(1\.2\)/);
  const click = { clientX: 184, clientY: 234 };
  viewer.render().photo.props.onDoubleClick(click);
  assert.equal(viewer.render().photo.props.style.transform, 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)');
  viewer.render().photo.props.onDoubleClick(click);
  assert.equal(viewer.render().photo.props.style.transform, 'translate3d(-50px, 0px, 0) scale(2) rotate(0deg)');
  viewer.unmount();
});

test('viewer shortcuts and toolbar share zoom, actual size, rotate, reset, and close', () => {
  const viewer = mountViewer();
  assert.equal(viewer.dialog.open, true);
  assert.equal(viewer.key('Tab', { shiftKey: true }).defaultPrevented, true);
  assert.equal(viewer.dialog.ownerDocument.activeElement, viewer.toolbarClose);
  assert.equal(viewer.key('Tab').defaultPrevented, true);
  assert.equal(viewer.dialog.ownerDocument.activeElement, viewer.closeButton);
  viewer.dialog.ownerDocument.activeElement = viewer.dialog.ownerDocument.body;
  const transform = () => viewer.render().photo.props.style.transform;
  const button = title => viewer.render().bar.children.find(control => control.props.title === title);
  assert.equal(viewer.key('+', { ctrlKey: true }).defaultPrevented, false);
  assert.equal(viewer.key('+').defaultPrevented, true);
  viewer.key('=');
  assert.match(transform(), /scale\(1\.44\)/);
  viewer.key('-');
  assert.equal(viewer.render().bar.children[1].children[0], '120%');
  viewer.key('r');
  assert.match(transform(), /rotate\(90deg\)/);
  viewer.key('1');
  const { width, height } = viewer.render().photo.props.style;
  const scale = Number(transform().match(/scale\(([^)]+)\)/)[1]);
  assert.equal(width * scale, 400);
  assert.equal(height * scale, 100);
  viewer.key('R');
  assert.match(transform(), /rotate\(180deg\)/);
  viewer.key('0');
  assert.equal(transform(), 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)');
  button('Zoom in').props.onClick();
  assert.match(transform(), /scale\(1\.2\)/);
  button('Actual size').props.onClick();
  assert.match(transform(), /scale\(2\)/);
  button('Fit').props.onClick();
  assert.match(transform(), /scale\(1\)/);
  button('Close').props.onClick();
  assert.equal(viewer.key('Escape').defaultPrevented, true);
  assert.equal(viewer.closed(), 2);
  viewer.unmount();
  assert.equal(viewer.dialog.open, false);
  assert.equal(viewer.key('Escape').defaultPrevented, false);
  assert.equal(viewer.wheel({ deltaY: -1 }).defaultPrevented, false);
});

function openChat(globals) {
  return vm.runInNewContext(shared + '\ncreatePanelUI({}, {}, "").openChatWithPrompt', {
    __EDEN_PANEL_STYLES__: '', requestAnimationFrame: resolve => resolve(), Event, ...globals,
  });
}

test('native Work drafts target the visible main session and focus after setting text', async () => {
  const calls = [];
  const editor = { getClientRects: () => [1], closest: () => null };
  const surface = { dataset: { conversationSession: 'main' }, getClientRects: () => [1], closest: () => null,
    querySelector: () => editor };
  const main = { hasAttribute: () => false, querySelectorAll: () => [surface] };
  const ctx = { layout: { selectPanel: value => calls.push(value) },
    sessions: { binding: id => ({ ctx: id }) },
    conversation: { input: { for: id => ({ setDraft: text => calls.push([id, text]), focus: () => calls.push('focus') }) } } };
  assert.equal(await openChat({ document: { querySelector: () => main } })(ctx, '交接'), 'prefilled');
  assert.deepEqual(calls, [null, ['main', '交接'], 'focus']);
});

test('Work handoffs copy the prompt while preserving visible and pending session drafts', async () => {
  const cases = [
    [{ tagName: 'TEXTAREA', value: 'Existing draft' }, ''],
    [{ tagName: 'DIV', textContent: 'Existing draft' }, ''],
    [{ tagName: 'DIV', textContent: '' }, 'Restored draft'],
  ];
  for (const [editor, draft] of cases) {
    const copied = [];
    Object.assign(editor, { getClientRects: () => [1], closest: () => null });
    const surface = { dataset: { conversationSession: 'main' }, getClientRects: () => [1], closest: () => null,
      querySelector: () => editor };
    const ctx = { sessions: { binding: id => ({ ctx: id }) }, conversation: { input: { for: () => ({
      state: { getSnapshot: () => ({ draft }) },
      setDraft: () => assert.fail('Existing draft was overwritten'),
    }) } } };
    const document = { querySelector: () => null, querySelectorAll: () => [surface] };
    const navigator = { clipboard: { writeText: text => copied.push(text) } };
    assert.equal(await openChat({ document, navigator })(ctx, 'New prompt'), 'copied-preserve-draft');
    assert.deepEqual(copied, ['New prompt']);
  }
});

test('a textarea receives native change events and an end caret, and headless use copies the prompt', async () => {
  const calls = [];
  class TextArea {
    tagName = 'TEXTAREA';
    set value(text) { calls.push(text); }
    getClientRects() { return [1]; }
    closest() { return null; }
    dispatchEvent(event) { calls.push(event.type); }
    focus() { calls.push('focus'); }
    setSelectionRange(start, end) { calls.push([start, end]); }
  }
  const editor = new TextArea();
  const document = { querySelectorAll: () => [], querySelector: selector => selector === '.eden-dsh-content' ? null : editor };
  assert.equal(await openChat({ document, HTMLTextAreaElement: TextArea })({}, '讨论'), 'prefilled');
  assert.deepEqual(calls, ['讨论', 'input', 'change', 'focus', [2, 2]]);
  assert.equal(await openChat({ navigator: { clipboard: { writeText: text => calls.push(text) } } })({}, '备用'), 'copied');
  assert.equal(calls.at(-1), '备用');
});

test('讨论入口在全新会话中预填可编辑提示词', async () => {
  const calls = [];
  const ctx = {
    uiWorkspace: { startSession: (...args) => calls.push(args) },
    layout: { selectPanel: () => assert.fail('不应切换到当前会话') },
  };
  const h = (type, props, ...children) => typeof type === 'function' ? type(props) : { type, props, children };
  const panel = vm.runInNewContext(shared + '\ncreatePanelUI({ createElement: h }, {}, "");', {
    h, __EDEN_PANEL_STYLES__: '', document: { querySelector: () => assert.fail('不应改写当前会话草稿') },
  });
  const button = panel.DiscussInChat({ ctx, prompt: '查看禅道 Bug #12', newSession: true });
  assert.equal(button.children[0], '去对话中讨论');
  await button.props.onClick();
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], undefined);
  assert.equal(calls[0][1].prompt, '查看禅道 Bug #12');
  assert.equal(calls[0][1].whenDraftExists, 'replace');
});

test('提需求 prefills an editable Work draft scoped to the selected product or asks which product to use', async () => {
  const calls = [];
  const editor = { getClientRects: () => [1], closest: () => null };
  const surface = { getClientRects: () => [1], closest: () => null, querySelector: () => editor,
    dataset: { conversationSession: 'main' } };
  const ctx = { layout: { selectPanel: id => calls.push(id) }, sessions: { binding: () => ({ ctx: {} }) },
    conversation: { input: { for: () => ({ setDraft: value => calls.push(value), focus: () => calls.push('focus') }) } } };
  const h = (type, props, ...children) => typeof type === 'function' ? type(props) : { type, props, children };
  const render = vm.runInNewContext(shared + '\nconst panel = createPanelUI({ createElement: h }, {}, "");\n' +
    slice('StoryRequest') + '\nStoryRequest', { h, __EDEN_PANEL_STYLES__: '', requestAnimationFrame: resolve => resolve(),
    document: { querySelector: () => null, querySelectorAll: () => [surface] } });
  for (const productId of ['2', 'all', 'removed-product']) {
    calls.length = 0;
    const button = render({ ctx, productId, products: [{ id: 2, name: '桌面端' }] });
    assert.equal(button.children[0], '提需求');
    assert.equal(button.props.type, 'button');
    assert.equal(button.props.className, 'ep-button');
    await button.props.onClick();
    assert.equal(calls[0], null);
    assert.match(calls[1], productId === '2' ? /桌面端 #2/ : /选择所属产品/);
    assert.match(calls[1], /zentao_draft_story.*确认.*zentao_create_story.*审批/s);
    assert.deepEqual(calls.slice(2), ['focus']);
  }
});
