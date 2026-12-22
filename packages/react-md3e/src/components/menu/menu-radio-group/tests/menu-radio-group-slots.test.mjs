import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-menu-radio-group-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
// Vite defaults NODE_ENV during build; keep the existing React and JSX runtime in the same mode.
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'menu-radio-group-server-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer?.startsWith(sourceDirectory) && source.endsWith('.styles')) {
          return resolve(
            packageDirectory,
            'dist/node',
            relative(sourceDirectory, resolve(dirname(importer), `${source}.js`)),
          );
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./menu-radio-group-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source MenuRadioGroup runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  MenuRadioGroup,
  MenuContext,
  createSlotElement,
  registerSlotComponent,
  menuRadioGroupClasses,
  menuRadioGroupTokens,
  menuGroupTokens,
} = await import(pathToFileURL(runtimePath));
const render = (props, children = 'Choice') => renderToStaticMarkup(createElement(MenuRadioGroup, props, children));

function OwnRoot({ children, slotProps }) {
  return createElement('section', { ...slotProps.root, 'data-custom-root': '' }, children);
}

registerSlotComponent(OwnRoot);

function ForwardRoot(props) {
  return createElement('section', { ...props, 'data-forwarded-root': '' });
}

test('MRG-L1/G1 optional label keeps the existing direct group anatomy and owner content', () => {
  const html = render({ label: 'Preferences' });
  const absent = render({});
  const zero = render({ label: 0 });

  assert.match(html, /^<div[^>]*role="group"[^>]*data-md3-menu-group=""/);
  assert.match(html, /<div[^>]*aria-hidden="true"[^>]*><span[^>]*>Preferences<\/span><\/div>Choice<\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 2);
  assert.equal((absent.match(/<div\b/g) ?? []).length, 1);
  assert.match(html, new RegExp(`^<div(?=[^>]*class="[^"]*${menuRadioGroupClasses.root}(?: |"))`));
  assert.match(html, new RegExp(`<div(?=[^>]*class="[^"]*${menuRadioGroupClasses.label}(?: |"))`));
  assert.doesNotMatch(absent, new RegExp(menuRadioGroupClasses.label));
  assert.match(zero, />0<\/span>/);
  assert.doesNotMatch(html + absent + zero, /ownerState=|slots=|slotProps=/);
});

test('MRG-S1/X1 both slot callbacks receive accepted initial selection and inherited disabled state', () => {
  const states = [];
  const root = (state) => {
    states.push(['root', state]);

    return { 'data-value': state.value, 'data-disabled': state.disabled };
  };
  const label = (state) => {
    states.push(['label', state]);

    return { 'data-value': state.value, 'data-disabled': state.disabled };
  };
  const html = renderToStaticMarkup(
    createElement(
      MenuContext.Provider,
      { value: { variant: 'standard', density: 0, disabled: true } },
      createElement(MenuRadioGroup, { label: 'Options', defaultValue: 'first', slotProps: { root, label } }, 'Choice'),
    ),
  );

  assert.equal(states.length, 2);
  assert.equal(states[0][1], states[1][1]);
  assert.equal(states[0][1].value, 'first');
  assert.equal(states[0][1].disabled, true);
  assert.equal('slots' in states[0][1], false);
  assert.equal('slotProps' in states[0][1], false);
  assert.match(html, /role="group"[^>]*aria-disabled="true"/);
  assert.equal((html.match(/data-value="first"/g) ?? []).length, 2);

  const controlled = render({ value: 'controlled', defaultValue: 'default', slotProps: { root } });

  assert.match(controlled, /data-value="controlled"/);
});

