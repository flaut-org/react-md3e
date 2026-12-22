import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Autocomplete } from '@flaut-travel/react-md3e/autocomplete';

const { normalizeOptionText } = await import(
  new URL('../../../../dist/node/components/autocomplete/autocomplete.helpers.js', import.meta.url)
);

function renderSelection(option, props = {}) {
  const html = renderToStaticMarkup(
    createElement(Autocomplete, { options: [option], defaultValue: option, name: 'city', label: 'City', ...props }),
  );
  const inputs = html.match(/<input\b[^>]*>/g) ?? [];
  const valueOf = (attribute) => inputs.find((input) => input.includes(attribute))?.match(/\bvalue="([^"]*)"/)?.[1];

  return { display: valueOf('role="combobox"'), submitted: valueOf('name="city"') };
}

test('Autocomplete submits the display label when an option has no string or numeric value', () => {
  assert.deepEqual(renderSelection('Zürich'), { display: 'Zürich', submitted: 'Zürich' });
  assert.deepEqual(renderSelection({ label: 'Rome' }), { display: 'Rome', submitted: 'Rome' });
  assert.deepEqual(renderSelection({ name: 'Paris', value: false }, { getOptionLabel: (city) => city.name }), {
    display: 'Paris',
    submitted: 'Paris',
  });
});

test('Autocomplete displays the label but submits the option value, including zero', () => {
  assert.deepEqual(renderSelection({ label: 'Paris', value: 'PAR' }), { display: 'Paris', submitted: 'PAR' });
  assert.deepEqual(renderSelection({ label: 'Rome', value: 0 }), { display: 'Rome', submitted: '0' });
});

test('Autocomplete lets consumers override both the label and the submitted value', () => {
  const city = { label: 'Rome', value: 1, name: 'Roma', code: 'ROM' };

  assert.deepEqual(
    renderSelection(city, { getOptionLabel: (item) => item.name, getOptionValue: (item) => item.code }),
    {
      display: 'Roma',
      submitted: 'ROM',
    },
  );
});

test('Autocomplete requires getOptionLabel for objects without a string label', () => {
  for (const option of [{ name: 'Paris' }, { label: 42, value: 'PAR' }]) {
    assert.throws(() => renderSelection(option), { name: 'TypeError', message: /getOptionLabel/ });
  }
});

test('Autocomplete search ignores case, accents and outer whitespace but preserves word boundaries', () => {
  assert.equal(normalizeOptionText('  SÃO PAULO\t'), 'sao paulo');
  assert.equal(normalizeOptionText('Sa\u0303o Paulo'), 'sao paulo');
  assert.equal(normalizeOptionText('   '), '');
});
