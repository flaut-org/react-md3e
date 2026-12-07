import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Breadcrumbs as RootBreadcrumbs } from '@flaut-travel/react-md3e';
import { Breadcrumbs, breadcrumbsClasses, breadcrumbsTokens } from '@flaut-travel/react-md3e/breadcrumbs';
import { Link } from '@flaut-travel/react-md3e/link';

test('BC-001 ordered hierarchy flattens fragments and conditionals without phantom destinations', () => {
  assert.equal(Breadcrumbs, RootBreadcrumbs);

  const html = renderToStaticMarkup(
    createElement(
      Breadcrumbs,
      undefined,
      createElement(
        Fragment,
        { key: 'ancestors' },
        createElement('a', { href: '/' }, 'Home'),
        null,
        false,
        createElement(Fragment, undefined, createElement('a', { href: '/places' }, 'Places')),
      ),
      ' ',
      [null, createElement('span', { 'key': 'current', 'aria-current': 'page' }, 'Kyiv')],
    ),
  );

  assert.match(html, /^<nav /);
  assert.match(html, /aria-label="Breadcrumb"/);
  assert.match(html, /role="navigation"/);
  assert.match(html, /<ol [^>]*role="list"/);
  assert.equal((html.match(/<li /g) ?? []).length, 3);
  assert.equal((html.match(/aria-hidden="true"/g) ?? []).length, 2);
  assert.equal((html.match(/inert=""/g) ?? []).length, 2);
  assert.equal((html.match(/md3e-Breadcrumbs-lastItem/g) ?? []).length, 1);
  assert.ok(html.indexOf('>Home</a>') < html.indexOf('>Places</a>'));
  assert.ok(html.indexOf('>Places</a>') < html.indexOf('>Kyiv</span>'));
  assert.doesNotMatch(html, /tabindex=|style=|slotProps=|ownerState=/);
});

test('BC-001 empty and single destinations have no redundant landmarks or separators', () => {
  assert.equal(renderToStaticMarkup(createElement(Breadcrumbs, undefined, null, false, '   ')), '');

  const single = renderToStaticMarkup(createElement(Breadcrumbs, undefined, 'Current page'));
  const numeric = renderToStaticMarkup(createElement(Breadcrumbs, undefined, 0));

  assert.equal((single.match(/<li /g) ?? []).length, 1);
  assert.doesNotMatch(single, /aria-hidden|defaultSeparator/);
  assert.match(single, />Current page</);
  assert.match(numeric, />0</);
});

test('BC-013 undefined optional labels retain the default accessible navigation name', () => {
  for (const root of [{ 'aria-label': undefined }, () => ({ 'aria-label': undefined, 'aria-labelledby': undefined })]) {
    const html = renderToStaticMarkup(createElement(Breadcrumbs, { slotProps: { root } }, 'Current page'));

    assert.match(html, /aria-label="Breadcrumb"/);
  }

  const labelled = renderToStaticMarkup(
    createElement(
      Breadcrumbs,
      { slotProps: { root: { 'aria-label': undefined, 'aria-labelledby': 'trail-title' } } },
      'Current page',
    ),
  );

  assert.match(labelled, /aria-labelledby="trail-title"/);
  assert.doesNotMatch(labelled, /aria-label=/);
});

test('BC-002 composition preserves consumer link semantics without inferring ARIA current state', () => {
  const html = renderToStaticMarkup(
    createElement(
      Breadcrumbs,
      undefined,
      createElement(
        Link,
        { slotProps: { root: { 'href': '/places', 'target': '_blank', 'rel': 'noreferrer', 'aria-label': 'Places' } } },
        'Places',
      ),
      createElement('a', { 'href': '/kyiv', 'aria-current': 'page' }, 'Kyiv'),
    ),
  );

  assert.match(html, /href="\/places"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /aria-label="Places"/);
  assert.match(html, /href="\/kyiv" aria-current="page"/);
  assert.equal((html.match(/aria-current=/g) ?? []).length, 1);
  assert.doesNotMatch(html, /aria-disabled|role="button"|tabindex=/);
});

test('BC-011 native slots merge classes, resolve indexed state and protect decorative semantics', () => {
  const states = [];
  const separatorStates = [];
  const Root = (props) => createElement('nav', { ...props, 'data-custom-root': '' });
  const Item = (props) => createElement('li', { ...props, 'data-custom-item': '' });
  const html = renderToStaticMarkup(
    createElement(
      Breadcrumbs,
      {
        wrap: false,
        separator: '/',
        slots: { root: Root, item: Item },
        slotProps: {
          root: (state) => ({
            'aria-labelledby': 'trail-title',
            'className': `consumer-${state.wrap}`,
            'role': 'alert',
          }),
          list: { className: 'consumer-list', role: 'menu' },
          item: (state) => {
            states.push(state);

            return { 'className': `consumer-item-${state.index}`, 'data-last': state.last };
          },
          separator: (state) => {
            separatorStates.push(state);

            return { 'className': 'consumer-separator', 'aria-hidden': false, 'inert': false };
          },
        },
      },
      createElement('a', { href: '/' }, 'Home'),
      createElement('span', undefined, 'Page'),
    ),
  );

  assert.deepEqual(states, [
    { wrap: false, index: 0, last: false },
    { wrap: false, index: 1, last: true },
  ]);
  assert.deepEqual(separatorStates, [{ wrap: false, index: 1, last: true }]);

  const classes = [...html.matchAll(/class="([^"]+)"/g)].map((match) => new Set(match[1].split(/\s+/)));

  for (const [index, expected] of [
    [0, ['md3e-Breadcrumbs-root', 'md3e-Breadcrumbs-noWrap', 'consumer-false']],
    [1, ['md3e-Breadcrumbs-list', 'consumer-list']],
    [3, ['md3e-Breadcrumbs-item', 'md3e-Breadcrumbs-lastItem', 'consumer-item-1']],
    [4, ['md3e-Breadcrumbs-separator', 'consumer-separator']],
  ]) {
    for (const name of expected) {
      assert.ok(classes[index].has(name), `Slot ${index} must retain ${name}.`);
    }
  }

  assert.match(html, /aria-labelledby="trail-title"/);
  assert.match(html, /role="navigation"/);
  assert.match(html, /role="list"/);
  assert.match(html, /aria-hidden="true" inert=""/);
  assert.match(html, />\/<\/span>/);
  assert.doesNotMatch(html, /aria-label=|role="alert"|role="menu"|defaultSeparator|aria-hidden="false"/);
});

test('BC-011 custom separator omission and stable customization identities are public', () => {
  const html = renderToStaticMarkup(createElement(Breadcrumbs, { separator: null }, 'Ancestor', 'Current'));

  assert.equal((html.match(/<li /g) ?? []).length, 2);
  assert.doesNotMatch(html, /aria-hidden|separator/);
  assert.equal(breadcrumbsClasses.lastItem, 'md3e-Breadcrumbs-lastItem');
  assert.equal(breadcrumbsTokens.gap, '--md-comp-breadcrumbs-gap');
  assert.equal(new Set(Object.values(breadcrumbsTokens)).size, Object.keys(breadcrumbsTokens).length);
});
