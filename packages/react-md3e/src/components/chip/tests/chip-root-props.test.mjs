import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Chip } from '@flaut-travel/react-md3e/chip';

const render = (props) => renderToStaticMarkup(createElement(Chip, { label: 'Paris', ...props }));

test('Chip rejects unsupported kinds, variants and shapes', () => {
  assert.throws(() => render({ kind: 'choice' }), /Chip kind/);
  assert.throws(() => render({ kind: 'assist', variant: 'contained' }), /Chip variant/);
  assert.throws(() => render({ kind: 'input', variant: 'elevated' }), /input chips do not have an elevated variant/);
  assert.throws(() => render({ kind: 'filter', shape: 'round' }), /Chip shape/);
});

for (const kind of ['filter', 'input']) {
  test(`${kind} chips allow selection but reject native form actions and fields`, () => {
    for (const props of [{ type: 'submit' }, { type: 'reset' }, { name: 'city' }, { value: '' }, { form: 'trip' }]) {
      assert.throws(() => render({ kind, ...props }), /Native form actions/, JSON.stringify(props));
    }

    const html = render({ kind, type: 'button', shape: 'expressive', defaultSelected: true });

    assert.match(html, /<button\b[^>]*type="button"/);
    assert.match(html, /<button\b[^>]*aria-pressed="true"/);
  });
}

for (const kind of ['assist', 'suggestion']) {
  test(`${kind} chips allow form actions but reject selection and expressive shapes`, () => {
    for (const props of [
      { selected: false },
      { defaultSelected: false },
      { onSelectedChange: assert.fail },
      { shape: 'expressive' },
    ]) {
      assert.throws(() => render({ kind, ...props }), /Selection and Expressive/, Object.keys(props)[0]);
    }

    const html = render({ kind, type: 'reset', form: 'trip', variant: 'elevated' });

    assert.match(html, /<button\b[^>]*type="reset"/);
    assert.match(html, /<button\b[^>]*form="trip"/);
    assert.doesNotMatch(html, /aria-pressed/);
  });
}

test('Chip requires an explicit removal name for complex labels only when removal is available', () => {
  const label = createElement('strong', null, 'Paris');
  const input = { kind: 'input', label, onDelete: assert.fail };

  assert.throws(() => render(input), /require deleteLabel/);
  assert.throws(() => render({ kind: 'filter', label, removable: true, deleteLabel: '' }), /require deleteLabel/);
  assert.match(render({ ...input, deleteLabel: 'Clear Paris' }), /<button\b[^>]*aria-label="Clear Paris"/);
  assert.match(render({ kind: 'input', onDelete: assert.fail }), /<button\b[^>]*aria-label="Remove Paris"/);
  assert.doesNotMatch(render({ ...input, readOnly: true }), /<button/);
  assert.doesNotMatch(render({ ...input, removable: false }), /<button/);
});
