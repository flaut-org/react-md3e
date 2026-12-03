import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { List } from '@flaut-travel/react-md3e/list';

const row = createElement('li', undefined, 'Trip');
const render = (props = {}) => renderToStaticMarkup(createElement(List, props, row));

test('LS-SLOT-01/02/04 static roots preserve direct children, classes and protected selectors', () => {
  const html = render({
    variant: 'standard',
    disablePadding: true,
    slotProps: {
      root: {
        'id': 'travel-list',
        'dir': 'rtl',
        'aria-label': 'Trips',
        'className': 'consumer-list',
        'style': { maxWidth: 320 },
        'data-md3-list': 'wrong',
        'data-variant': 'wrong',
        'data-selection-mode': 'wrong',
        'data-disable-padding': false,
      },
    },
  });

  assert.match(html, /^<ul /);
  assert.match(html, /id="travel-list"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Trips"/);
  assert.match(html, /class="[^"]*consumer-list[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-list');
  assert.match(html, /style="max-width:320px"/);
  assert.match(html, /data-md3-list=""/);
  assert.match(html, /data-variant="standard"/);
  assert.match(html, /data-selection-mode="none"/);
  assert.match(html, /data-disable-padding="true"/);
  assert.match(html, /><li>Trip<\/li><\/ul>$/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});

test('LS-SLOT-04/07 replacement callbacks receive resolved static config once and retain child order', () => {
  const states = [];
  const Root = (props) => createElement('ol', { ...props, 'data-custom-list': '' });
  const html = render({
    slots: { root: Root },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { title: 'Custom root' };
      },
    },
  });

  assert.deepEqual(states, [
    {
      variant: 'segmented',
      disablePadding: false,
      selectionMode: 'none',
      disabled: false,
      readOnly: false,
      controlPosition: 'end',
      selectionIndicator: undefined,
    },
  ]);
  assert.match(html, /^<ol /);
  assert.match(html, /title="Custom root"/);
  assert.match(html, /data-custom-list=""/);
  assert.match(html, /><li>Trip<\/li><\/ol>$/);
});

test('LS-SLOT-05/07 selectable SSR protects listbox semantics and resolves its root accessible name', () => {
  const states = [];
  const html = render({
    selectionMode: 'multiple',
    disabled: true,
    readOnly: true,
    controlPosition: 'start',
    slots: { root: 'ol' },
    slotProps: {
      root: (state) => {
        states.push(state);

        return {
          'aria-label': 'Trips',
          'role': 'menu',
          'aria-disabled': false,
          'aria-readonly': false,
          'aria-multiselectable': false,
          'aria-orientation': 'horizontal',
          'data-selection-mode': 'wrong',
        };
      },
    },
  });

  assert.deepEqual(states, [
    {
      variant: 'segmented',
      disablePadding: false,
      selectionMode: 'multiple',
      disabled: true,
      readOnly: true,
      controlPosition: 'start',
      selectionIndicator: 'checkbox',
    },
  ]);
  assert.match(html, /^<ol /);
  assert.match(html, /role="listbox"/);
  assert.match(html, /aria-label="Trips"/);
  assert.match(html, /aria-disabled="true"/);
  assert.match(html, /aria-readonly="true"/);
  assert.match(html, /aria-multiselectable="true"/);
  assert.match(html, /aria-orientation="vertical"/);
  assert.match(html, /data-selection-mode="multiple"/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});

test('LS-SLOT-07 selectable root names reject empty values after callback resolution', () => {
  for (const root of [{}, { 'aria-label': ' ' }, () => ({ 'aria-labelledby': '\t' })]) {
    assert.throws(
      () => render({ selectionMode: 'single', slotProps: { root } }),
      /requires a non-empty aria-label or aria-labelledby in slotProps.root/,
    );
  }
});
