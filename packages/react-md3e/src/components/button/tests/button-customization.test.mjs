import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button, buttonClasses, buttonTokens } from '@flaut-travel/react-md3e/button';

const render = (props = {}) => renderToStaticMarkup(createElement(Button, props, 'Continue'));
const elements = (html) =>
  Array.from(html.matchAll(/<([a-z][a-z0-9-]*)\b([^>]*)>/g), ([, tag, attributes]) => ({
    tag,
    attributes,
    classes: attributes.match(/\bclass="([^"]*)"/)?.[1].split(' ') ?? [],
  }));
const part = (html, key) => elements(html).find((element) => element.classes.includes(buttonClasses[key]));

test('BC-001: Button public classes reach actual native replacement parts and merge local classes', () => {
  const html = render({
    startIcon: '+',
    endIcon: '→',
    loading: true,
    slots: { root: 'a', startIcon: 'i', endIcon: 'small', label: 'strong', loadingIndicator: 'b' },
    slotProps: {
      root: { className: 'custom-root' },
      startIcon: { className: 'custom-start' },
      endIcon: { className: 'custom-end' },
      label: { className: 'custom-label' },
      loadingIndicator: { className: 'custom-loading' },
    },
  });

  for (const [key, tag, custom] of [
    ['root', 'a', 'custom-root'],
    ['startIcon', 'i', 'custom-start'],
    ['endIcon', 'small', 'custom-end'],
    ['label', 'strong', 'custom-label'],
    ['loadingIndicator', 'b', 'custom-loading'],
    ['loadingSpinner', 'span', null],
  ]) {
    const element = part(html, key);

    assert.ok(element, `Missing native part ${key}.`);
    assert.equal(element.tag, tag);
    assert.ok(element.classes.length > 1, 'Stable classes do not replace compiled defaults.');

    if (custom) {
      assert.ok(element.classes.includes(custom), 'Consumer classes must merge with stable classes.');
    }
  }

  assert.match(part(html, 'root').attributes, /aria-disabled="true"/);
  assert.match(part(html, 'loadingIndicator').attributes, /aria-hidden="true"/);
  assert.doesNotMatch(html, /--md-comp-button-/);
});

test('BC-002: Button render-known classes represent variant, size, shape and controlled selection', () => {
  const sizes = {
    extraSmall: 'sizeExtraSmall',
    small: 'sizeSmall',
    medium: 'sizeMedium',
    large: 'sizeLarge',
    extraLarge: 'sizeExtraLarge',
  };

  for (const variant of ['filled', 'tonal', 'outlined', 'text', 'elevated']) {
    for (const [size, sizeKey] of Object.entries(sizes)) {
      for (const shape of ['round', 'square']) {
        const root = part(render({ variant, size, shape }), 'root');

        assert.ok(root.classes.includes(buttonClasses[variant]));
        assert.ok(root.classes.includes(buttonClasses[sizeKey]));
        assert.ok(root.classes.includes(buttonClasses[shape]));
        assert.ok(!root.classes.includes(buttonClasses.selected));
        assert.ok(!root.classes.includes(buttonClasses.unselected));
      }
    }
  }

  for (const selected of [true, false]) {
    const root = part(render({ selected, fullWidth: true }), 'root');

    assert.ok(root.classes.includes(selected ? buttonClasses.selected : buttonClasses.unselected));
    assert.ok(root.classes.includes(buttonClasses.fullWidth));
    assert.match(root.attributes, new RegExp(`aria-pressed="${selected}"`));
  }

  const unavailable = part(render({ href: '/continue', loading: true }), 'root');

  assert.ok(unavailable.classes.includes(buttonClasses.loading));
  assert.ok(unavailable.classes.includes(buttonClasses.disabled));
  assert.doesNotMatch(unavailable.attributes, /href=/);
  assert.match(unavailable.attributes, /aria-busy="true"/);
});

test('BC-001: custom loading content replaces only the built-in spinner, not the indicator class', () => {
  const html = render({ loading: true, loadingIndicator: createElement('em', null, 'Waiting') });

  assert.ok(part(html, 'loadingIndicator'));
  assert.equal(part(html, 'loadingSpinner'), undefined);
  assert.match(html, /<em>Waiting<\/em>/);
});

test('BC-004: existing Button variant token identifiers remain compatible', () => {
  assert.equal(buttonTokens.tonalContainerColor, '--md-comp-button-tonal-container-color');
  assert.equal(buttonTokens.tonalColor, '--md-comp-button-tonal-color');
  assert.equal(buttonTokens.textColor, '--md-comp-button-text-color');
  assert.equal(buttonTokens.filledUnselectedContainerColor, '--md-comp-button-filled-unselected-container-color');
  assert.equal(buttonTokens.filledUnselectedColor, '--md-comp-button-filled-unselected-color');
  assert.equal(buttonTokens.tonalSelectedContainerColor, '--md-comp-button-tonal-selected-container-color');
  assert.equal(buttonTokens.tonalSelectedColor, '--md-comp-button-tonal-selected-color');
});
