import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Menu } from '@flaut-travel/react-md3e/menu';

test('Menu rejects a non-button trigger even when it has the button role', () => {
  const trigger = createElement('span', { role: 'button' }, 'Commands');

  assert.throws(() => renderToStaticMarkup(createElement(Menu, { trigger })), {
    name: 'TypeError',
    message: /Menu trigger must be a native button/,
  });
});

test('Menu accepts matching paper and list replacements but rejects conflicting ones', () => {
  const trigger = createElement('button', null, 'Commands');
  const render = (list) => renderToStaticMarkup(createElement(Menu, { trigger, slots: { paper: 'section', list } }));

  assert.match(render('section'), /<button\b[^>]*aria-haspopup="menu"/);
  assert.throws(() => render('div'), { name: 'TypeError', message: /paper and list share one element/ });
});
