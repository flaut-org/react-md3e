import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Render current source without changing dist. Only extracted style strings are substituted;
// these checks cover native rendering, not CSS extraction, layout or browser presentation.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-divider-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'divider-slot-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0divider-slot-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0divider-slot-style:')) {
          const content = readFileSync(id.slice('\0divider-slot-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./divider-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source Divider runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Divider, dividerClasses, dividerTokens, createSlotElement, registerSlotComponent } = await import(
  pathToFileURL(runtimePath)
);
const render = (props = {}) => renderToStaticMarkup(createElement(Divider, props));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('DIV-S02/07/10 default anatomy and variant selectors retain a single server-rendered rule', () => {
  const defaults = render();

  assert.match(defaults, /^<hr /);
  assert.match(defaults, /class="[^"]+"/);
  assert.match(defaults, /role="separator"/);
  assert.match(defaults, /aria-orientation="horizontal"/);
  assert.match(defaults, /data-md3-divider=""/);
  assert.match(defaults, /data-orientation="horizontal"/);
  assert.match(defaults, /data-variant="fullWidth"/);
  assert.match(defaults, /data-flex-item="false"/);
  assert.equal((defaults.match(/</g) ?? []).length, 1);
  assert.doesNotMatch(defaults, /aria-hidden|style=|ownerState=|slotProps=|slots=/);

  for (const orientation of ['horizontal', 'vertical']) {
    for (const variant of ['fullWidth', 'inset', 'middle']) {
      const html = render({ orientation, variant, flexItem: true });

      assert.match(html, /^<hr /);
      assert.match(html, new RegExp(`aria-orientation="${orientation}"`));
      assert.match(html, new RegExp(`data-orientation="${orientation}"`));
      assert.match(html, new RegExp(`data-variant="${variant}"`));
      assert.match(html, /data-flex-item="true"/);
      assert.ok(classesOf(html).includes(dividerClasses.root));
      assert.ok(classesOf(html).includes(dividerClasses[orientation]));
      assert.ok(classesOf(html).includes(dividerClasses[variant]));
      assert.ok(classesOf(html).includes(dividerClasses.flexItem));
    }
  }
});

test('DIV-S03/05/07/08 root props reach the selected element while Divider owns semantics and selectors', () => {
  for (const decorative of [false, true]) {
    const states = [];
    const html = render({
      orientation: 'vertical',
      variant: 'inset',
      flexItem: true,
      decorative,
      slots: { root: 'div' },
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'separator',
            'dir': 'rtl',
            'className': 'custom-divider',
            'style': { blockSize: 100 },
            'aria-label': 'Trip sections',
            'role': 'button',
            'aria-hidden': !decorative,
            'aria-orientation': 'horizontal',
            'data-md3-divider': 'wrong',
            'data-orientation': 'wrong',
            'data-variant': 'wrong',
            'data-flex-item': 'wrong',
          };
        },
      },
    });

    assert.deepEqual(states, [{ orientation: 'vertical', variant: 'inset', flexItem: true, decorative }]);
    assert.match(html, /^<div /);
    assert.match(html, /id="separator"/);
    assert.match(html, /dir="rtl"/);
    assert.match(html, /class="[^"]*custom-divider[^"]*"/);
    assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'custom-divider');
    assert.match(html, /style="block-size:100px"/);
    assert.match(html, /aria-label="Trip sections"/);
    assert.match(html, /data-md3-divider=""/);
    assert.match(html, /data-orientation="vertical"/);
    assert.match(html, /data-variant="inset"/);
    assert.match(html, /data-flex-item="true"/);
    assert.match(html, decorative ? /role="presentation"/ : /role="separator"/);
    assert.match(html, decorative ? /aria-hidden="true"/ : /aria-orientation="vertical"/);
    assert.doesNotMatch(html, decorative ? /aria-orientation=/ : /aria-hidden=/);
    assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
  }
});

test('DIV-S04 root events and React 19 ref cleanup forward to native and custom roots', () => {
  for (const rootType of ['hr', (props) => createElement('div', props)]) {
    const calls = [];
    const ref = (node) => {
      calls.push(node);

      return () => calls.push('cleanup');
    };
    const onClick = (event) => calls.push(event);
    const root = Divider({ slots: { root: rootType }, slotProps: { root: { ref, onClick } } });
    const node = { nodeType: 1 };
    const event = new Event('click');
    const cleanup = root.props.ref(node);

    root.props.onClick(event);
    cleanup();

    assert.equal(root.type, rootType);
    assert.equal(root.props.ref, ref);
    assert.deepEqual(calls, [node, event, 'cleanup']);
  }
});

