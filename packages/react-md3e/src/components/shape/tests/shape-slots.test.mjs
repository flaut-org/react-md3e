import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Shape } from '@flaut-travel/react-md3e/shape';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const render = (props = {}) => renderToStaticMarkup(createElement(Shape, props));

test('SH-SLOT-01/02/04 default anatomy and root props preserve owned content and appearance selectors', () => {
  const defaults = render();

  assert.match(defaults, /^<div /);
  assert.match(defaults, /data-variant="cookie9Sided"/);
  assert.match(defaults, /data-morph="true"/);
  assert.match(defaults, /data-size="medium"/);
  assert.match(defaults, /data-color="primaryContainer"/);
  assert.match(defaults, /aria-hidden="true"/);
  assert.doesNotMatch(defaults, /role=|style=|ownerState=|slotProps=|slots=/);

  const html = render({
    variant: 'flower',
    morph: false,
    size: 'large',
    color: 'tertiaryContainer',
    children: [createElement('span', { key: 'first' }, 'First'), createElement('span', { key: 'second' }, 'Second')],
    slotProps: {
      root: {
        'id': 'illustration',
        'dir': 'rtl',
        'className': 'consumer-shape',
        'style': { width: 160, height: 160 },
        'data-custom': 'root',
        'data-md3-shape': 'wrong',
        'data-variant': 'wrong',
        'data-morph': true,
        'data-size': 'wrong',
        'data-color': 'wrong',
      },
    },
  });

  assert.match(html, /id="illustration"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-shape[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-shape');
  assert.match(html, /style="width:160px;height:160px"/);
  assert.match(html, /data-custom="root"/);
  assert.match(html, /data-md3-shape=""/);
  assert.match(html, /data-variant="flower"/);
  assert.match(html, /data-morph="false"/);
  assert.match(html, /data-size="large"/);
  assert.match(html, /data-color="tertiaryContainer"/);
  assert.match(html, /><span>First<\/span><span>Second<\/span><\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});

test('SH-SLOT-08 root names retain automatic illustration and decorative semantics', () => {
  for (const name of [{ 'aria-label': 'Lake illustration' }, { 'aria-labelledby': 'lake-title' }]) {
    const html = render({ slotProps: { root: { ...name, role: 'button' } } });

    assert.match(html, /role="img"/);
    assert.doesNotMatch(html, /aria-hidden=|role="button"/);
  }

  const whitespace = render({
    slotProps: { root: { 'aria-label': '  ', 'aria-labelledby': '\t', 'role': 'button' } },
  });

  assert.match(whitespace, /aria-hidden="true"/);
  assert.doesNotMatch(whitespace, /role=/);
  assert.match(render({ slotProps: { root: { 'aria-hidden': false } } }), /aria-hidden="false"/);

  const hiddenNamed = render({ slotProps: { root: { 'aria-label': 'Hidden illustration', 'aria-hidden': true } } });

  assert.match(hiddenNamed, /role="img"/);
  assert.match(hiddenNamed, /aria-hidden="true"/);
});

test('SH-SLOT-02/05 callbacks resolve once with current own state and replacements forward content', () => {
  const states = [];
  const CustomRoot = (props) => createElement('span', { ...props, 'data-custom-root': '' });
  const html = render({
    variant: 'heart',
    morph: false,
    size: 'small',
    color: 'secondaryContainer',
    children: 'Visual content',
    slots: { root: CustomRoot },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'aria-label': 'Favorite illustration', 'data-callback': state.variant };
      },
    },
  });

  assert.deepEqual(states, [{ variant: 'heart', morph: false, size: 'small', color: 'secondaryContainer' }]);
  assert.match(html, /^<span /);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /data-callback="heart"/);
  assert.match(html, /role="img"/);
  assert.match(html, />Visual content<\/span>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);

  const defaultStates = [];

  render({
    slotProps: {
      root: (state) => {
        defaultStates.push(state);

        return {};
      },
    },
  });
  assert.deepEqual(defaultStates, [
    { variant: 'cookie9Sided', morph: true, size: 'medium', color: 'primaryContainer' },
  ]);
  assert.match(render({ slots: { root: 'span' } }), /^<span /);
});

test('SH-SLOT-06 root events and refs retain React 19 cleanup without hooks', () => {
  for (const Root of ['div', (props) => createElement('div', props)]) {
    const calls = [];
    const ref = (node) => {
      calls.push(node);

      return () => calls.push('cleanup');
    };
    const root = Shape({ slots: { root: Root }, slotProps: { root: { ref, onClick: (event) => calls.push(event) } } });
    const node = { nodeType: 1 };
    const event = new Event('click');
    const cleanup = root.props.ref(node);

    root.props.onClick(event);
    cleanup();

    assert.equal(root.type, Root);
    assert.equal(root.props.ref, ref);
    assert.deepEqual(calls, [node, event, 'cleanup']);
  }
});

test('SH-SLOT-07 registered roots and primitive composition route native decorations through root slots', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({
    slots: { root: OwnRoot },
    slotProps: { root: { 'id': 'own-root', 'aria-label': 'Lake illustration' } },
    children: 'Lake',
  });
  const calls = [];
  const ownRef = (node) => {
    calls.push(['own', node]);

    return () => calls.push('own-cleanup');
  };
  const injectedRef = (node) => {
    calls.push(['injected', node]);

    return () => calls.push('injected-cleanup');
  };
  const composed = renderSlotElement(
    createElement(Shape, { variant: 'flower', slotProps: { root: () => ({ ref: ownRef }) } }, 'Picture'),
    { 'id': 'injected-shape', 'aria-label': 'Flower illustration', 'ref': injectedRef },
  );
  const root = Shape(composed.props);
  const composedHtml = renderToStaticMarkup(root);
  const node = { nodeType: 1 };
  const cleanup = root.props.ref(node);

  cleanup();

  assert.match(html, /data-own-root=""/);
  assert.match(html, /id="own-root"/);
  assert.match(html, /role="img"/);
  assert.match(html, />Lake<\/div>$/);
  assert.match(composedHtml, /id="injected-shape"/);
  assert.match(composedHtml, /data-variant="flower"/);
  assert.match(composedHtml, /role="img"/);
  assert.match(composedHtml, />Picture<\/div>$/);
  assert.deepEqual(calls, [['own', node], ['injected', node], 'own-cleanup', 'injected-cleanup']);
  assert.match(
    renderToStaticMarkup(createSlotElement(Shape, { 'data-parent': 'shape' }, 'Parent content')),
    /data-parent="shape"[^>]*>Parent content<\/div>$/,
  );
});
