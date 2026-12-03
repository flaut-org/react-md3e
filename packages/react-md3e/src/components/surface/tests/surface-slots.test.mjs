import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Surface } from '@flaut-travel/react-md3e/surface';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const render = (props = {}) => renderToStaticMarkup(createElement(Surface, props, 'Trip'));

test('SF-SLOT-01/04/08 native root props merge while Surface owns its appearance and content', () => {
  const html = render({
    shape: 'largeIncreased',
    color: 'primaryContainer',
    elevation: 2,
    variant: 'outlined',
    clip: true,
    slotProps: {
      root: {
        'id': 'trip',
        'dir': 'rtl',
        'role': 'region',
        'aria-label': 'Trip details',
        'className': 'consumer-root',
        'style': { paddingInline: 16, color: 'blue' },
        'data-custom': 'root',
        'data-md3-surface': 'wrong',
        'data-shape': 'wrong',
        'data-color': 'wrong',
        'data-elevation': 5,
        'data-surface-variant': 'wrong',
        'data-clip': false,
      },
    },
  });

  assert.match(html, /^<div /);
  assert.match(html, /id="trip"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /role="region"/);
  assert.match(html, /aria-label="Trip details"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-root');
  assert.match(html, /style="padding-inline:16px;color:blue"/);
  assert.match(html, /data-custom="root"/);
  assert.match(html, /data-md3-surface=""/);
  assert.match(html, /data-shape="largeIncreased"/);
  assert.match(html, /data-color="primaryContainer"/);
  assert.match(html, /data-elevation="2"/);
  assert.match(html, /data-surface-variant="outlined"/);
  assert.match(html, /data-clip="true"/);
  assert.match(html, />Trip<\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|wrong/);

  const defaults = render();

  assert.match(defaults, /data-shape="medium"/);
  assert.match(defaults, /data-color="surface"/);
  assert.match(defaults, /data-elevation="0"/);
  assert.match(defaults, /data-surface-variant="filled"/);
  assert.match(defaults, /data-clip="false"/);
  assert.doesNotMatch(defaults, /role=|tabindex=/);
});

test('SF-SLOT-02/05 root replacements and callbacks retain child order and resolved own state', () => {
  const states = [];
  const html = render({
    component: 'article',
    slots: { root: 'section' },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'data-component': state.component, 'aria-labelledby': 'trip-heading' };
      },
    },
  });

  assert.deepEqual(states, [
    { component: 'article', shape: 'medium', color: 'surface', elevation: 0, variant: 'filled', clip: false },
  ]);
  assert.match(html, /^<section /);
  assert.match(html, /data-component="article"/);
  assert.match(html, /aria-labelledby="trip-heading"/);
  assert.match(html, />Trip<\/section>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);

  const children = renderToStaticMarkup(
    createElement(
      Surface,
      { slots: { root: (props) => createElement('aside', { ...props, 'data-forwarded-root': '' }) } },
      createElement('h2', { id: 'trip-heading' }, 'Heading'),
      createElement('p', undefined, 'Content'),
    ),
  );

  assert.match(children, /^<aside /);
  assert.match(children, /data-forwarded-root=""/);
  assert.match(children, /<h2 id="trip-heading">Heading<\/h2><p>Content<\/p><\/aside>$/);

  const currentStates = [];

  render({
    component: 'span',
    shape: 'full',
    color: 'secondaryContainer',
    elevation: 5,
    variant: 'outlined',
    clip: true,
    slotProps: {
      root: (state) => {
        currentStates.push(state);

        return {};
      },
    },
  });

  assert.deepEqual(currentStates, [
    { component: 'span', shape: 'full', color: 'secondaryContainer', elevation: 5, variant: 'outlined', clip: true },
  ]);
});

