import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { List, ListItem } from '@flaut-travel/react-md3e/list';

const item = (value) => createElement(ListItem, { primary: 'Lisbon', value });

test('ListItem with a value requires a selectable List', () => {
  const row = item('lisbon');

  for (const tree of [row, createElement(List, undefined, row)]) {
    assert.throws(() => renderToStaticMarkup(tree), {
      name: 'TypeError',
      message: /ListItem with value must be inside a single- or multiple-selection List/,
    });
  }
});

test('selectable ListItem rejects empty and whitespace-only values', () => {
  const props = { selectionMode: 'single', slotProps: { root: { 'aria-label': 'Trips' } } };

  for (const value of ['', ' \t ']) {
    assert.throws(() => renderToStaticMarkup(createElement(List, props, item(value))), {
      name: 'TypeError',
      message: /ListItem requires a non-empty, stable value/,
    });
  }
});

test('multiple selection distinguishes options with the same label by value', () => {
  const props = { selectionMode: 'multiple', value: ['fall'], slotProps: { root: { 'aria-label': 'Trips' } } };
  const html = renderToStaticMarkup(createElement(List, props, item('spring'), item('fall')));

  assert.deepEqual(html.match(/aria-selected="[^"]+"/g), ['aria-selected="false"', 'aria-selected="true"']);
});
