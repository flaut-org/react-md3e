import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Source-rendered native/slot coverage; style stubs do not establish extracted CSS/browser correctness.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-skeleton-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'skeleton-slots-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0skeleton-slots-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0skeleton-slots-style:')) {
          const content = readFileSync(id.slice('\0skeleton-slots-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./skeleton-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source Skeleton runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Skeleton, createSlotElement, registerSlotComponent, skeletonClasses, skeletonTokens } = await import(
  pathToFileURL(runtimePath)
);

const render = (props = {}) => renderToStaticMarkup(createElement(Skeleton, props));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('SK-SLOT-01/02/03/04/05 default anatomy, variants and animation selectors retain decorative semantics', () => {
  const defaults = render();

  assert.match(defaults, /^<span /);
  assert.match(defaults, /class="[^"]+"/);
  assert.match(defaults, /data-variant="text"/);
  assert.match(defaults, /data-animation="pulse"/);
  assert.match(defaults, /role="presentation"/);
  assert.match(defaults, /aria-hidden="true"/);
  assert.match(defaults, /inert=""/);
  assert.match(defaults, /data-md3-skeleton=""/);
  assert.equal((defaults.match(/<span\b/g) ?? []).length, 1);
  assert.doesNotMatch(defaults, /style=|ownerState=|slotProps=|slots=/);

  for (const variant of ['text', 'rectangular', 'rounded', 'circular']) {
    for (const animation of ['pulse', 'wave', false]) {
      const html = render({ variant, animation, width: 160, height: '3rem' });

      assert.match(html, new RegExp(`data-variant="${variant}"`));
      assert.match(html, new RegExp(`data-animation="${animation}"`));
      assert.match(html, /style="width:160px;height:3rem"/);
      assert.ok(classesOf(html).includes(skeletonClasses.root));
      assert.ok(classesOf(html).includes(skeletonClasses[variant]));

      for (const state of ['text', 'rectangular', 'rounded', 'circular', 'pulse', 'wave']) {
        assert.equal(classesOf(html).includes(skeletonClasses[state]), state === variant || state === animation);
      }

      assert.ok(!classesOf(html).includes(skeletonClasses.withChildren));
    }
  }
});

test('SK-SLOT-01/02/05 native root decorations merge while Skeleton owns content and hidden/inert selectors', () => {
  const html = render({
    variant: 'rounded',
    animation: false,
    width: '100%',
    height: 80,
    children: createElement('button', { type: 'button' }, 'Sizing child'),
    slotProps: {
      root: {
        'id': 'placeholder',
        'dir': 'rtl',
        'className': 'consumer-placeholder',
        'style': { height: 100, maxWidth: 480 },
        'data-custom': 'root',
        'role': 'button',
        'aria-hidden': false,
        'inert': false,
        'data-md3-skeleton': 'wrong',
        'data-variant': 'wrong',
        'data-animation': 'wrong',
      },
    },
  });

  assert.match(html, /id="placeholder"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-placeholder[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-placeholder');
  assert.ok(classesOf(html).includes(skeletonClasses.root));
  assert.ok(classesOf(html).includes(skeletonClasses.rounded));
  assert.ok(classesOf(html).includes(skeletonClasses.withChildren));
  assert.match(html, /style="width:100%;height:100px;max-width:480px"/);
  assert.match(html, /data-custom="root"/);
  assert.match(html, /role="presentation"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /inert=""/);
  assert.match(html, /data-md3-skeleton=""/);
  assert.match(html, /data-variant="rounded"/);
  assert.match(html, /data-animation="false"/);
  assert.match(html, /<span><button type="button">Sizing child<\/button><\/span><\/span>$/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);

  assert.match(render({ width: 0, height: 0, children: 0 }), /style="width:0;height:0"[^>]*><span>0<\/span><\/span>$/);
});

test('SK-SLOT-02/05 callbacks resolve once and replacement roots preserve current state and children', () => {
  const states = [];
  const CustomRoot = (props) => createElement('div', { ...props, 'data-custom-root': '' });
  const html = render({
    variant: 'circular',
    animation: 'wave',
    width: 48,
    height: 48,
    children: createElement('span', undefined, 'Avatar'),
    slots: { root: CustomRoot },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'data-callback': `${state.variant}:${state.hasChildren}` };
      },
    },
  });

  assert.deepEqual(states, [{ variant: 'circular', animation: 'wave', width: 48, height: 48, hasChildren: true }]);
  assert.match(html, /^<div /);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /data-callback="circular:true"/);
  assert.ok(classesOf(html).includes(skeletonClasses.root));
  assert.ok(classesOf(html).includes(skeletonClasses.circular));
  assert.ok(classesOf(html).includes(skeletonClasses.wave));
  assert.ok(classesOf(html).includes(skeletonClasses.withChildren));
  assert.match(html, /<span><span>Avatar<\/span><\/span><\/div>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);

  const defaultStates = [];

  render({
    slots: { root: 'div' },
    slotProps: {
      root: (state) => {
        defaultStates.push(state);

        return {};
      },
    },
  });

  assert.deepEqual(defaultStates, [
    { variant: 'text', animation: 'pulse', width: undefined, height: undefined, hasChildren: false },
  ]);
});

