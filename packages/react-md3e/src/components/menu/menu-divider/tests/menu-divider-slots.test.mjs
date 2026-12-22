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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-menu-divider-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
// Vite defaults NODE_ENV during build; keep the existing React and JSX runtime in the same mode.
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'menu-divider-server-classnames',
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
    ssr: fileURLToPath(new URL('./menu-divider-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source MenuDivider runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { MenuDivider, createSlotElement, registerSlotComponent, menuDividerClasses, menuDividerTokens } = await import(
  pathToFileURL(runtimePath)
);
const render = (props = {}) => renderToStaticMarkup(createElement(MenuDivider, props));

function OwnRoot({ slotProps }) {
  return createElement('section', { ...slotProps.root, 'data-custom-root': '' });
}

registerSlotComponent(OwnRoot);

test('MD-G1/L1/I1 default divider is one empty nonfocusable horizontal semantic boundary', () => {
  const html = render();

  assert.match(html, /^<div(?=[^>]*role="separator")(?=[^>]*aria-orientation="horizontal")/);
  assert.match(html, /data-orientation="horizontal"/);
  assert.match(html, /data-md3-menu-divider=""/);
  assert.match(html, new RegExp(`class="[^"]*${menuDividerClasses.root}(?: |")`));
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.match(html, /><\/div>$/);
  assert.doesNotMatch(html, /tabindex=|ownerState=|slots=|slotProps=/);
});

test('MD-S1/V1 native root callbacks resolve once without leaking configuration to HTML', () => {
  const states = [];
  const html = render({
    slotProps: {
      root: (state) => {
        states.push(state);

        return {
          'id': 'section-break',
          'dir': 'rtl',
          'className': 'consumer-divider',
          'style': { marginInline: 12 },
          'data-axis': state.orientation,
        };
      },
    },
  });

  assert.equal(states.length, 1);
  assert.deepEqual(states[0], { orientation: 'horizontal' });
  assert.match(html, /id="section-break"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-divider[^"]*"/);
  assert.match(html, /style="margin-inline:12px"/);
  assert.match(html, /data-axis="horizontal"/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
  assert.doesNotMatch(render({ id: 'legacy-native', className: 'legacy-class' }), /legacy-native|legacy-class/);
});

test('MD-I1/X1 registered root replacement retains native decorations and protected separator semantics', () => {
  const defaultClass = render().match(/class="([^"]+)"/)[1];
  const html = render({
    slots: { root: OwnRoot },
    slotProps: {
      root: {
        'id': 'native-divider',
        'className': 'custom-class',
        'data-value': 2,
        'role': 'wrong',
        'aria-orientation': 'vertical',
        'data-orientation': 'wrong',
        'data-md3-menu-divider': 'wrong',
        'tabIndex': 0,
      },
    },
  });

  assert.match(html, /^<section(?=[^>]*id="native-divider")(?=[^>]*role="separator")/);
  assert.match(html, /aria-orientation="horizontal"/);
  assert.match(html, /data-orientation="horizontal"/);
  assert.match(html, /data-md3-menu-divider=""/);
  assert.match(html, /data-value="2"/);
  assert.match(html, /data-custom-root=""/);
  assert.ok(html.includes(defaultClass));
  assert.match(html, /class="[^"]*custom-class[^"]*"/);
  assert.equal((html.match(/<section\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /wrong|vertical|tabindex=|ownerState=|slots=|slotProps=/);

  const bridge = renderToStaticMarkup(createSlotElement(MenuDivider, { id: 'composed-divider' }));

  assert.match(bridge, /id="composed-divider"/);
  assert.match(bridge, /role="separator"/);
});

test('MDIV-CSS-01/03 native and forwarding replacements retain classes and token decorations on the separator', () => {
  function ForwardRoot(props) {
    return createElement('section', { ...props, 'data-forwarded-root': '' });
  }

  for (const root of ['section', ForwardRoot, OwnRoot]) {
    const html = render({
      slots: { root },
      slotProps: {
        root: {
          className: 'consumer-separator',
          style: { [menuDividerTokens.thickness]: '2px', [menuDividerTokens.marginInline]: '17px' },
        },
      },
    });

    assert.match(html, new RegExp(`^<section(?=[^>]*class="[^"]*${menuDividerClasses.root}(?: |"))`));
    assert.match(html, /^<section(?=[^>]*class="[^"]*consumer-separator(?: |"))(?=[^>]*role="separator")/);
    assert.match(html, /style="--md-comp-menu-divider-thickness:2px;--md-comp-menu-divider-margin-inline:17px"/);
    assert.match(html, /aria-orientation="horizontal"/);
    assert.equal((html.match(/<section\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /tabindex=|ownerState=|slots=|slotProps=/);
  }
});

test('MD-I1/X1 native handlers and React 19 cleanup refs survive the separator primitive boundary', () => {
  const events = [];
  const refs = [];
  const cleanups = [];
  const ref = (node) => {
    refs.push(node);

    return () => cleanups.push(node);
  };
  const onClick = (event) => events.push(event);
  const element = MenuDivider({ slotProps: { root: { ref, onClick } } });
  const native = element.props.render({ ref: element.props.ref, onClick: element.props.onClick });
  const node = { nodeType: 1 };
  const event = new Event('click');
  const cleanup = native.props.ref(node);

  native.props.onClick(event);
  cleanup();
  assert.deepEqual(events, [event]);
  assert.deepEqual(refs, [node]);
  assert.deepEqual(cleanups, [node]);
});
