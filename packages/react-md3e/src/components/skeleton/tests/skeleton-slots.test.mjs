import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Skeleton } from '@flaut-travel/react-md3e/skeleton';

const { createSlotElement, registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const render = (props = {}) => renderToStaticMarkup(createElement(Skeleton, props));

test('SK-SLOT-01/02/03/04/05 default anatomy, variants and animation selectors retain decorative semantics', () => {
  const defaults = render();

  assert.match(defaults, /^<span /);
  assert.match(defaults, /class="[^"]+"/);
  assert.match(defaults, /data-variant="text"/);
  assert.match(defaults, /data-animation="pulse"/);
  assert.match(defaults, /role="presentation"/);
  assert.match(defaults, /aria-hidden="true"/);
  assert.match(defaults, /inert=""/);
  assert.match(defaults, /data-md3-skeleton=""/);
  assert.equal((defaults.match(/<span\b/g) ?? []).length, 1);
  assert.doesNotMatch(defaults, /style=|ownerState=|slotProps=|slots=/);

  for (const variant of ['text', 'rectangular', 'rounded', 'circular']) {
    for (const animation of ['pulse', 'wave', false]) {
      const html = render({ variant, animation, width: 160, height: '3rem' });

      assert.match(html, new RegExp(`data-variant="${variant}"`));
      assert.match(html, new RegExp(`data-animation="${animation}"`));
      assert.match(html, /style="width:160px;height:3rem"/);
      assert.equal(html.match(/class="([^"]*)"/)?.[1], defaults.match(/class="([^"]*)"/)?.[1]);
    }
  }
});

test('SK-SLOT-01/02/05 native root decorations merge while Skeleton owns content and hidden/inert selectors', () => {
  const html = render({
    variant: 'rounded',
    animation: false,
    width: '100%',
    height: 80,
    children: createElement('button', { type: 'button' }, 'Sizing child'),
    slotProps: {
      root: {
        'id': 'placeholder',
        'dir': 'rtl',
        'className': 'consumer-placeholder',
        'style': { height: 100, maxWidth: 480 },
        'data-custom': 'root',
        'role': 'button',
        'aria-hidden': false,
        'inert': false,
        'data-md3-skeleton': 'wrong',
        'data-variant': 'wrong',
        'data-animation': 'wrong',
      },
    },
  });

  assert.match(html, /id="placeholder"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-placeholder[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-placeholder');
  assert.match(html, /style="width:100%;height:100px;max-width:480px"/);
  assert.match(html, /data-custom="root"/);
  assert.match(html, /role="presentation"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /inert=""/);
  assert.match(html, /data-md3-skeleton=""/);
  assert.match(html, /data-variant="rounded"/);
  assert.match(html, /data-animation="false"/);
  assert.match(html, /<button type="button">Sizing child<\/button><\/span>$/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);

  assert.match(render({ width: 0, height: 0, children: 0 }), /style="width:0;height:0"[^>]*>0<\/span>$/);
});

test('SK-SLOT-02/05 callbacks resolve once and replacement roots preserve current state and children', () => {
  const states = [];
  const CustomRoot = (props) => createElement('div', { ...props, 'data-custom-root': '' });
  const html = render({
    variant: 'circular',
    animation: 'wave',
    width: 48,
    height: 48,
    children: createElement('span', undefined, 'Avatar'),
    slots: { root: CustomRoot },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'data-callback': `${state.variant}:${state.hasChildren}` };
      },
    },
  });

  assert.deepEqual(states, [{ variant: 'circular', animation: 'wave', width: 48, height: 48, hasChildren: true }]);
  assert.match(html, /^<div /);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /data-callback="circular:true"/);
  assert.match(html, /<span>Avatar<\/span><\/div>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);

  const defaultStates = [];

  render({
    slots: { root: 'div' },
    slotProps: {
      root: (state) => {
        defaultStates.push(state);

        return {};
      },
    },
  });

  assert.deepEqual(defaultStates, [
    { variant: 'text', animation: 'pulse', width: undefined, height: undefined, hasChildren: false },
  ]);
});

test('SK-SLOT-06/07 events and React 19 ref cleanup forward without hooks to default and custom roots', () => {
  for (const rootType of ['span', (props) => createElement('div', props)]) {
    const calls = [];
    const ref = (node) => {
      calls.push(node);

      return () => calls.push('cleanup');
    };
    const onClick = (event) => calls.push(event);
    const root = Skeleton({ slots: { root: rootType }, slotProps: { root: { ref, onClick } } });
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

test('SK-SLOT-02/07 registered own-prop-only roots receive decorations and Skeleton exposes its native bridge', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({
    slots: { root: OwnRoot },
    children: createElement('span', undefined, 'Sizing content'),
    slotProps: { root: { id: 'registered-root', className: 'consumer-placeholder' } },
  });
  const composed = renderToStaticMarkup(
    createSlotElement(Skeleton, { 'id': 'outer-root', 'data-outer': 'placeholder' }, 'Outer content'),
  );

  assert.match(html, /^<div /);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /id="registered-root"/);
  assert.match(html, /class="[^"]*consumer-placeholder[^"]*"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /inert=""/);
  assert.match(html, /data-md3-skeleton=""/);
  assert.match(html, /<span>Sizing content<\/span><\/div>$/);
  assert.match(composed, /id="outer-root"/);
  assert.match(composed, /data-outer="placeholder"/);
  assert.match(composed, />Outer content<\/span>$/);
});
