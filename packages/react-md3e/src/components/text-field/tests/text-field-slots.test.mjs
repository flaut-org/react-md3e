import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TextField, Surface } from '@flaut-travel/react-md3e';

test('TF-SLOT-ROOT registered root and input-container replacements retain native decorations and field associations', () => {
  const html = renderToStaticMarkup(
    createElement(TextField, {
      label: 'Destination',
      helperText: 'Choose a destination',
      slots: { root: Surface, input: Surface },
      slotProps: {
        root: { 'id': 'destination-field', 'className': 'consumer-field', 'data-slot-target': 'root' },
        input: { 'className': 'consumer-container', 'data-slot-target': 'container' },
        htmlInput: { id: 'destination-control', defaultValue: 'Lisbon' },
      },
    }),
  );

  assert.equal((html.match(/data-md3-surface=""/g) ?? []).length, 2);
  assert.match(html, /id="destination-field"/);
  assert.match(html, /class="[^"]*consumer-field[^"]*"/);
  assert.match(html, /class="[^"]*consumer-container[^"]*"/);
  assert.match(html, /data-slot-target="root"/);
  assert.match(html, /data-slot-target="container"/);
  assert.match(html, /data-md3-text-field=""/);
  assert.match(html, /data-md3-field-container=""/);
  assert.match(html, /<input[^>]*id="destination-control"/);
  assert.match(html, /value="Lisbon"/);
  assert.match(html, /for="destination-control"/);
  assert.match(html, /aria-describedby="destination-control-helper"/);
  assert.match(html, /id="destination-control-helper"/);
  assert.match(html, /Choose a destination/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('TextField requires an accessible name even when it has a placeholder', () => {
  const render = (htmlInput) =>
    renderToStaticMarkup(createElement(TextField, { label: '', placeholder: 'Lisbon', slotProps: { htmlInput } }));

  for (const htmlInput of [undefined, { 'aria-label': ' ', 'aria-labelledby': '\t' }]) {
    assert.throws(() => render(htmlInput), /TextField requires a label, aria-label, or aria-labelledby/);
  }

  assert.match(render({ 'aria-label': 'City' }), /<input\b[^>]*aria-label="City"/);
  assert.match(render({ 'aria-labelledby': 'city-label' }), /<input\b[^>]*aria-labelledby="city-label"/);
});

test('error helpers preserve explicit notification semantics and description IDs in server HTML', () => {
  const render = (formHelperText) =>
    renderToStaticMarkup(
      createElement(TextField, {
        label: 'Destination',
        error: true,
        helperText: 'Select a city',
        slotProps: {
          htmlInput: { 'aria-describedby': 'hint' },
          formHelperText: { id: 'error', ...formHelperText },
        },
      }),
    );

  const initial = render();

  assert.match(initial, /aria-describedby="hint error"/);
  assert.match(initial, /<p[^>]*role="alert"[^>]*>Select a city<\/p>/);
  assert.doesNotMatch(initial, /aria-live=/);
  assert.match(render({ role: 'status' }), /role="status"/);

  for (const live of ['off', 'polite']) {
    const custom = render({ 'aria-live': live });

    assert.ok(custom.includes(`aria-live="${live}"`));
    assert.doesNotMatch(custom, /role="alert"/);
  }
});
