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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-menu-group-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
// Vite defaults NODE_ENV during build; keep the existing React and JSX runtime in the same mode.
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'menu-group-server-classnames',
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
    ssr: fileURLToPath(new URL('./menu-group-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source MenuGroup runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { MenuGroup, menuGroupClasses, menuGroupTokens, createSlotElement, registerSlotComponent } = await import(
  pathToFileURL(runtimePath)
);
const render = (props, children = 'Command') => renderToStaticMarkup(createElement(MenuGroup, props, children));

function OwnRoot({ children, slotProps }) {
  return createElement('section', { ...slotProps.root, 'data-custom-root': '' }, children);
}

registerSlotComponent(OwnRoot);

test('MG-G1/L1 optional captions precede content without additional host wrappers', () => {
  const html = render({ label: 'Actions' });
  const absent = render({});
  const zero = render({ label: 0 });

  assert.match(html, /^<div(?=[^>]*role="group")(?=[^>]*data-md3-menu-group="")/);
  assert.match(html, new RegExp(`^<div[^>]*class="[^"]*\\b${menuGroupClasses.root}\\b[^"]*"`));
  assert.match(html, new RegExp(`<div[^>]*class="[^"]*\\b${menuGroupClasses.label}\\b[^"]*"`));
  assert.match(html, /<div[^>]*aria-hidden="true"[^>]*><span[^>]*>Actions<\/span><\/div>Command<\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 2);
  assert.equal((absent.match(/<div\b/g) ?? []).length, 1);
  assert.match(zero, />0<\/span>/);
  assert.doesNotMatch(html + absent + zero, /ownerState=|slots=|slotProps=/);
});

test('MG-S1 both slot callbacks resolve once with the current shared own-prop state', () => {
  const states = [];
  const children = createElement('span', {}, 'Child');
  const html = render(
    {
      label: 'Actions',
      slotProps: {
        root: (state) => {
          states.push(['root', state]);

          return { 'data-caption': state.label };
        },
        label: (state) => {
          states.push(['label', state]);

          return { 'data-content': state.children === children };
        },
      },
    },
    children,
  );

  assert.equal(states.length, 2);
  assert.equal(states[0][1], states[1][1]);
  assert.deepEqual(states[0][1], { label: 'Actions', children });
  assert.match(html, /data-caption="Actions"/);
  assert.match(html, /data-content="true"/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('MG-V1/I1/X1 registered root and label replacements retain native decoration and owned semantics', () => {
  const html = render({
    label: 'Options',
    slots: { root: OwnRoot, label: OwnRoot },
    slotProps: {
      root: {
        'id': 'group',
        'role': 'wrong',
        'className': 'consumer-root',
        'style': { padding: 7, [menuGroupTokens.gap]: '9px' },
        'aria-label': 'Commands',
        'data-md3-menu-group': 'wrong',
      },
      label: { 'id': 'caption', 'className': 'consumer-label', 'aria-hidden': false },
    },
  });

  assert.match(html, /^<section(?=[^>]*id="group")(?=[^>]*role="group")/);
  assert.match(html, new RegExp(`^<section[^>]*class="[^"]*\\b${menuGroupClasses.root}\\b`));
  assert.match(html, /class="[^"]*consumer-root/);
  assert.match(html, /style="padding:7px;--md-comp-menu-group-gap:9px"/);
  assert.match(html, /data-md3-menu-group=""/);
  assert.match(html, /<section(?=[^>]*id="caption")(?=[^>]*aria-hidden="true")/);
  assert.match(html, new RegExp(`<section[^>]*class="[^"]*\\b${menuGroupClasses.label}\\b`));
  assert.match(html, /class="[^"]*consumer-label/);
  assert.equal((html.match(/data-custom-root=""/g) ?? []).length, 2);
  assert.match(html, /aria-label="Commands"/);
  assert.doesNotMatch(html, /wrong|ownerState=|slots=|slotProps=/);

  const bridge = renderToStaticMarkup(
    createSlotElement(MenuGroup, { 'id': 'composed', 'aria-label': 'Native group' }, 'Content'),
  );

  assert.match(bridge, /id="composed"/);
  assert.match(bridge, /aria-label="Native group"/);
  assert.match(bridge, />Content<\/div>$/);
});

test('MG-I1/X1 explicit naming, root handlers and React 19 refs remain at the native boundary', () => {
  const html = render({
    label: 'Visible caption',
    slotProps: { root: { 'aria-label': 'Fallback', 'aria-labelledby': 'external-caption' } },
  });

  assert.match(html, /aria-labelledby="external-caption"/);
  assert.match(html, /aria-label="Fallback"/);
  assert.doesNotMatch(render({ id: 'legacy', className: 'legacy-class' }), /id="legacy"|legacy-class/);

  const events = [];
  const refs = [];
  const cleanups = [];
  const ref = (node) => {
    refs.push(node);

    return () => cleanups.push(node);
  };
  const element = MenuGroup({ slotProps: { root: { ref, onClick: (event) => events.push(event) } } });
  const node = { nodeType: 1 };
  const event = new Event('click');
  const cleanup = element.props.ref(node);

  element.props.onClick(event);
  cleanup();
  assert.deepEqual(events, [event]);
  assert.deepEqual(refs, [node]);
  assert.deepEqual(cleanups, [node]);
});