test('SF-SLOT-06 native handlers and refs reach default/custom roots without a hook boundary', () => {
  const events = [];
  const ref = () => undefined;
  const onClick = (event) => events.push(event);
  const root = Surface({ slotProps: { root: { ref, onClick } } });
  const CustomRoot = (props) => createElement('div', props);
  const custom = Surface({ slots: { root: CustomRoot }, slotProps: { root: { ref, onClick } } });
  const rootEvent = new Event('click');
  const customEvent = new Event('click');

  root.props.onClick(rootEvent);
  custom.props.onClick(customEvent);

  assert.equal(root.props.ref, ref);
  assert.equal(custom.type, CustomRoot);
  assert.equal(custom.props.ref, ref);
  assert.deepEqual(events, [rootEvent, customEvent]);
});

test('SF-SLOT-07 registered Surface receives primitive paper decorations on its native root', () => {
  const calls = [];
  const cleanups = [];
  const ownRef = (node) => {
    calls.push(['own-ref', node]);

    return () => cleanups.push('own-ref');
  };
  const primitiveRef = (node) => {
    calls.push(['primitive-ref', node]);

    return () => cleanups.push('primitive-ref');
  };
  const ownClick = () => calls.push('own-click');
  const primitiveClick = () => calls.push('primitive-click');
  const composed = renderSlotElement(
    createElement(
      Surface,
      {
        component: 'section',
        shape: 'large',
        slotProps: {
          root: () => ({
            'id': 'own-id',
            'aria-describedby': 'own-description',
            'className': 'own-class',
            'style': { color: 'blue' },
            'ref': ownRef,
            'onClick': ownClick,
          }),
        },
      },
      'Paper content',
    ),
    {
      'id': 'dialog-paper',
      'role': 'dialog',
      'aria-labelledby': 'dialog-title',
      'aria-describedby': 'dialog-description',
      'data-md3-dialog': '',
      'className': 'primitive-class',
      'style': { padding: 12 },
      'ref': primitiveRef,
      'onClick': primitiveClick,
    },
  );
  const root = Surface(composed.props);
  const html = renderToStaticMarkup(root);

  assert.match(html, /^<section /);
  assert.match(html, /id="dialog-paper"/);
  assert.match(html, /role="dialog"/);
  assert.match(html, /aria-labelledby="dialog-title"/);
  assert.match(html, /aria-describedby="own-description dialog-description"/);
  assert.match(html, /class="[^"]*own-class[^"]*primitive-class[^"]*"/);
  assert.match(html, /style="padding:12px;color:blue"/);
  assert.match(html, /data-md3-dialog=""/);
  assert.match(html, /data-md3-surface=""/);
  assert.match(html, /data-shape="large"/);
  assert.match(html, />Paper content<\/section>$/);

  const node = { nodeType: 1 };
  const cleanup = root.props.ref(node);

  root.props.onClick(new Event('click'));
  cleanup();

  assert.deepEqual(calls, [['own-ref', node], ['primitive-ref', node], 'own-click', 'primitive-click']);
  assert.deepEqual(cleanups, ['own-ref', 'primitive-ref']);

  const passive = renderToStaticMarkup(
    createSlotElement(Surface, { 'id': 'popover-paper', 'data-md3-popover': '', 'aria-label': 'Passengers' }, 'Guests'),
  );

  assert.match(passive, /id="popover-paper"/);
  assert.match(passive, /data-md3-popover=""/);
  assert.match(passive, /aria-label="Passengers"/);
  assert.match(passive, />Guests<\/div>$/);
});

test('SF-SLOT-02/07 registered own-prop-only replacements receive root native decorations', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({
    slots: { root: OwnRoot },
    slotProps: { root: { 'id': 'own-root', 'aria-label': 'Trip', 'className': 'consumer-class' } },
  });

  assert.match(html, /^<article /);
  assert.match(html, /id="own-root"/);
  assert.match(html, /aria-label="Trip"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /data-md3-surface=""/);
  assert.match(html, /class="[^"]*consumer-class[^"]*"/);
  assert.match(html, />Trip<\/article>$/);
});
