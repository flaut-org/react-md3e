import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NavigationBar, navigationBarClasses } from '@flaut-travel/react-md3e/navigation-bar';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const namedRoot = { 'aria-label': 'Primary destinations' };
const render = (props = {}) =>
  renderToStaticMarkup(createElement(NavigationBar, { slotProps: { root: namedRoot }, ...props }, 'Destinations'));
const nativeRoot = (props) => {
  const layout = NavigationBar(props);
  const selection = layout.type(layout.props);

  return selection.props.children;
};

test('NB-S01/02/07 default bar retains the native landmark and one direct items wrapper', () => {
  const html = render();

  assert.match(html, /^<nav /);
  assert.match(html, /role="navigation"/);
  assert.match(html, /aria-label="Primary destinations"/);
  assert.match(html, /data-md3-navigation="bar"/);
  assert.match(html, /data-variant="flexible"/);
  assert.match(html, /data-icon-position="auto"/);
  assert.match(html, /data-position="static"/);

  for (const key of ['root', 'flexible', 'iconPositionAuto', 'positionStatic', 'items']) {
    assert.ok(html.includes(navigationBarClasses[key]), `Missing native class ${key}`);
  }

  assert.match(html, /<div class="[^"]+" data-md3-navigation-items="">Destinations<\/div><\/nav>$/);
  assert.equal((html.match(/<nav\b/g) ?? []).length, 1);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(
    html,
    /tabindex=|ownerState=|slotProps=|slots=|data-md3-navigation-header|data-md3-navigation-footer/,
  );
});

test('NB-S02/04/06 actual slots receive native attrs while required selectors and role remain owned', () => {
  const html = render({
    variant: 'baseline',
    iconPosition: 'start',
    position: 'sticky',
    slotProps: {
      root: {
        ...namedRoot,
        'id': 'main',
        'dir': 'rtl',
        'className': 'consumer-root',
        'style': { paddingInline: 16 },
        'aria-describedby': 'navigation-help',
        'data-variant': 'wrong',
        'data-icon-position': 'wrong',
        'data-position': 'wrong',
        'data-md3-navigation': 'wrong',
        'role': 'presentation',
      },
      items: {
        'id': 'items',
        'className': 'consumer-items',
        'style': { gap: 8 },
        'data-md3-navigation-items': 'wrong',
        'data-custom': 'items',
      },
    },
  });

  assert.match(html, /<nav[^>]*id="main"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-describedby="navigation-help"/);

  const rootClasses = html.match(/^<nav class="([^"]+)"/)?.[1].split(' ');
  const itemsClasses = html.match(/<div class="([^"]+)"/)?.[1].split(' ');

  assert.ok(rootClasses.includes('consumer-root'));

  for (const key of ['root', 'baseline', 'iconPositionTop', 'positionSticky']) {
    assert.ok(rootClasses.includes(navigationBarClasses[key]), `Missing native root class ${key}`);
  }

  assert.equal(rootClasses.length, new Set(rootClasses).size);
  assert.match(html, /style="padding-inline:16px"/);
  assert.match(html, /data-variant="baseline"/);
  assert.match(html, /data-icon-position="top"/);
  assert.match(html, /data-position="sticky"/);
  assert.match(html, /role="navigation"/);
  assert.ok(itemsClasses.includes('consumer-items'));
  assert.ok(itemsClasses.includes(navigationBarClasses.items));
  assert.equal(itemsClasses.length, new Set(itemsClasses).size);
  assert.match(html, /<div[^>]*id="items"[^>]*data-custom="items"/);
  assert.match(html, /style="gap:8px"/);
  assert.match(html, /data-md3-navigation-items=""/);
  assert.doesNotMatch(html, /wrong|presentation/);
  assert.doesNotMatch(render({ id: 'old-id', className: 'old-class', dir: 'rtl' }), /old-id|old-class|dir=/);
});