test('DIV-S03/05 registered own-prop roots and Divider itself bridge native slot decoration', () => {
  function OwnRoot({ slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-own-root': '' });
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'registered-root' } } });
  const states = [];

  render({
    slotProps: {
      root: (state) => {
        states.push(state);

        return {};
      },
    },
  });

  assert.deepEqual(states, [{ orientation: 'horizontal', variant: 'fullWidth', flexItem: false, decorative: false }]);
  assert.match(html, /^<div /);
  assert.match(html, /id="registered-root"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /role="separator"/);
  assert.match(html, /data-md3-divider=""/);

  const composed = renderToStaticMarkup(createSlotElement(Divider, { 'id': 'parent-root', 'data-outer': 'separator' }));

  assert.match(composed, /^<hr /);
  assert.match(composed, /id="parent-root"/);
  assert.match(composed, /data-outer="separator"/);
  assert.match(composed, /role="separator"/);
});

test('DIV-CSS-02/05 every resolved prop combination emits precise native state classes without wrappers', () => {
  for (const orientation of ['horizontal', 'vertical']) {
    for (const variant of ['fullWidth', 'inset', 'middle']) {
      for (const flexItem of [false, true]) {
        for (const decorative of [false, true]) {
          const html = render({
            orientation,
            variant,
            flexItem,
            decorative,
            slotProps: { root: { className: 'consumer-divider' } },
          });
          const classes = classesOf(html);
          const expected = [
            dividerClasses.root,
            dividerClasses[orientation],
            dividerClasses[variant],
            ...(flexItem ? [dividerClasses.flexItem] : []),
            ...(decorative ? [dividerClasses.decorative] : []),
          ];

          assert.deepEqual(
            classes.filter((name) => Object.values(dividerClasses).includes(name)).sort(),
            expected.sort(),
          );
          assert.ok(classes.includes('consumer-divider'));
          assert.match(html, /^<hr /);
          assert.equal((html.match(/</g) ?? []).length, 1);
          assert.doesNotMatch(html, /style=|tabindex=|ownerState=|slotProps=|slots=/);
        }
      }
    }
  }
});

test('DIV-CSS-03/05 forwarding and registered replacements retain stable classes and protected semantics', () => {
  function ForwardingRoot(props) {
    return createElement('div', props);
  }

  function OwnRoot({ slotProps }) {
    return createElement('section', slotProps.root);
  }

  registerSlotComponent(OwnRoot, 'root');

  for (const root of ['div', ForwardingRoot, OwnRoot]) {
    const states = [];
    const html = render({
      orientation: 'vertical',
      variant: 'middle',
      flexItem: true,
      decorative: true,
      slots: { root },
      slotProps: {
        root: (state) => {
          states.push(state);

          return { 'className': 'replacement-divider', 'role': 'button', 'aria-orientation': 'horizontal' };
        },
      },
    });

    for (const name of [
      dividerClasses.root,
      dividerClasses.vertical,
      dividerClasses.middle,
      dividerClasses.flexItem,
      dividerClasses.decorative,
      'replacement-divider',
    ]) {
      assert.ok(classesOf(html).includes(name));
    }

    assert.deepEqual(states, [{ orientation: 'vertical', variant: 'middle', flexItem: true, decorative: true }]);
    assert.match(html, /^<(?:div|section) /);
    assert.match(html, /role="presentation"/);
    assert.match(html, /aria-hidden="true"/);
    assert.equal((html.match(/<(?:div|section)\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /role="button"|aria-orientation=|ownerState=|slotProps=|slots=/);
  }
});

test('DIV-CSS-04/07 inherited and local token declarations forward without inline public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [dividerTokens.color]: '#123456', [dividerTokens.insetSize]: '24px' } },
      createElement(Divider, {
        variant: 'middle',
        slotProps: { root: { id: 'inherited-divider' } },
      }),
      createElement(Divider, {
        orientation: 'vertical',
        slotProps: { root: { id: 'local-divider', style: { [dividerTokens.thickness]: '3px', marginInline: 4 } } },
      }),
    ),
  );
  const inheritedRoot = html.match(/<hr [^>]*id="inherited-divider"[^>]*>/)?.[0] ?? '';

  assert.match(inheritedRoot, /md3e-Divider-root/);
  assert.doesNotMatch(inheritedRoot, /style=/);

  for (const declaration of [
    '--md-comp-divider-color:#123456',
    '--md-comp-divider-inset-size:24px',
    '--md-comp-divider-thickness:3px',
  ]) {
    assert.equal(html.split(declaration).length - 1, 1);
  }

  assert.match(html, /margin-inline:4px/);
  assert.doesNotMatch(render(), /style=|--md-comp-divider-/);
});