test('MRG-V1/I1/X1 registered native roots and labels keep decoration and protected semantics', () => {
  const html = render({
    label: 'Options',
    slots: { root: OwnRoot, label: OwnRoot },
    slotProps: {
      root: {
        'id': 'settings',
        'role': 'wrong',
        'className': 'consumer-root',
        'style': { padding: 7 },
        'data-md3-menu-group': 'wrong',
        'aria-label': 'Settings',
      },
      label: { 'id': 'settings-label', 'className': 'consumer-label', 'aria-hidden': false },
    },
  });

  assert.match(html, /^<section(?=[^>]*id="settings")(?=[^>]*role="group")/);
  assert.match(html, new RegExp(`^<section(?=[^>]*class="[^"]*${menuRadioGroupClasses.root}(?: |"))`));
  assert.match(html, /^<section(?=[^>]*class="[^"]*consumer-root(?: |"))/);
  assert.match(html, /style="padding:7px"/);
  assert.match(html, /data-md3-menu-group=""/);
  assert.match(html, /<section[^>]*id="settings-label"[^>]*aria-hidden="true"/);
  assert.match(
    html,
    new RegExp(`<section(?=[^>]*id="settings-label")(?=[^>]*class="[^"]*${menuRadioGroupClasses.label}(?: |"))`),
  );
  assert.match(html, /<section(?=[^>]*id="settings-label")(?=[^>]*class="[^"]*consumer-label(?: |"))/);
  assert.equal((html.match(/data-custom-root=""/g) ?? []).length, 2);
  assert.match(html, /aria-label="Settings"/);
  assert.doesNotMatch(html, /wrong|ownerState=|slots=|slotProps=/);

  const bridge = renderToStaticMarkup(
    createSlotElement(MenuRadioGroup, { 'aria-label': 'Composed', 'id': 'native-group' }, 'Child'),
  );

  assert.match(bridge, /id="native-group"/);
  assert.match(bridge, /aria-label="Composed"/);
  assert.match(bridge, />Child<\/div>$/);
});

test('MRG-CSS-01/03 native and forwarding replacements retain semantic slots and delegated token styles', () => {
  assert.deepEqual(menuRadioGroupTokens, {});

  for (const root of ['section', ForwardRoot]) {
    const html = render({
      label: 'Sort options',
      slots: { root, label: root },
      slotProps: {
        root: {
          'id': 'sort-group',
          'aria-label': 'Sort',
          'className': 'consumer-group',
          'style': { [menuGroupTokens.gap]: '7px', [menuGroupTokens.groupedOuterShape]: '29px' },
        },
        label: { id: 'sort-label', className: 'consumer-caption', style: { [menuGroupTokens.labelFontSize]: '15px' } },
      },
    });

    assert.match(
      html,
      new RegExp(`^<section(?=[^>]*id="sort-group")(?=[^>]*class="[^"]*${menuRadioGroupClasses.root}(?: |"))`),
    );
    assert.match(html, /^<section(?=[^>]*class="[^"]*consumer-group(?: |"))(?=[^>]*role="group")/);
    assert.match(html, /style="--md-comp-menu-group-gap:7px;--md-comp-menu-group-grouped-outer-shape:29px"/);
    assert.match(
      html,
      new RegExp(`<section(?=[^>]*id="sort-label")(?=[^>]*class="[^"]*${menuRadioGroupClasses.label}(?: |"))`),
    );
    assert.match(html, /<section(?=[^>]*id="sort-label")(?=[^>]*class="[^"]*consumer-caption(?: |"))/);
    assert.match(html, /style="--md-comp-menu-group-label-font-size:15px"/);
    assert.equal((html.match(/<section\b/g) ?? []).length, 2);
    assert.doesNotMatch(html, /md3e-MenuGroup-root|md3e-MenuGroup-label|--md-comp-menu-radio-group-/);
  }
});

test('MRG-I1 explicit root labelledby precedes aria-label while native props stay nested', () => {
  const html = render({
    label: 'Visible options',
    slotProps: { root: { 'aria-label': 'Fallback', 'aria-labelledby': 'external-label' } },
  });

  assert.match(html, /aria-labelledby="external-label"/);
  assert.match(html, /aria-label="Fallback"/);
  assert.doesNotMatch(render({ id: 'old', className: 'old-class' }), /id="old"|old-class/);
});
