import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// This source-only SSR harness tests native rendering, not extracted CSS or browser presentation.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-search-bar-customization-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'search-bar-customization-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0search-bar-customization-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0search-bar-customization-style:')) {
          const content = readFileSync(id.slice('\0search-bar-customization-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./search-bar-customization.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source SearchBar runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Button, SearchBar, Surface, searchBarClasses, searchBarTokens } = await import(pathToFileURL(runtimePath));
const render = (props = {}) => renderToStaticMarkup(createElement(SearchBar, { label: 'Destinations', ...props }));
const tag = (html, marker) => html.match(new RegExp(`<[^>]*${marker}[^>]*>`))?.[0] ?? '';
const classesOf = (element) => element.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('SearchBar requires a non-blank label even when a placeholder is supplied', () => {
  const placeholder = 'City or airport';

  for (const label of ['', ' \t\n ']) {
    assert.throws(() => render({ label, placeholder }), { name: 'TypeError', message: /non-empty label/ });
  }

  const input = tag(render({ label: 'Find a destination', placeholder }), 'role="searchbox"');

  assert.match(input, /aria-label="Find a destination"/);
  assert.match(input, /placeholder="City or airport"/);
});

test('SB-CSS-02/11: stable classes reach default and replacement native targets without changing semantics', () => {
  for (const slots of [undefined, { root: Surface, input: 'input', clearButton: Button }]) {
    const slotProps = Object.fromEntries(
      ['root', 'input', 'leading', 'trailing', 'clearButton'].map((key) => [
        key,
        { 'className': `consumer-${key}`, 'data-searchbar-test': key },
      ]),
    );
    const html = render({
      defaultValue: 'Rome',
      name: 'destination',
      form: 'travel-form',
      trailing: createElement('span', null, 'Travel'),
      inputProps: { className: 'legacy-input', autoComplete: 'address-level2' },
      slots,
      slotProps,
    });

    for (const [key, nativeTag] of [
      ['root', 'div'],
      ['input', 'input'],
      ['leading', 'span'],
      ['trailing', 'span'],
      ['clearButton', 'button'],
    ]) {
      const native = tag(html, `data-searchbar-test="${key}"`);

      assert.match(native, new RegExp(`^<${nativeTag}\\b`));
      assert.ok(classesOf(native).includes(searchBarClasses[key]), `${key} class must target its native element`);
      assert.ok(classesOf(native).includes(`consumer-${key}`), `${key} must retain its consumer class`);
    }

    const input = tag(html, 'data-searchbar-test="input"');
    const clear = tag(html, 'data-searchbar-test="clearButton"');

    assert.ok(classesOf(input).includes('legacy-input'));
    assert.match(input, /role="searchbox"/);
    assert.match(input, /type="text"/);
    assert.match(input, /aria-label="Destinations"/);
    assert.match(input, /form="travel-form"/);
    assert.match(input, /value="Rome"/);
    assert.match(clear, /type="button"/);
    assert.match(clear, /aria-label="Clear search"/);
    assert.equal((html.match(/name="destination"/g) ?? []).length, 1);
    assert.equal((html.match(/<input\b/g) ?? []).length, 1);
    assert.equal((html.match(/<button\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|--md-comp-search-bar-/);
    assert.match(html, /data-md3-search-bar=""/);
    assert.match(html, /data-md3-search-input=""/);
    assert.match(html, /data-md3-search-clear=""/);
  }
});

test('SB-CSS-02/07: prop states and omitted parts retain native clear eligibility', () => {
  const fullWidth = render({ disabled: true, fullWidth: true, defaultValue: 'Rome' });
  const root = tag(fullWidth, 'data-md3-search-bar=""');

  assert.ok(classesOf(root).includes(searchBarClasses.disabled));
  assert.ok(classesOf(root).includes(searchBarClasses.fullWidth));
  assert.match(root, /data-disabled="true"/);
  assert.match(root, /data-full-width="true"/);
  assert.match(tag(fullWidth, 'data-md3-search-input=""'), /disabled=""/);
  assert.match(tag(fullWidth, 'data-md3-search-clear=""'), /disabled=""/);

  for (const props of [{ defaultValue: '' }, { readOnly: true }, { disableClearable: true }]) {
    const html = render({ defaultValue: 'Rome', leading: null, ...props });

    assert.doesNotMatch(html, new RegExp(searchBarClasses.clearButton));
    assert.doesNotMatch(html, new RegExp(searchBarClasses.leading));
    assert.doesNotMatch(html, new RegExp(searchBarClasses.trailing));
    assert.ok(!classesOf(tag(html, 'data-md3-search-bar=""')).includes(searchBarClasses.disabled));
    assert.ok(!classesOf(tag(html, 'data-md3-search-bar=""')).includes(searchBarClasses.fullWidth));
  }
});

test('SB-CSS-04/11: ancestor and root token styles are forwarded without descendant public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [searchBarTokens.fontSize]: '19px', [searchBarTokens.containerHeight]: '64px' } },
      createElement(SearchBar, {
        label: 'Destinations',
        slotProps: { root: { style: { [searchBarTokens.containerColor]: '#e6efff' } } },
      }),
    ),
  );

  assert.equal((html.match(/--md-comp-search-bar-font-size:19px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-search-bar-container-height:64px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-search-bar-container-color:#e6efff/g) ?? []).length, 1);
  assert.doesNotMatch(tag(html, 'data-md3-search-input=""'), /style=/);
  assert.doesNotMatch(render(), /style=|--md-comp-search-bar-/);
});
