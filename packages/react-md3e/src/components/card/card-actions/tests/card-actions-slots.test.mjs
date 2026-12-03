import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CardActions } from '@flaut-travel/react-md3e/card';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(CardActions, props, 'Action content'));

function nativeRoot(props) {
  let element = CardActions(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
}

test('CA-S01/02/03 default CardActions remains one passive wrapper with normalized spacing', () => {
  const html = render();

  assert.match(
    html,
    /^<div class="[^"]+" data-md3-card-actions="" data-disable-spacing="false">Action content<\/div>$/,
  );
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /role=|tabindex=|ownerState=|slotProps=|slots=/);
  assert.match(render({ disableSpacing: true }), /data-disable-spacing="true"/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('CA-S04/05 root callbacks see current children and resolved spacing once while protected attrs remain coherent', () => {
  const states = [];
  const children = [
    createElement('button', { key: 'save', type: 'button' }, 'Save'),
    createElement('a', { key: 'details', href: '/details' }, 'Details'),
  ];

  for (const disableSpacing of [undefined, true]) {
    const html = renderToStaticMarkup(
      createElement(CardActions, {
        children,
        ...(disableSpacing === undefined ? {} : { disableSpacing }),
        slots: { root: 'section' },
        slotProps: {
          root: (state) => {
            states.push(state);

            return {
              'id': 'trip-actions',
              'aria-label': 'Trip actions',
              'className': 'consumer-class',
              'style': { paddingInline: 24 },
              'dir': 'rtl',
              'data-md3-card-actions': 'incorrect',
              'data-disable-spacing': !state.disableSpacing,
            };
          },
        },
      }),
    );

    assert.match(html, /^<section /);
    assert.match(html, /id="trip-actions"/);
    assert.match(html, /aria-label="Trip actions"/);
    assert.match(html, /class="[^"]*consumer-class[^"]*"/);
    assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-class');
    assert.match(html, /style="padding-inline:24px"/);
    assert.match(html, /dir="rtl"/);
    assert.match(html, new RegExp(`data-disable-spacing="${disableSpacing ?? false}"`));
    assert.match(html, /<button type="button">Save<\/button><a href="\/details">Details<\/a><\/section>$/);
    assert.doesNotMatch(html, /incorrect|ownerState=|slotProps=|slots=/);
  }

  assert.equal(states.length, 2);
  assert.equal(states[0].children, children);
  assert.equal(states[1].children, children);
  assert.deepEqual(
    states.map((state) => state.disableSpacing),
    [false, true],
  );
});

test('CA-S06 forwarding roots receive native handlers and React 19 callback-ref cleanup', () => {
  const calls = [];
  const cleanups = [];
  const ref = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const root = nativeRoot({
    children: 'Consumer actions',
    slots: { root: (props) => createElement('article', { ...props, 'data-forwarded': '' }) },
    slotProps: { root: { ref, onClick: (event) => calls.push(event) } },
  });
  const node = { nodeType: 1 };
  const event = new Event('click');
  const cleanup = root.props.ref(node);

  root.props.onClick(event);
  cleanup();
  assert.equal(root.type, 'article');
  assert.equal(root.props.ref, ref);
  assert.deepEqual(calls, [node, event]);
  assert.deepEqual(cleanups, [node]);
  assert.equal(root.props.children, 'Consumer actions');
});

test('CA-S07 registered own-only root replacements and native composition preserve children, handlers and both refs', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const custom = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'custom-actions' } } });

  assert.match(custom, /^<article /);
  assert.match(custom, /id="custom-actions"/);
  assert.match(custom, /data-md3-card-actions=""/);
  assert.match(custom, /data-own-root=""/);
  assert.match(custom, />Action content<\/article>$/);

  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(CardActions, {
      disableSpacing: true,
      children: 'Composed actions',
      slotProps: {
        root: () => ({
          className: 'consumer-class',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-actions',
      className: 'primitive-class',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const root = nativeRoot(composed.props);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onClick(new Event('click'));
  cleanup();
  assert.equal(root.props.id, 'composed-actions');
  assert.match(root.props.className, /consumer-class/);
  assert.match(root.props.className, /primitive-class/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
  assert.equal(root.props.children, 'Composed actions');
  assert.equal(root.props['data-disable-spacing'], true);

  const passive = renderToStaticMarkup(createSlotElement(CardActions, { id: 'passive-actions' }, 'Passive actions'));

  assert.match(passive, /id="passive-actions"/);
  assert.match(passive, />Passive actions<\/div>$/);
});
