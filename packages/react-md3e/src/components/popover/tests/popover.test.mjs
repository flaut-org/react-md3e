import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Popover } from '@flaut-travel/react-md3e/popover';

const render = (paper, trigger = createElement('button', null, 'Details')) =>
  renderToStaticMarkup(createElement(Popover, { trigger, slotProps: { paper } }));

test('Popover rejects missing and whitespace-only dialog names', () => {
  for (const paper of [undefined, { 'aria-label': ' ' }, { 'aria-labelledby': '\t' }]) {
    assert.throws(() => render(paper), /aria-label or aria-labelledby in slotProps\.paper/);
  }
});

test('Popover accepts a label reference when the direct label is blank', () => {
  const html = render(() => ({ 'aria-label': ' ', 'aria-labelledby': 'details-heading' }));

  assert.match(html, /<button\b[^>]*aria-haspopup="dialog"/);
});

test('Popover rejects a non-button trigger even when it has the button role', () => {
  const trigger = createElement('span', { role: 'button' }, 'Details');

  assert.throws(() => render({ 'aria-label': 'Details' }, trigger), /Popover trigger must be a native button/);
});
