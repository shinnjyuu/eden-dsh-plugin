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

const view = vm.runInNewContext(`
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
});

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
