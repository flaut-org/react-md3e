import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Real Base UI preserves the portal SSR boundary. Style strings are inert source-test placeholders;
// these checks cannot establish portaled DOM classes, extracted CSS, or browser behavior.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-dialog-customization-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'dialog-customization-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0dialog-customization-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0dialog-customization-style:')) {
          const content = readFileSync(id.slice('\0dialog-customization-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./dialog-customization.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source Dialog runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Dialog, dialogClasses, dialogTokens } = await import(pathToFileURL(runtimePath));
const render = (props) => renderToStaticMarkup(createElement(Dialog, props, 'Browser-only modal content'));

test('D-CSS-08 real Base UI SSR never renders modal or style defaults, including open and retained portals', () => {
  for (const open of [false, true]) {
    for (const keepMounted of [false, true]) {
      const html = render({ open, keepMounted });

      assert.match(html, /^<span hidden="" data-md3-dialog-anchor=""><\/span>$/);
      assert.doesNotMatch(
        html,
        /Browser-only modal content|role=|style=|--md-comp-dialog-|ownerState=|slotProps=|slots=/,
      );

      for (const stableClass of Object.values(dialogClasses)) {
        assert.ok(!html.includes(stableClass), 'Native popup parts must not leak into server HTML.');
      }
    }
  }
});

test('D-CSS-01/08 source-render callbacks retain normalized shared owner state and native token inputs', () => {
  const seen = [];
  const slotProps = Object.fromEntries(
    ['root', 'backdrop', 'container', 'paper'].map((key) => [
      key,
      (state) => {
        seen.push({ key, state });

        return {
          className: `consumer-${key}`,
          style: { [dialogTokens.containerColor]: '#123456', [dialogTokens.borderRadius]: '12px' },
        };
      },
    ]),
  );

  render({ open: true, slotProps });

  assert.deepEqual(
    seen.map(({ key }) => key),
    ['root', 'backdrop', 'container', 'paper'],
  );
  assert.ok(seen.every(({ state }) => state === seen[0].state));
  assert.equal(seen[0].state.open, true);
  assert.equal(seen[0].state.fullScreen, false);
  assert.equal(seen[0].state.fullWidth, false);
  assert.equal(seen[0].state.scroll, 'paper');
  assert.equal(seen[0].state.role, 'alertdialog');
  assert.equal(seen[0].state.keepMounted, false);
  assert.equal(seen[0].state.disableEscapeKeyDown, false);
  assert.equal(seen[0].state.transitionStatus, undefined);
});

test('D-CSS-01/06 full-screen callbacks preserve requested props and focus/dismissal API without rendering replacements on server', () => {
  const seen = [];
  let replacementRenders = 0;
  const initialFocus = { current: null };
  const onClose = () => assert.fail('SSR must not synthesize dismissal.');

  function Replacement(props) {
    replacementRenders += 1;

    return createElement('div', props);
  }

  const html = render({
    open: true,
    fullScreen: true,
    fullWidth: true,
    scroll: 'body',
    maxWidth: 'md',
    keepMounted: true,
    disableEscapeKeyDown: true,
    initialFocus,
    finalFocus: false,
    onClose,
    slots: { root: Replacement, backdrop: Replacement, container: Replacement, paper: Replacement },
    slotProps: {
      paper: (state) => {
        seen.push(state);

        return { 'aria-label': 'Fullscreen task', 'dir': 'rtl' };
      },
    },
  });

  assert.equal(replacementRenders, 0);
  assert.equal(seen.length, 1);
  assert.equal(seen[0].fullScreen, true);
  assert.equal(seen[0].fullWidth, true);
  assert.equal(seen[0].scroll, 'body', 'Owner callbacks retain the requested scroll prop, not effective layout.');
  assert.equal(seen[0].maxWidth, 'md');
  assert.equal(seen[0].role, 'dialog');
  assert.equal(seen[0].disableEscapeKeyDown, true);
  assert.equal(seen[0].keepMounted, true);
  assert.equal(seen[0].initialFocus, initialFocus);
  assert.equal(seen[0].finalFocus, false);
  assert.equal(seen[0].onClose, onClose);
  assert.doesNotMatch(html, /Fullscreen task|Browser-only modal content|style=|role=/);
});

test('D-CSS-04/08 ancestor token declarations remain physical CSS inputs without copied server defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [dialogTokens.containerColor]: '#123456', [dialogTokens.zIndex]: 1500 } },
      createElement(Dialog, {
        open: true,
        role: 'dialog',
        slotProps: { root: { style: { [dialogTokens.containerColor]: '#abcdef' } } },
      }),
    ),
  );

  assert.match(html, /^<section style="--md-comp-dialog-container-color:#123456;--md-comp-dialog-z-index:1500">/);
  assert.equal((html.match(/--md-comp-dialog-container-color:/g) ?? []).length, 1);
  assert.doesNotMatch(html, /#abcdef|role=|md3e-Dialog-root/);
});