test('SK-SLOT-06/07 events and React 19 ref cleanup forward without hooks to default and custom roots', () => {
  for (const rootType of ['span', (props) => createElement('div', props)]) {
    const calls = [];
    const ref = (node) => {
      calls.push(node);

      return () => calls.push('cleanup');
    };
    const onClick = (event) => calls.push(event);
    const root = Skeleton({ slots: { root: rootType }, slotProps: { root: { ref, onClick } } });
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

test('SK-SLOT-02/07 registered own-prop-only roots receive decorations and Skeleton exposes its native bridge', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({
    slots: { root: OwnRoot },
    children: createElement('span', undefined, 'Sizing content'),
    slotProps: { root: { id: 'registered-root', className: 'consumer-placeholder' } },
  });
  const composed = renderToStaticMarkup(
    createSlotElement(Skeleton, { 'id': 'outer-root', 'data-outer': 'placeholder' }, 'Outer content'),
  );

  assert.match(html, /^<div /);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /id="registered-root"/);
  assert.match(html, /class="[^"]*consumer-placeholder[^"]*"/);
  assert.ok(classesOf(html).includes(skeletonClasses.root));
  assert.ok(classesOf(html).includes(skeletonClasses.withChildren));
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /inert=""/);
  assert.match(html, /data-md3-skeleton=""/);
  assert.match(html, /<span><span>Sizing content<\/span><\/span><\/div>$/);
  assert.match(composed, /id="outer-root"/);
  assert.match(composed, /data-outer="placeholder"/);
  assert.match(composed, /><span>Outer content<\/span><\/span>$/);
  assert.ok(classesOf(composed).includes(skeletonClasses.root));
});

test('SK-CSS-02/08 owner-state child class preserves Boolean(children), not native element inference', () => {
  for (const children of ['', null, false, true]) {
    assert.match(render({ children }), /^<span [^>]*><\/span>$/);
  }

  for (const children of [0, '', null, false, 'Sizing text', createElement('span', undefined, 'Sizing child')]) {
    assert.equal(classesOf(render({ children })).includes(skeletonClasses.withChildren), Boolean(children));
  }

  const defaults = classesOf(render());

  assert.ok(defaults.includes(skeletonClasses.root));
  assert.ok(defaults.includes(skeletonClasses.text));
  assert.ok(defaults.includes(skeletonClasses.pulse));
});

test('SK-CSS-01/04 root and ancestor token values forward without injected public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [skeletonTokens.containerColor]: 'navy', [skeletonTokens.animationDuration]: '3s' } },
      createElement(Skeleton, {
        variant: 'rounded',
        animation: 'wave',
        children: createElement('span', undefined, 'Sizing child'),
        slotProps: {
          root: { style: { [skeletonTokens.borderRadius]: '20px', [skeletonTokens.blockSize]: '6rem' } },
        },
      }),
    ),
  );

  for (const declaration of [
    '--md-comp-skeleton-container-color:navy',
    '--md-comp-skeleton-animation-duration:3s',
    '--md-comp-skeleton-border-radius:20px',
    '--md-comp-skeleton-block-size:6rem',
  ]) {
    assert.equal(html.split(declaration).length - 1, 1);
  }

  assert.match(html, /<span>Sizing child<\/span>/);
  assert.doesNotMatch(render(), /style=|--md-comp-skeleton-/);
});
