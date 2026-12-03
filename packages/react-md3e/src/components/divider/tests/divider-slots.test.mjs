import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Divider } from '@flaut-travel/react-md3e/divider';

const { createSlotElement, registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(Divider, props));

test('DIV-S02/07/10 default anatomy and variant selectors retain a single server-rendered rule', () => {
  const defaults = render();

  assert.match(defaults, /^<hr /);
  assert.match(defaults, /class="[^"]+"/);
  assert.match(defaults, /role="separator"/);
  assert.match(defaults, /aria-orientation="horizontal"/);
  assert.match(defaults, /data-md3-divider=""/);
  assert.match(defaults, /data-orientation="horizontal"/);
  assert.match(defaults, /data-variant="fullWidth"/);
  assert.match(defaults, /data-flex-item="false"/);
  assert.equal((defaults.match(/</g) ?? []).length, 1);
  assert.doesNotMatch(defaults, /aria-hidden|style=|ownerState=|slotProps=|slots=/);

  for (const orientation of ['horizontal', 'vertical']) {
    for (const variant of ['fullWidth', 'inset', 'middle']) {
      const html = render({ orientation, variant, flexItem: true });

      assert.match(html, /^<hr /);
      assert.match(html, new RegExp(`aria-orientation="${orientation}"`));
      assert.match(html, new RegExp(`data-orientation="${orientation}"`));
      assert.match(html, new RegExp(`data-variant="${variant}"`));
      assert.match(html, /data-flex-item="true"/);
      assert.equal(html.match(/class="([^"]*)"/)?.[1], defaults.match(/class="([^"]*)"/)?.[1]);
    }
  }
});

test('DIV-S03/05/07/08 root props reach the selected element while Divider owns semantics and selectors', () => {
  for (const decorative of [false, true]) {
    const states = [];
    const html = render({
      orientation: 'vertical',
      variant: 'inset',
      flexItem: true,
      decorative,
      slots: { root: 'div' },
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'separator',
            'dir': 'rtl',
            'className': 'custom-divider',
            'style': { blockSize: 100 },
            'aria-label': 'Trip sections',
            'role': 'button',
            'aria-hidden': !decorative,
            'aria-orientation': 'horizontal',
            'data-md3-divider': 'wrong',
            'data-orientation': 'wrong',
            'data-variant': 'wrong',
            'data-flex-item': 'wrong',
          };
        },
      },
    });

    assert.deepEqual(states, [{ orientation: 'vertical', variant: 'inset', flexItem: true, decorative }]);
    assert.match(html, /^<div /);
    assert.match(html, /id="separator"/);
    assert.match(html, /dir="rtl"/);
    assert.match(html, /class="[^"]*custom-divider[^"]*"/);
    assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'custom-divider');
    assert.match(html, /style="block-size:100px"/);
    assert.match(html, /aria-label="Trip sections"/);
    assert.match(html, /data-md3-divider=""/);
    assert.match(html, /data-orientation="vertical"/);
    assert.match(html, /data-variant="inset"/);
    assert.match(html, /data-flex-item="true"/);
    assert.match(html, decorative ? /role="presentation"/ : /role="separator"/);
    assert.match(html, decorative ? /aria-hidden="true"/ : /aria-orientation="vertical"/);
    assert.doesNotMatch(html, decorative ? /aria-orientation=/ : /aria-hidden=/);
    assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
  }
});

test('DIV-S04 root events and React 19 ref cleanup forward to native and custom roots', () => {
  for (const rootType of ['hr', (props) => createElement('div', props)]) {
    const calls = [];
    const ref = (node) => {
      calls.push(node);

      return () => calls.push('cleanup');
    };
    const onClick = (event) => calls.push(event);
    const root = Divider({ slots: { root: rootType }, slotProps: { root: { ref, onClick } } });
    const node = { nodeType: 1 };
    const event = new Event('click');
    const cleanup = root.props.ref(node);

    root.props.onClick(event);
    cleanup();

    assert.equal(root.type, rootType);
    assert.equal(root.props.ref, ref);
    assert.deepEqual(calls, [node, event, 'cleanup']);
  }
});

test('DIV-S03/05 registered own-prop roots and Divider itself bridge native slot decoration', () => {
  function OwnRoot({ slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-own-root': '' });
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'registered-root' } } });
  const states = [];

  render({
    slotProps: {
      root: (state) => {
        states.push(state);

        return {};
      },
    },
  });

  assert.deepEqual(states, [{ orientation: 'horizontal', variant: 'fullWidth', flexItem: false, decorative: false }]);
  assert.match(html, /^<div /);
  assert.match(html, /id="registered-root"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /role="separator"/);
  assert.match(html, /data-md3-divider=""/);

  const composed = renderToStaticMarkup(createSlotElement(Divider, { 'id': 'parent-root', 'data-outer': 'separator' }));

  assert.match(composed, /^<hr /);
  assert.match(composed, /id="parent-root"/);
  assert.match(composed, /data-outer="separator"/);
  assert.match(composed, /role="separator"/);
});
