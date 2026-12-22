import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { build } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const sourceDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-menu-submenu-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
// Vite defaults NODE_ENV during build; keep the existing React and JSX runtime in the same mode.
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'menu-submenu-server-classnames',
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
    ssr: fileURLToPath(new URL('./menu-submenu-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source MenuSubmenu runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { nativeSubmenuTriggerProps, MenuSubmenu, BaseMenu, registerSlotComponent } = await import(
  pathToFileURL(runtimePath)
);

function OwnTrigger({ children, slotProps }) {
  return createElement('section', slotProps.root, children);
}

registerSlotComponent(OwnTrigger);

test('MS-SSR portal-owned submenu rows wait for hydration with valid primitive context', () => {
  for (const replacement of [undefined, OwnTrigger]) {
    const html = renderToStaticMarkup(
      createElement(
        BaseMenu.Root,
        { defaultOpen: true, disabled: true },
        createElement(
          BaseMenu.Portal,
          { keepMounted: true },
          createElement(
            BaseMenu.Positioner,
            null,
            createElement(
              BaseMenu.Popup,
              null,
              createElement(MenuSubmenu, {
                label: 'Export',
                leading: '☆',
                ...(replacement ? { slots: { trigger: replacement } } : {}),
                slotProps: { trigger: { id: 'native-submenu', className: 'consumer-trigger' } },
              }),
            ),
          ),
        ),
      ),
    );

    // Every native class/state assertion runs in the mounted browser case with these two roots.
    assert.equal(html, '');
  }
});

test('MS-I1 trigger decorations retain native refs and handlers while primitive state cannot be overridden', () => {
  const onKeyDown = () => {};
  const ref = () => {};
  const native = nativeSubmenuTriggerProps({
    'id': 'export-trigger',
    'role': 'button',
    'tabIndex': 5,
    'aria-haspopup': 'dialog',
    'aria-controls': 'wrong-popup',
    'aria-expanded': true,
    'aria-disabled': false,
    'data-popup-open': 'incorrect',
    'data-open': 'consumer-open',
    'ref': ref,
    onKeyDown,
  });

  assert.equal(native.id, 'export-trigger');
  assert.equal(native.ref, ref);
  assert.equal(native.onKeyDown, onKeyDown);
  assert.equal(native['data-open'], 'consumer-open');

  for (const name of [
    'role',
    'tabIndex',
    'aria-haspopup',
    'aria-controls',
    'aria-expanded',
    'aria-disabled',
    'data-popup-open',
  ]) {
    assert.equal(native[name], undefined);
  }
});
