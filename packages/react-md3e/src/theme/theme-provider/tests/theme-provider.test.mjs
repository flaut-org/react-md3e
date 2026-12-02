import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const render = (props) => renderToStaticMarkup(createElement(ThemeProvider, props, 'Scope content'));

test('ThemeProvider renders its default scope and accepts native props only through the root slot', () => {
  const html = render({ slotProps: { root: { 'id': 'theme', 'dir': 'rtl', 'aria-label': 'Brand', 'data-value': 3 } } });

  assert.match(html, /^<div /);
  assert.match(html, /id="theme"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Brand"/);
  assert.match(html, /data-value="3"/);
  assert.match(html, /data-md3-theme="" data-color-scheme="system"/);
  assert.match(html, />Scope content<\/div>$/);
  assert.doesNotMatch(render({ id: 'old-native-prop', className: 'old-class' }), /old-native-prop|old-class/);
});

test('native and custom root replacements preserve scope classes, token styles and owned attributes', () => {
  const theme = createTheme();
  const props = {
    theme,
    colorScheme: 'light',
    slotProps: {
      root: {
        'className': 'consumer-theme',
        'style': { '--md-breakpoint-md': '777px', 'padding': 12 },
        'data-md3-theme': 'incorrect',
        'data-color-scheme': 'dark',
      },
    },
  };
  const html = render({ ...props, slots: { root: 'section' } });

  assert.match(html, /^<section /);
  assert.match(html, /class="[^"]*consumer-theme[^"]*"/);
  assert.match(html, /--md-breakpoint-md:777px/);
  assert.match(html, /--md-breakpoint-sm:600px/);
  assert.match(html, /padding:12px/);
  assert.match(html, /data-md3-theme="" data-color-scheme="light"/);
  assert.match(html, />Scope content<\/section>$/);

  const custom = render({
    ...props,
    slots: { root: (rootProps) => createElement('div', { ...rootProps, 'data-custom-root': '' }) },
  });
  const defaultClass = render({}).match(/class="([^"]+)"/)[1];

  assert.ok(custom.includes(defaultClass));
  assert.match(custom, /data-custom-root=""/);
  assert.match(custom, /--md-breakpoint-md:777px/);
  assert.match(custom, /Scope content/);
});
