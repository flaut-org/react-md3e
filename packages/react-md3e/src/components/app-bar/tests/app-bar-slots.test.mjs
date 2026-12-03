import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppBar } from '@flaut-travel/react-md3e/app-bar';

const { registerSlotComponent, createSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props, children) => renderToStaticMarkup(createElement(AppBar, props, children));

test('ABS-01/ABS-06 default slots retain the frame/header, single title and optional scroll marker', () => {
  const html = render({ title: createElement('h1', { id: 'heading' }, 'Library'), subtitle: 'Saved' });

  assert.match(html, /^<div class="[^"]+" data-md3-app-bar-scroll-frame=""/);
  assert.match(html, /<header class="[^"]+" data-md3-app-bar=""/);
  assert.match(html, /data-variant="small" data-position="fixed" data-title-align="start"/);
  assert.equal((html.match(/id="heading"/g) ?? []).length, 1);
  assert.match(html, /data-md3-app-bar-title=""><h1 id="heading">Library<\/h1>/);
  assert.match(html, /data-md3-app-bar-subtitle="">Saved<\/div>/);
  assert.doesNotMatch(html, /data-md3-app-bar-scroll=""|role="heading"|ownerState=|slotProps=|slots=/);

  const scrolling = render({ title: 'Library', variant: 'largeFlexible', scrollBehavior: 'enterAlways' });

  assert.match(scrolling, /data-scroll-behavior="enterAlways"/);
  assert.match(scrolling, /<span hidden="" data-md3-app-bar-scroll=""><\/span><\/header><\/div>$/);
  assert.equal((scrolling.match(/data-md3-app-bar-title=""/g) ?? []).length, 1);
});

test('ABS-02/ABS-04/ABS-06 native decorations target slots and structural selectors remain owned', () => {
  const html = render({
    title: 'Library',
    subtitle: 'Saved',
    navigationIcon: createElement('button', { 'aria-label': 'Menu' }, 'Menu'),
    actions: createElement('button', { 'aria-label': 'Save' }, 'Save'),
    id: 'ignored-native-id',
    className: 'ignored-class',
    slotProps: {
      root: {
        'id': 'header',
        'dir': 'rtl',
        'className': 'consumer-root',
        'style': { color: 'red' },
        'data-variant': 'wrong',
      },
      navigationIcon: { id: 'navigation', className: 'consumer-navigation' },
      actions: { 'id': 'actions', 'aria-label': 'Document actions' },
      title: { 'id': 'title', 'data-md3-app-bar-title': 'wrong', 'className': 'consumer-title' },
      subtitle: { 'id': 'subtitle', 'aria-hidden': true },
    },
  });

  assert.match(html, /<header class="[^"]*consumer-root[^"]*" id="header" dir="rtl" style="color:red"/);
  assert.match(html, /data-variant="small"/);
  assert.ok(html.match(/<header class="([^"]+)"/)[1].split(/\s+/).length >= 2);
  assert.match(html, /id="navigation" data-md3-app-bar-navigation=""><button aria-label="Menu">/);
  assert.match(html, /id="actions" aria-label="Document actions" data-md3-app-bar-actions=""/);
  assert.match(html, /id="title" data-md3-app-bar-title="">Library<\/div>/);
  assert.match(html, /id="subtitle" aria-hidden="true" data-md3-app-bar-subtitle="">Saved<\/div>/);
  assert.doesNotMatch(html, /ignored-native|ignored-class|wrong|ownerState=|slotProps=|slots=/);
});

test('ABS-04 callbacks share resolved configuration and only mounted content slots resolve', () => {
  const seen = [];
  const names = ['root', 'navigationIcon', 'actions', 'title', 'subtitle'];
  const slotProps = Object.fromEntries(
    names.map((name) => [
      name,
      (state) => {
        seen.push([name, state]);

        return { 'data-part': name };
      },
    ]),
  );

  render({ title: 'Library', subtitle: 'Saved', slotProps });
  assert.deepEqual(new Set(seen.map(([name]) => name)), new Set(names));
  assert.equal(seen.length, 5);
  assert.ok(seen.every(([, state]) => state === seen[0][1]));
  assert.equal(seen[0][1].variant, 'small');
  assert.equal(seen[0][1].position, 'fixed');
  assert.equal(seen[0][1].titleAlign, 'start');
  assert.equal(seen[0][1].scrollBehavior, 'none');
  assert.equal(seen[0][1].scrolled, undefined);
  assert.equal(seen[0][1].hasSubtitle, true);

  seen.length = 0;

  const search = render(
    { title: 'Ignored title', subtitle: 'Ignored subtitle', variant: 'search', scrolled: false, slotProps },
    createElement('input', { 'aria-label': 'Search' }),
  );

  assert.deepEqual(new Set(seen.map(([name]) => name)), new Set(['root', 'navigationIcon', 'actions']));
  assert.equal(seen[0][1].scrolled, false);
  assert.equal(seen[0][1].hasSubtitle, false);
  assert.doesNotMatch(search, /Ignored|data-md3-app-bar-title=""|data-md3-app-bar-subtitle=""/);
  assert.equal((search.match(/aria-label="Search"/g) ?? []).length, 1);
});

test('ABS-01/ABS-07 native and registered replacements preserve slot content and parent composition', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('header', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const html = render({
    title: 'Library',
    subtitle: 'Saved',
    slots: { root: OwnRoot, title: 'h2', subtitle: 'p', navigationIcon: 'aside', actions: 'section' },
    slotProps: { root: { id: 'own-header' }, title: { id: 'own-title' } },
  });

  assert.match(html, /<header class="[^"]+" id="own-header"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /<h2 class="[^"]+" id="own-title" data-md3-app-bar-title="">Library<\/h2>/);
  assert.match(html, /<p class="[^"]+" data-md3-app-bar-subtitle="">Saved<\/p>/);
  assert.match(html, /<aside class="[^"]+" data-md3-app-bar-navigation=""><\/aside>/);
  assert.match(html, /<section class="[^"]+" data-md3-app-bar-actions=""><\/section>/);

  const composed = renderToStaticMarkup(
    createSlotElement(
      AppBar,
      { 'id': 'parent-header', 'aria-label': 'Application' },
      createElement('a', { href: '/' }, 'Home'),
    ),
  );

  assert.match(composed, /<header class="[^"]+" id="parent-header" aria-label="Application"/);
  assert.match(composed, /<a href="\/">Home<\/a>/);
  assert.doesNotMatch(composed, /slotProps=|ownerState=/);
});

test('ABS-05 root native events and React 19 callback-ref cleanups reach the actual header', () => {
  const calls = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => calls.push(`${name}-cleanup`);
  };
  const frame = AppBar({
    title: 'Library',
    slotProps: { root: { ref: ref('root'), onClick: () => calls.push('root-click') } },
  });
  const header = frame.props.children;
  const node = { id: 'header' };
  const cleanup = header.props.ref(node);

  header.props.onClick(new Event('click'));
  cleanup();

  assert.deepEqual(calls, [['root', node], 'root-click', 'root-cleanup']);
});
