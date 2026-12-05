import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Surface, surfaceClasses, surfaceTokens } from '@flaut-travel/react-md3e/surface';

const shapes = [
  'none',
  'extraSmall',
  'small',
  'medium',
  'large',
  'largeIncreased',
  'extraLarge',
  'extraLargeIncreased',
  'extraExtraLarge',
  'full',
];
const colors = [
  'surface',
  'surfaceDim',
  'surfaceBright',
  'surfaceContainerLowest',
  'surfaceContainerLow',
  'surfaceContainer',
  'surfaceContainerHigh',
  'surfaceContainerHighest',
  'inverseSurface',
  'primary',
  'primaryContainer',
  'secondary',
  'secondaryContainer',
  'tertiary',
  'tertiaryContainer',
  'error',
  'errorContainer',
];
const capitalize = (value) => value[0].toUpperCase() + value.slice(1);
const render = (props) => renderToStaticMarkup(createElement(Surface, props, 'Trip summary'));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

test('SF-CSS-1: the native root has semantic classes for every selected shape, color and elevation', () => {
  for (const shape of shapes) {
    const html = render({ shape });

    assert.ok(classesOf(html).includes(`md3e-Surface-shape${capitalize(shape)}`));
    assert.match(html, new RegExp(`data-shape="${shape}"`));
  }

  for (const color of colors) {
    const html = render({ color });

    assert.ok(classesOf(html).includes(`md3e-Surface-color${capitalize(color)}`));
    assert.match(html, new RegExp(`data-color="${color}"`));
  }

  for (const elevation of [0, 1, 2, 3, 4, 5]) {
    const html = render({ elevation });

    assert.ok(classesOf(html).includes(`md3e-Surface-elevation${elevation}`));
    assert.match(html, new RegExp(`data-elevation="${elevation}"`));
  }

  const defaults = classesOf(render());

  assert.ok(defaults.includes(surfaceClasses.root));
  assert.ok(defaults.includes(surfaceClasses.shapeMedium));
  assert.ok(defaults.includes(surfaceClasses.colorSurface));
  assert.ok(defaults.includes(surfaceClasses.elevation0));
  assert.ok(defaults.includes(surfaceClasses.filled));
  assert.ok(!defaults.includes(surfaceClasses.outlined));
  assert.ok(!defaults.includes(surfaceClasses.clip));
});

test('SF-CSS-1/4: replacement roots merge native classes and state without adding wrappers or semantics', () => {
  const html = render({
    slots: { root: (props) => createElement('article', { ...props, 'data-forwarded': '' }) },
    variant: 'outlined',
    shape: 'full',
    clip: true,
    slotProps: { root: { 'className': 'trip-surface', 'aria-label': 'Trip', 'hidden': true } },
  });
  const classes = classesOf(html);

  for (const expected of [
    surfaceClasses.root,
    surfaceClasses.outlined,
    surfaceClasses.shapeFull,
    surfaceClasses.clip,
  ]) {
    assert.ok(classes.includes(expected));
  }

  assert.ok(classes.includes('trip-surface'));
  assert.ok(classes.length > 5, 'The private extracted class must remain alongside semantic/consumer classes.');
  assert.equal((html.match(/<article\b/g) ?? []).length, 1);
  assert.match(html, /^<article /);
  assert.match(html, /data-forwarded=""/);
  assert.match(html, /hidden=""/);
  assert.match(html, /aria-label="Trip"/);
  assert.match(html, /data-md3-surface=""/);
  assert.match(html, />Trip summary<\/article>$/);
  assert.doesNotMatch(html, /role=|tabindex=|ownerState=|slotProps=|slots=/);
});

test('SF-CSS-3: public token overrides forward as native style and omitted tokens stay inherited', () => {
  const html = render({
    slotProps: {
      root: {
        style: {
          [surfaceTokens.containerColor]: '#f2ecff',
          [surfaceTokens.borderRadius]: '18px',
          [surfaceTokens.elevation2Shadow]: 'none',
          padding: 16,
        },
      },
    },
    elevation: 2,
  });

  assert.match(html, /--md-comp-surface-container-color:#f2ecff/);
  assert.match(html, /--md-comp-surface-border-radius:18px/);
  assert.match(html, /--md-comp-surface-elevation-2-shadow:none/);
  assert.match(html, /padding:16px/);
  assert.doesNotMatch(render(), /style=|--md-comp-surface-/);

  const nested = renderToStaticMarkup(
    createElement('section', { style: { [surfaceTokens.containerColor]: '#f2ecff' } }, createElement(Surface)),
  );

  assert.equal((nested.match(/--md-comp-surface-container-color:/g) ?? []).length, 1);
  assert.match(nested, /<div class="[^"]*md3e-Surface-root[^"]*" data-md3-surface/);
});
