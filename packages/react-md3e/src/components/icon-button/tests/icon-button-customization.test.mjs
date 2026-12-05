import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { IconButton, iconButtonClasses, iconButtonTokens } from '@flaut-travel/react-md3e/icon-button';

const render = (props = {}) =>
  renderToStaticMarkup(
    createElement(IconButton, { children: '★', slotProps: { root: { 'aria-label': 'Save' } }, ...props }),
  );
const rootClasses = (html) => html.match(/^<button[^>]*class="([^"]+)"/)?.[1].split(' ') ?? [];

test('IB-CSS-01 stable native parts and consumer class survive default and replacement roots', () => {
  function CustomRoot(props) {
    return createElement('button', { ...props, 'data-custom-root': '' });
  }

  for (const slots of [undefined, { root: CustomRoot }]) {
    const html = render({ slots, slotProps: { root: { 'aria-label': 'Save', 'className': 'save-action' } } });

    assert.ok(rootClasses(html).includes(iconButtonClasses.root));
    assert.ok(rootClasses(html).includes('save-action'));
    assert.match(html, /aria-label="Save"/);
    assert.match(html, new RegExp(`class="[^"]*${iconButtonClasses.container}[^"]*"[^>]*aria-hidden="true"`));
    assert.match(html, new RegExp(`class="[^"]*${iconButtonClasses.icon}[^"]*"`));
    assert.equal((html.match(/<span\b/g) ?? []).length, 3, 'The migration must not add visual wrappers.');
    assert.match(html, /data-md3-icon-button=""/);
    assert.match(html, /data-md3-icon-button-container=""/);
    assert.doesNotMatch(html, /style=/, 'No public or private default tokens are written inline.');
  }
});

test('IB-CSS-01 render-known states distinguish ordinary actions from unselected toggles', () => {
  const sizes = {
    extraSmall: iconButtonClasses.sizeExtraSmall,
    small: iconButtonClasses.sizeSmall,
    medium: iconButtonClasses.sizeMedium,
    large: iconButtonClasses.sizeLarge,
    extraLarge: iconButtonClasses.sizeExtraLarge,
  };
  const widths = {
    narrow: iconButtonClasses.widthNarrow,
    default: iconButtonClasses.widthDefault,
    wide: iconButtonClasses.widthWide,
  };

  for (const variant of ['filled', 'tonal', 'outlined', 'standard']) {
    for (const [size, sizeClass] of Object.entries(sizes)) {
      for (const [width, widthClass] of Object.entries(widths)) {
        for (const shape of ['round', 'square']) {
          const selected = size === 'small';
          const disabled = width === 'wide';
          const html = render({ variant, size, width, shape, selected, disabled });
          const classes = rootClasses(html);

          for (const expected of [
            iconButtonClasses.root,
            iconButtonClasses[variant],
            sizeClass,
            widthClass,
            iconButtonClasses[shape],
          ]) {
            assert.ok(classes.includes(expected), `Missing semantic class ${expected}.`);
          }

          assert.equal(classes.includes(iconButtonClasses.selected), selected);
          assert.equal(classes.includes(iconButtonClasses.unselected), !selected);
          assert.equal(classes.includes(iconButtonClasses.disabled), disabled);
          assert.match(html, new RegExp(`aria-pressed="${selected}"`));
          assert.equal(html.includes('disabled=""'), disabled);
          assert.match(html, new RegExp(`data-variant="${variant}"`));
        }
      }
    }
  }

  const ordinary = render();

  assert.ok(!rootClasses(ordinary).includes(iconButtonClasses.selected));
  assert.ok(!rootClasses(ordinary).includes(iconButtonClasses.unselected));
  assert.doesNotMatch(ordinary, /aria-pressed=/);
});

test('IB-CSS-02 root public-token styles merge without default inline declarations', () => {
  const html = render({
    selected: true,
    disabled: true,
    slotProps: {
      root: {
        'aria-label': 'Save',
        'style': { [iconButtonTokens.iconSize]: '29px', [iconButtonTokens.height]: '62px', color: 'blue' },
      },
    },
  });

  assert.match(html, /style="--md-comp-icon-button-icon-size:29px;--md-comp-icon-button-height:62px;color:blue"/);
  assert.equal((html.match(/style=/g) ?? []).length, 1);
  assert.match(html, /aria-disabled="true"/);
  assert.match(html, /aria-pressed="true"/);
});
