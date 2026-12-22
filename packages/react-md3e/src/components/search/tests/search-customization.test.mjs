import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// This source-only bundle verifies native forwarding, not extracted CSS or browser geometry.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-search-customization-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'search-customization-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0search-customization-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0search-customization-style:')) {
          const content = readFileSync(id.slice('\0search-customization-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./search-customization.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'The source Search runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Button, Search, Surface, searchClasses, searchTokens } = await import(pathToFileURL(runtimePath));
const render = (props = {}) => renderToStaticMarkup(createElement(Search, { label: 'Destinations', ...props }));
const tag = (html, marker) => html.match(new RegExp(`<[^>]*${marker}[^>]*>`))?.[0] ?? '';
const classesOf = (element) => element.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

function assertClasses(html, key, consumer, nativeTag) {
  const element = tag(html, `data-search-test="${key}"`);
  const classes = classesOf(element);

  assert.match(element, new RegExp(`^<${nativeTag}\\b`));
  assert.ok(classes.includes(searchClasses[key]), `${key} must reach its actual native target`);
  assert.ok(classes.includes(consumer), `${key} must retain its consumer class`);
}

test('SEARCH-CSS-05/07/10: persistent native replacements retain semantic classes, aliases and one named value', () => {
  const parts = ['root', 'anchor', 'bar', 'input', 'leading', 'trailing', 'clearButton'];
  const slotProps = Object.fromEntries(
    parts.map((key) => [key, { 'className': `consumer-${key}`, 'data-search-test': key }]),
  );
  const html = render({
    name: 'destination',
    defaultValue: 'Rome',
    fullWidth: true,
    slots: { root: Surface, anchor: 'section', bar: 'article', clearButton: Button },
    slotProps,
    inputProps: { className: 'legacy-input', title: 'Destination input' },
    trailing: createElement('span', null, 'Travel'),
  });

  for (const [key, nativeTag] of [
    ['root', 'div'],
    ['anchor', 'section'],
    ['bar', 'article'],
    ['input', 'input'],
    ['leading', 'span'],
    ['trailing', 'span'],
    ['clearButton', 'button'],
  ]) {
    assertClasses(html, key, `consumer-${key}`, nativeTag);
  }

  assert.ok(classesOf(tag(html, 'data-search-test="root"')).includes(searchClasses.fullWidth));
  assert.ok(classesOf(tag(html, 'data-search-test="input"')).includes('legacy-input'));
  assert.match(tag(html, 'data-search-test="input"'), /role="searchbox"/);
  assert.match(tag(html, 'data-search-test="input"'), /title="Destination input"/);
  assert.match(tag(html, 'data-search-test="input"'), /aria-haspopup="dialog"/);
  assert.doesNotMatch(tag(html, 'data-search-test="input"'), /name=|aria-expanded=/);
  assert.equal((html.match(/name="destination"/g) ?? []).length, 1);
  assert.match(tag(html, 'name="destination"'), /type="hidden"/);
  assert.match(tag(html, 'name="destination"'), /value="Rome"/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('SEARCH-CSS-05/06: omitted adornment/clear branches and root state remain absent', () => {
  for (const props of [{ readOnly: true }, { disableClearable: true }, { defaultValue: '' }]) {
    const html = render({ defaultValue: 'Rome', leading: null, ...props });

    assert.doesNotMatch(html, new RegExp(searchClasses.clearButton));
    assert.doesNotMatch(html, new RegExp(searchClasses.leading));
    assert.doesNotMatch(html, new RegExp(searchClasses.fullWidth));
  }

  assert.doesNotMatch(render(), /--md-comp-search-/);

  const disabled = render({ defaultValue: 'Rome', disabled: true });

  assert.match(tag(disabled, 'data-md3-search-clear=""'), /disabled=""/);
  assert.ok(classesOf(tag(disabled, 'data-md3-search-clear=""')).includes(searchClasses.clearButton));
});

test('SEARCH-CSS-09: ancestor and native slot custom properties are forwarded without descendant defaults', () => {
  const html = render({
    slotProps: {
      root: { style: { [searchTokens.anchorMargin]: '16px', [searchTokens.containerWidth]: '32rem' } },
      bar: { style: { borderWidth: '2px' } },
    },
  });

  assert.equal((html.match(/--md-comp-search-anchor-margin:16px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-search-container-width:32rem/g) ?? []).length, 1);
  assert.match(tag(html, 'data-md3-search-bar=""'), /border-width:2px/);
  assert.doesNotMatch(tag(html, 'data-md3-search-input=""'), /--md-comp-search-/);
});

test('SEARCH-CSS-10: default-open search keeps the persistent field in SSR without rendering portaled results', () => {
  const html = render({ defaultOpen: true, defaultValue: 'Rome', children: 'Portal results' });

  assert.match(html, new RegExp(searchClasses.root));
  assert.match(html, new RegExp(searchClasses.bar));
  assert.match(html, new RegExp(searchClasses.input));
  assert.doesNotMatch(html, new RegExp(searchClasses.paper));
  assert.doesNotMatch(html, new RegExp(searchClasses.portal));
  assert.doesNotMatch(html, /Portal results/);
});
