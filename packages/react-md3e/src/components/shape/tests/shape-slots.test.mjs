import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Source-rendered anatomy/slot regression. Style stubs cannot establish extraction or browser PASS.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-shape-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'shape-slots-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0shape-slots-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0shape-slots-style:')) {
          const content = readFileSync(id.slice('\0shape-slots-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./shape-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source Shape runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Shape, createSlotElement, registerSlotComponent, renderSlotElement, shapeClasses, shapeTokens, shapeVariants } =
  await import(pathToFileURL(runtimePath));

const render = (props = {}) => renderToStaticMarkup(createElement(Shape, props));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('SH-SLOT-01/02/04 default anatomy and root props preserve owned content and appearance selectors', () => {
  const defaults = render();

  assert.match(defaults, /^<div /);
  assert.match(defaults, /data-variant="cookie9Sided"/);
  assert.match(defaults, /data-morph="true"/);
  assert.match(defaults, /data-size="medium"/);
  assert.match(defaults, /data-color="primaryContainer"/);
  assert.match(defaults, /aria-hidden="true"/);
  assert.deepEqual(
    classesOf(defaults).filter((name) => name.startsWith('md3e-')),
    [
      shapeClasses.root,
      shapeClasses.variantCookie9Sided,
      shapeClasses.sizeMedium,
      shapeClasses.colorPrimaryContainer,
      shapeClasses.morphEnabled,
    ],
  );
  assert.doesNotMatch(defaults, /role=|style=|ownerState=|slotProps=|slots=/);

  const html = render({
    variant: 'flower',
    morph: false,
    size: 'large',
    color: 'tertiaryContainer',
    children: [createElement('span', { key: 'first' }, 'First'), createElement('span', { key: 'second' }, 'Second')],
    slotProps: {
      root: {
        'id': 'illustration',
        'dir': 'rtl',
        'className': 'consumer-shape',
        'style': { width: 160, height: 160 },
        'data-custom': 'root',
        'data-md3-shape': 'wrong',
        'data-variant': 'wrong',
        'data-morph': true,
        'data-size': 'wrong',
        'data-color': 'wrong',
      },
    },
  });

  assert.match(html, /id="illustration"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-shape[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-shape');
  assert.ok(classesOf(html).includes(shapeClasses.root));
  assert.ok(classesOf(html).includes(shapeClasses.variantFlower));
  assert.ok(classesOf(html).includes(shapeClasses.sizeLarge));
  assert.ok(classesOf(html).includes(shapeClasses.colorTertiaryContainer));
  assert.ok(classesOf(html).includes(shapeClasses.morphDisabled));
  assert.match(html, /style="width:160px;height:160px"/);
  assert.match(html, /data-custom="root"/);
  assert.match(html, /data-md3-shape=""/);
  assert.match(html, /data-variant="flower"/);
  assert.match(html, /data-morph="false"/);
  assert.match(html, /data-size="large"/);
  assert.match(html, /data-color="tertiaryContainer"/);
  assert.match(html, /><span>First<\/span><span>Second<\/span><\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});

test('SH-SLOT-08 root names retain automatic illustration and decorative semantics', () => {
  for (const name of [{ 'aria-label': 'Lake illustration' }, { 'aria-labelledby': 'lake-title' }]) {
    const html = render({ slotProps: { root: { ...name, role: 'button' } } });

    assert.match(html, /role="img"/);
    assert.doesNotMatch(html, /aria-hidden=|role="button"/);
  }

  const whitespace = render({
    slotProps: { root: { 'aria-label': '  ', 'aria-labelledby': '\t', 'role': 'button' } },
  });

  assert.match(whitespace, /aria-hidden="true"/);
  assert.doesNotMatch(whitespace, /role=/);
  assert.match(render({ slotProps: { root: { 'aria-hidden': false } } }), /aria-hidden="false"/);

  const hiddenNamed = render({ slotProps: { root: { 'aria-label': 'Hidden illustration', 'aria-hidden': true } } });

  assert.match(hiddenNamed, /role="img"/);
  assert.match(hiddenNamed, /aria-hidden="true"/);
});

test('SH-SLOT-02/05 callbacks resolve once with current own state and replacements forward content', () => {
  const states = [];
  const CustomRoot = (props) => createElement('span', { ...props, 'data-custom-root': '' });
  const html = render({
    variant: 'heart',
    morph: false,
    size: 'small',
    color: 'secondaryContainer',
    children: 'Visual content',
    slots: { root: CustomRoot },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'aria-label': 'Favorite illustration', 'data-callback': state.variant };
      },
    },
  });

  assert.deepEqual(states, [{ variant: 'heart', morph: false, size: 'small', color: 'secondaryContainer' }]);
  assert.match(html, /^<span /);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /data-callback="heart"/);
  assert.match(html, /role="img"/);
  assert.ok(classesOf(html).includes(shapeClasses.root));
  assert.ok(classesOf(html).includes(shapeClasses.variantHeart));
  assert.ok(classesOf(html).includes(shapeClasses.sizeSmall));
  assert.ok(classesOf(html).includes(shapeClasses.colorSecondaryContainer));
  assert.ok(classesOf(html).includes(shapeClasses.morphDisabled));
  assert.match(html, />Visual content<\/span>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);

  const defaultStates = [];

  render({
    slotProps: {
      root: (state) => {
        defaultStates.push(state);

        return {};
      },
    },
  });
  assert.deepEqual(defaultStates, [
    { variant: 'cookie9Sided', morph: true, size: 'medium', color: 'primaryContainer' },
  ]);
  assert.match(render({ slots: { root: 'span' } }), /^<span /);
});

test('SH-SLOT-06 root events and refs retain React 19 cleanup without hooks', () => {
  for (const Root of ['div', (props) => createElement('div', props)]) {
    const calls = [];
    const ref = (node) => {
      calls.push(node);

      return () => calls.push('cleanup');
    };
    const root = Shape({ slots: { root: Root }, slotProps: { root: { ref, onClick: (event) => calls.push(event) } } });
    const node = { nodeType: 1 };
    const event = new Event('click');
    const cleanup = root.props.ref(node);

    root.props.onClick(event);
    cleanup();

    assert.equal(root.type, Root);
    assert.equal(root.props.ref, ref);
    assert.ok(root.props.className.split(' ').includes(shapeClasses.root));
    assert.deepEqual(calls, [node, event, 'cleanup']);
  }
});

test('SH-SLOT-07 registered roots and primitive composition route native decorations through root slots', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({
    slots: { root: OwnRoot },
    slotProps: { root: { 'id': 'own-root', 'aria-label': 'Lake illustration' } },
    children: 'Lake',
  });
  const calls = [];
  const ownRef = (node) => {
    calls.push(['own', node]);

    return () => calls.push('own-cleanup');
  };
  const injectedRef = (node) => {
    calls.push(['injected', node]);

    return () => calls.push('injected-cleanup');
  };
  const composed = renderSlotElement(
    createElement(Shape, { variant: 'flower', slotProps: { root: () => ({ ref: ownRef }) } }, 'Picture'),
    { 'id': 'injected-shape', 'aria-label': 'Flower illustration', 'ref': injectedRef },
  );
  const root = Shape(composed.props);
  const composedHtml = renderToStaticMarkup(root);
  const node = { nodeType: 1 };
  const cleanup = root.props.ref(node);

  cleanup();

  assert.match(html, /data-own-root=""/);
  assert.match(html, /id="own-root"/);
  assert.match(html, /role="img"/);
  assert.match(html, />Lake<\/div>$/);
  assert.match(composedHtml, /id="injected-shape"/);
  assert.match(composedHtml, /data-variant="flower"/);
  assert.match(composedHtml, /role="img"/);
  assert.ok(classesOf(html).includes(shapeClasses.root));
  assert.ok(classesOf(composedHtml).includes(shapeClasses.root));
  assert.ok(classesOf(composedHtml).includes(shapeClasses.variantFlower));
  assert.match(composedHtml, />Picture<\/div>$/);
  assert.deepEqual(calls, [['own', node], ['injected', node], 'own-cleanup', 'injected-cleanup']);
  assert.match(
    renderToStaticMarkup(createSlotElement(Shape, { 'data-parent': 'shape' }, 'Parent content')),
    /data-parent="shape"[^>]*>Parent content<\/div>$/,
  );
});

test('SH-CSS-01/03 all 35 variants select one semantic contour class in static and morph branches', () => {
  const variantClasses = Object.entries(shapeClasses)
    .filter(([key]) => key.startsWith('variant'))
    .map(([, value]) => value);
  const observedClasses = new Set();

  assert.equal(variantClasses.length, 35);

  for (const variant of shapeVariants) {
    for (const morph of [false, true]) {
      const html = render({ variant, morph, slots: { root: 'span' } });
      const expected = `md3e-Shape-variant${variant[0].toUpperCase()}${variant.slice(1)}`;
      const actual = classesOf(html);

      assert.match(html, /^<span /);
      assert.match(html, new RegExp(`data-variant="${variant}"`));
      assert.match(html, new RegExp(`data-morph="${morph}"`));
      assert.deepEqual(
        actual.filter((value) => variantClasses.includes(value)),
        [expected],
      );
      assert.ok(actual.includes(morph ? shapeClasses.morphEnabled : shapeClasses.morphDisabled));
      assert.ok(!actual.includes(morph ? shapeClasses.morphDisabled : shapeClasses.morphEnabled));
      assert.match(html, /aria-hidden="true"/);
      assert.doesNotMatch(html, /style=|ownerState=|slotProps=|slots=/);
      observedClasses.add(expected);
    }
  }

  assert.equal(observedClasses.size, 35);
});

test('SH-CSS-01/02/04 all size and color prop choices retain exactly one corresponding root class', () => {
  const colors = [
    'surface',
    'surfaceDim',
    'surfaceBright',
    'surfaceContainerLowest',
    'surfaceContainerLow',
    'surfaceContainer',
    'surfaceContainerHigh',
    'surfaceContainerHighest',
    'inverseSurface',
    'primary',
    'primaryContainer',
    'secondary',
    'secondaryContainer',
    'tertiary',
    'tertiaryContainer',
    'error',
    'errorContainer',
  ];

  for (const color of colors) {
    for (const size of ['small', 'medium', 'large']) {
      const html = render({ color, size, slotProps: { root: { dir: 'rtl', className: 'consumer-shape' } } });
      const actual = classesOf(html);

      assert.deepEqual(
        actual.filter((value) => value.startsWith('md3e-Shape-color')),
        [`md3e-Shape-color${color[0].toUpperCase()}${color.slice(1)}`],
      );
      assert.deepEqual(
        actual.filter((value) => value.startsWith('md3e-Shape-size')),
        [`md3e-Shape-size${size[0].toUpperCase()}${size.slice(1)}`],
      );
      assert.ok(actual.includes(shapeClasses.root));
      assert.ok(actual.includes('consumer-shape'));
      assert.match(html, /dir="rtl"/);
      assert.match(html, new RegExp(`data-color="${color}"`));
      assert.match(html, new RegExp(`data-size="${size}"`));
      assert.doesNotMatch(html, /style=/);
    }
  }
});

test('SH-CSS-04/06 inherited/root token decorations preserve values without injected public defaults', () => {
  const values = {
    [shapeTokens.size]: '96px',
    [shapeTokens.containerColor]: 'rebeccapurple',
    [shapeTokens.color]: 'white',
    [shapeTokens.imageObjectFit]: 'contain',
    [shapeTokens.iconSize]: '55%',
    [shapeTokens.morphDuration]: '700ms',
    [shapeTokens.morphEasing]: 'ease-in-out',
  };
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: values },
      createElement(Shape, {
        slots: { root: 'span' },
        children: createElement('svg', { 'aria-hidden': true }, createElement('path', { d: 'M0 0h1v1z' })),
        slotProps: { root: { style: { [shapeTokens.size]: '48px', '--md3e-shape-morph-duration': '2s' } } },
      }),
    ),
  );

  for (const [name, value] of Object.entries(values)) {
    assert.equal(html.split(`${name}:${value}`).length - 1, 1);
  }

  assert.match(html, /style="--md-comp-shape-size:48px;--md3e-shape-morph-duration:2s"/);
  assert.match(html, /<svg aria-hidden="true"><path d="M0 0h1v1z"><\/path><\/svg>/);
  assert.doesNotMatch(render(), /style=|--md-comp-shape-|--md3e-shape-morph-/);
  assert.equal(Object.keys(shapeClasses).length, 58);
  assert.equal(new Set(Object.values(shapeClasses)).size, 58);
  assert.equal(Object.keys(shapeTokens).length, 7);
  assert.equal(new Set(Object.values(shapeTokens)).size, 7);
});
