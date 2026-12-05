import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Autocomplete, autocompleteClasses, autocompleteTokens } from '@flaut-travel/react-md3e/autocomplete';

const render = (props = {}) =>
  renderToStaticMarkup(createElement(Autocomplete, { options: ['Paris', 'Rome'], label: 'Destination', ...props }));
const elements = (html) =>
  Array.from(html.matchAll(/<([a-z][a-z0-9-]*)\b([^>]*)>/g), ([, tag, attributes]) => ({
    tag,
    attributes,
    classes: attributes.match(/\bclass="([^"]*)"/)?.[1].split(' ') ?? [],
  }));
const part = (html, key) => elements(html).find((element) => element.classes.includes(autocompleteClasses[key]));

test('AC-CUSTOM-001 stable classes decorate real root/input/indicator replacements and preserve associations', () => {
  const html = render({
    defaultValue: 'Paris',
    fullWidth: true,
    slots: { root: 'section', clearIndicator: 'button', popupIndicator: 'button' },
    slotProps: {
      root: { id: 'city-field', className: 'consumer-root' },
      clearIndicator: { className: 'consumer-clear' },
      popupIndicator: { className: 'consumer-toggle' },
    },
  });

  assert.equal(part(html, 'root').tag, 'section');
  assert.ok(part(html, 'root').classes.includes('consumer-root'));
  assert.ok(part(html, 'root').classes.includes(autocompleteClasses.fullWidth));
  assert.match(part(html, 'root').attributes, /id="city-field"/);
  assert.equal(part(html, 'input').tag, 'input');
  assert.match(part(html, 'input').attributes, /role="combobox"/);
  assert.match(part(html, 'input').attributes, /value="Paris"/);
  assert.match(part(html, 'input').attributes, /aria-labelledby="[^"]+"/);

  for (const [key, local] of [
    ['clearIndicator', 'consumer-clear'],
    ['popupIndicator', 'consumer-toggle'],
  ]) {
    assert.equal(part(html, key).tag, 'button');
    assert.ok(part(html, key).classes.includes(local));
  }

  assert.equal(elements(html).filter((element) => element.classes.includes(autocompleteClasses.actionIcon)).length, 2);
  assert.equal((html.match(/data-md3-autocomplete=""/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|--md-comp-autocomplete-/);
});

test('AC-CUSTOM-001 selected chips retain stable native classes in multiple and read-only compositions', () => {
  for (const readOnly of [false, true]) {
    const html = render({
      multiple: true,
      readOnly,
      defaultValue: ['Paris', 'Rome'],
      slotProps: { chip: { className: 'consumer-chip' } },
    });
    const chips = elements(html).filter((element) => element.classes.includes(autocompleteClasses.chip));

    assert.equal(chips.length, 2);
    assert.ok(chips.every((chip) => chip.classes.includes('consumer-chip')));
    assert.ok(part(html, 'root').classes.includes(autocompleteClasses.multiple));
    assert.equal(part(html, 'root').classes.includes(autocompleteClasses.readOnly), readOnly);
    assert.match(html, /Paris/);
    assert.match(html, /Rome/);
  }
});

test('AC-CUSTOM-004 render-known root classes follow effective open/disabled/readOnly/loading state', () => {
  for (const state of [{}, { disabled: true }, { readOnly: true }]) {
    const html = render({ defaultOpen: true, loading: true, ...state });
    const root = part(html, 'root');

    assert.ok(root.classes.includes(autocompleteClasses.loading));
    assert.equal(root.classes.includes(autocompleteClasses.disabled), Boolean(state.disabled));
    assert.equal(root.classes.includes(autocompleteClasses.readOnly), Boolean(state.readOnly));
    assert.equal(root.classes.includes(autocompleteClasses.open), !state.disabled && !state.readOnly);
    assert.equal(part(html, 'paper'), undefined, 'Existing portals are client-mounted, not extra SSR wrappers.');
  }
});

test('AC-CUSTOM-002 caller token styles are forwarded without inline library override defaults', () => {
  const html = render({ slotProps: { root: { style: { [autocompleteTokens.width]: '330px' } } } });

  assert.match(part(html, 'root').attributes, /style="--md-comp-autocomplete-width:330px"/);
  assert.doesNotMatch(render(), /--md-comp-autocomplete-/);
});