test('NB-S02/05/07 callbacks receive the same resolved configuration once per rendered slot', () => {
  const states = [];
  const onChange = () => false;
  const html = render({
    value: 'home',
    defaultValue: 'saved',
    onChange,
    variant: 'baseline',
    iconPosition: 'start',
    position: 'fixed',
    slots: {
      root: (props) => createElement('section', { ...props, 'data-forwarded-root': '' }),
      items: (props) => createElement('article', { ...props, 'data-forwarded-items': '' }),
    },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'aria-labelledby': 'destinations', 'data-configured-value': state.value };
      },
      items: (state) => {
        states.push(state);

        return { 'data-configured-icon-position': state.iconPosition };
      },
    },
  });

  assert.equal(states.length, 2);
  assert.equal(states[0], states[1]);
  assert.deepEqual(states[0], {
    children: 'Destinations',
    value: 'home',
    defaultValue: 'saved',
    onChange,
    variant: 'baseline',
    iconPosition: 'top',
    position: 'fixed',
  });
  assert.match(html, /^<section /);
  assert.match(html, new RegExp(`<section[^>]*class="[^"]*${navigationBarClasses.root}`));
  assert.match(html, new RegExp(`<article[^>]*class="[^"]*${navigationBarClasses.items}`));
  assert.match(html, /role="navigation"/);
  assert.match(html, /aria-labelledby="destinations"/);
  assert.match(html, /data-configured-value="home"/);
  assert.match(html, /<article[^>]*data-configured-icon-position="top"[^>]*>Destinations<\/article><\/section>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('NB-S06 rejects unnamed or empty landmark names after resolving native root props', () => {
  for (const root of [{}, { 'aria-label': '  ' }, { 'aria-labelledby': '\n' }]) {
    assert.throws(() => render({ slotProps: { root } }), /requires a non-empty aria-label or aria-labelledby/);
  }

  assert.match(
    render({ slotProps: { root: () => ({ 'aria-labelledby': 'destination-heading' }) } }),
    /aria-labelledby=/,
  );
});

test('NB-S06 native slot handlers and React 19 callback-ref cleanup reach their actual nodes', () => {
  const calls = [];
  const cleanups = [];
  const rootRef = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const itemsRef = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const root = nativeRoot({
    slotProps: {
      root: { ...namedRoot, ref: rootRef, onClick: () => calls.push('root-click') },
      items: { ref: itemsRef, onPointerDown: () => calls.push('items-pointer') },
    },
  });
  const items = root.props.children[1];
  const rootNode = { nodeType: 1, tagName: 'NAV' };
  const itemsNode = { nodeType: 1, tagName: 'DIV' };
  const rootCleanup = root.props.ref(rootNode);
  const itemsCleanup = items.props.ref(itemsNode);

  root.props.onClick(new Event('click'));
  items.props.onPointerDown(new Event('pointerdown'));
  rootCleanup();
  itemsCleanup();
  assert.equal(root.props.ref, rootRef);
  assert.equal(items.props.ref, itemsRef);
  assert.deepEqual(calls, [rootNode, itemsNode, 'root-click', 'items-pointer']);
  assert.deepEqual(cleanups, [rootNode, itemsNode]);
});

test('NB-S06/07 registered native composition preserves own callbacks and own-only root replacements', () => {
  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(
      NavigationBar,
      {
        variant: 'baseline',
        slotProps: {
          root: () => ({
            ...namedRoot,
            className: 'consumer',
            ref: () => () => cleanups.push('consumer'),
            onClick: () => calls.push('consumer'),
          }),
        },
      },
      'Content',
    ),
    {
      id: 'composed-root',
      className: 'primitive',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const root = nativeRoot(composed.props);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onClick(new Event('click'));
  cleanup();
  assert.equal(root.props.id, 'composed-root');
  assert.match(root.props.className, /consumer primitive/);
  assert.equal(root.props['data-variant'], 'baseline');
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);

  function OwnRoot({ children, slotProps }) {
    return createElement('aside', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({ slots: { root: OwnRoot } });

  assert.match(html, /^<aside /);
  assert.match(html, /data-own-root=""/);
  assert.match(html, new RegExp(`<aside[^>]*class="[^"]*${navigationBarClasses.root}`));
  assert.match(html, /aria-label="Primary destinations"/);
  assert.match(html, /role="navigation"/);
  assert.match(html, /data-md3-navigation="bar"/);
  assert.match(html, /data-md3-navigation-items=""/);
});
