import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CardContent } from '@flaut-travel/react-md3e/card';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(CardContent, props, 'Card body'));

function nativeRoot(props) {
  let element = CardContent(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
}

test('CC-S01/03 default CardContent remains one passive native content wrapper', () => {
  const html = render();

  assert.match(html, /^<div class="[^"]+" data-md3-card-content="">Card body<\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /role=|tabindex=|ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('CC-S02/04/05 root callbacks receive current children once and preserve native styling and protected selectors', () => {
  const states = [];
  const children = [createElement('h2', { key: 'heading' }, 'Journey'), createElement('p', { key: 'body' }, 'Details')];
  const html = renderToStaticMarkup(
    createElement(CardContent, {
      children,
      slots: { root: 'section' },
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'journey-body',
            'dir': 'rtl',
            'className': 'consumer-class',
            'style': { paddingInline: 20 },
            'aria-label': 'Journey details',
            'data-owner-has-content': state.children !== undefined,
            'data-md3-card-content': 'incorrect',
          };
        },
      },
    }),
  );

  assert.equal(states.length, 1);
  assert.equal(states[0].children, children);
  assert.match(html, /^<section /);
  assert.match(html, /id="journey-body"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-class[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-class');
  assert.match(html, /style="padding-inline:20px"/);
  assert.match(html, /aria-label="Journey details"/);
  assert.match(html, /data-owner-has-content="true"/);
  assert.match(html, /data-md3-card-content=""/);
  assert.match(html, /<h2>Journey<\/h2><p>Details<\/p><\/section>$/);
  assert.doesNotMatch(html, /incorrect|ownerState=|slotProps=|slots=/);

  const absent = [];

  CardContent({
    slotProps: {
      root: (state) => {
        absent.push(state);

        return {};
      },
    },
  });
  assert.deepEqual(absent, [{ children: undefined }]);
});

test('CC-S06 native handlers and React 19 callback-ref cleanup reach the forwarding root', () => {
  const calls = [];
  const cleanups = [];
  const ref = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const onClick = (event) => calls.push(event);
  const root = nativeRoot({
    children: 'Interactive child content',
    slots: { root: (props) => createElement('article', { ...props, 'data-forwarded': '' }) },
    slotProps: { root: { ref, onClick } },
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
  assert.equal(root.props.children, 'Interactive child content');
});

test('CC-S07 registered own-only roots and CardContent composition retain native props and both refs', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const custom = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'custom-content' } } });

  assert.match(custom, /^<article /);
  assert.match(custom, /id="custom-content"/);
  assert.match(custom, /data-md3-card-content=""/);
  assert.match(custom, /data-own-root=""/);
  assert.match(custom, />Card body<\/article>$/);

  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(CardContent, {
      children: 'Composed content',
      slotProps: {
        root: () => ({
          className: 'consumer-class',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-content',
      className: 'primitive-class',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const root = nativeRoot(composed.props);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onClick(new Event('click'));
  cleanup();
  assert.equal(root.props.id, 'composed-content');
  assert.match(root.props.className, /consumer-class/);
  assert.match(root.props.className, /primitive-class/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
  assert.equal(root.props.children, 'Composed content');

  const passive = renderToStaticMarkup(createSlotElement(CardContent, { id: 'passive-content' }, 'Passive content'));

  assert.match(passive, /id="passive-content"/);
  assert.match(passive, />Passive content<\/div>$/);
});
