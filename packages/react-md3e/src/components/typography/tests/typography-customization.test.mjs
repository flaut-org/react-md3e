import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Typography, typographyClasses, typographyTokens } from '@flaut-travel/react-md3e/typography';

async function compiledCss(file, visited = new Set()) {
  if (visited.has(file.href)) {
    return '';
  }

  visited.add(file.href);

  const css = await readFile(file, 'utf8');
  const children = await Promise.all(
    [...css.matchAll(/@import\s+['"]([^'"]+)['"]/g)].map((match) => compiledCss(new URL(match[1], file), visited)),
  );

  return `${css}\n${children.join('\n')}`;
}

test('TY-CSS-SEM native and forwarding custom roots carry stable state classes and preserve content', () => {
  const options = {
    variant: 'titleLarge',
    emphasized: true,
    noWrap: true,
    color: 'onPrimaryContainer',
    align: 'end',
    slotProps: {
      root: {
        'className': 'consumer-heading',
        'dir': 'rtl',
        'aria-describedby': 'heading-description',
      },
    },
  };
  const CustomRoot = ({ children, ...props }) => createElement('h2', props, children);

  for (const slots of [undefined, { root: CustomRoot }]) {
    const html = renderToStaticMarkup(createElement(Typography, { ...options, slots }, 'Whole heading'));
    const classes = html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

    for (const key of ['root', 'titleLarge', 'emphasized', 'noWrap', 'colorOnPrimaryContainer', 'alignEnd']) {
      assert.ok(classes.includes(typographyClasses[key]), `The native root must carry ${key}.`);
    }

    assert.ok(classes.includes('consumer-heading'));
    assert.equal((html.match(/<(?:span|h2)\b/g) ?? []).length, 1);
    assert.match(html, /dir="rtl"/);
    assert.match(html, /aria-describedby="heading-description"/);
    assert.match(html, /data-variant="titleLarge"/);
    assert.match(html, /data-color="onPrimaryContainer"/);
    assert.match(html, />Whole heading<\/(?:span|h2)>$/);
    assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
  }
});

test('TY-CSS-SEM finite variant/color/alignment classes reflect props without changing native semantics', () => {
  const defaults = renderToStaticMarkup(createElement(Typography, {}, 'Normal text'));
  const defaultClasses = defaults.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];
  const inherited = renderToStaticMarkup(
    createElement(Typography, { component: 'em', variant: 'inherit', emphasized: true, align: 'start' }, 'Inherited'),
  );
  const inheritedClasses = inherited.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

  assert.ok(defaultClasses.includes(typographyClasses.bodyLarge));
  assert.ok(defaultClasses.includes(typographyClasses.colorInherit));
  assert.ok(defaultClasses.includes(typographyClasses.alignInherit));
  assert.ok(!defaultClasses.includes(typographyClasses.emphasized));
  assert.ok(!defaultClasses.includes(typographyClasses.noWrap));
  assert.ok(inheritedClasses.includes(typographyClasses.inherit));
  assert.ok(inheritedClasses.includes(typographyClasses.emphasized));
  assert.ok(inheritedClasses.includes(typographyClasses.alignStart));
  assert.match(inherited, /^<em /);
  assert.doesNotMatch(inherited, /role=|tabindex=|style=/);
});

test('TY-CSS-TOKEN native style forwarding carries token declarations without assigning public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      Typography,
      {
        variant: 'headlineLarge',
        emphasized: true,
        slotProps: { root: { style: { [typographyTokens.fontSize]: '20px', [typographyTokens.color]: '#123456' } } },
      },
      'Customized',
    ),
  );

  assert.match(html, /style="--md-comp-typography-font-size:20px;--md-comp-typography-color:#123456"/);
  assert.doesNotMatch(html, /--md-comp-typography-line-height:/);
  assert.match(html, /data-variant="headlineLarge"/);
});

test('TY-CSS-SEM every documented color and alignment state reaches the native root', () => {
  for (const family of ['color', 'align']) {
    for (const [key, className] of Object.entries(typographyClasses)) {
      if (key.startsWith(family)) {
        const suffix = key.slice(family.length);
        const value = suffix[0].toLowerCase() + suffix.slice(1);
        const html = renderToStaticMarkup(createElement(Typography, { [family]: value }, 'State text'));
        const classes = html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

        assert.ok(classes.includes(className), `${family}=${value} must emit ${className}.`);
        assert.match(html, new RegExp(`data-${family}="${value}"`));
      }
    }
  }
});

test('TY-CSS-TOKEN extracted CSS consumes every public token without shadowing ancestor overrides', async () => {
  const css = await compiledCss(new URL('../../../../dist/typography.css', import.meta.url));

  for (const variable of Object.values(typographyTokens)) {
    assert.ok(css.includes(`var(${variable},`), `Extracted typography must consume ${variable} with a fallback.`);
    assert.doesNotMatch(css, new RegExp(`${variable}\\s*:`), 'Public defaults must not shadow ancestor values.');
  }

  assert.match(css, /@layer md3e/);
  assert.doesNotMatch(css, /\[data-(?:variant|emphasized|color|align|no-wrap)/);
});
