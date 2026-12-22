import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Current source rendering without touching dist. Style strings are substituted, so these tests
// establish native/slot composition only, not CSS extraction or browser presentation.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-card-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'card-slots-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0card-slots-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0card-slots-style:')) {
          const content = readFileSync(id.slice('\0card-slots-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./card-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source Card runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  Card,
  cardClasses,
  cardTokens,
  surfaceClasses,
  surfaceTokens,
  createSlotElement,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));

const render = (props = {}) => renderToStaticMarkup(createElement(Card, props, 'Card content'));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];
const nativeRoot = (props) => {
  let element = Card(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
};

test('CA-S01/03/07 default Card stays one clipped Surface with each MD3 variant', () => {
  const colors = { filled: 'surfaceContainerHighest', elevated: 'surfaceContainerLow', outlined: 'surface' };

  for (const variant of ['filled', 'elevated', 'outlined']) {
    const html = render({ variant });

    assert.match(html, /^<div /);
    assert.match(html, /data-md3-card=""/);
    assert.match(html, /data-md3-surface=""/);
    assert.match(html, /data-shape="medium"/);
    assert.match(html, new RegExp(`data-variant="${variant}"`));
    assert.match(html, new RegExp(`data-color="${colors[variant]}"`));
    assert.match(html, new RegExp(`data-elevation="${variant === 'elevated' ? 1 : 0}"`));
    assert.match(html, new RegExp(`data-surface-variant="${variant === 'outlined' ? 'outlined' : 'filled'}"`));
    assert.match(html, /data-clip="true"/);
    assert.match(html, /data-dragged="false"/);
    assert.match(html, />Card content<\/div>$/);
    assert.equal((html.match(/<div\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /role=|tabindex=|ownerState=|slots=|slotProps=/);
  }
});

test('CA-S02/03/05 native props decorate the actual root while Card owns appearance selectors', () => {
  const html = render({
    component: 'article',
    variant: 'outlined',
    shape: 'large',
    dragged: true,
    slotProps: {
      root: {
        'id': 'trip',
        'dir': 'rtl',
        'aria-label': 'Mountain trip',
        'className': 'consumer-root',
        'style': { paddingInline: 16 },
        'data-custom': 'root',
        'data-md3-card': 'incorrect',
        'data-md3-surface': 'incorrect',
        'data-variant': 'incorrect',
        'data-shape': 'incorrect',
        'data-color': 'incorrect',
        'data-elevation': 5,
        'data-surface-variant': 'incorrect',
        'data-clip': false,
        'data-dragged': false,
      },
    },
  });

  assert.match(html, /^<article /);
  assert.match(html, /id="trip"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Mountain trip"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-root');
  assert.match(html, /style="padding-inline:16px"/);
  assert.match(html, /data-custom="root"/);
  assert.match(html, /data-md3-card=""/);
  assert.match(html, /data-md3-surface=""/);
  assert.match(html, /data-variant="outlined"/);
  assert.match(html, /data-shape="large"/);
  assert.match(html, /data-color="surface"/);
  assert.match(html, /data-elevation="0"/);
  assert.match(html, /data-surface-variant="outlined"/);
  assert.match(html, /data-clip="true"/);
  assert.match(html, /data-dragged="true"/);
  assert.doesNotMatch(html, /incorrect|ownerState=|slots=|slotProps=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('CA-S02/05 root replacement callbacks receive resolved Card state once and preserve child order', () => {
  const states = [];
  const html = renderToStaticMarkup(
    createElement(
      Card,
      {
        component: 'article',
        variant: 'elevated',
        shape: 'full',
        dragged: true,
        slots: { root: (props) => createElement('section', { ...props, 'data-forwarded': '' }) },
        slotProps: {
          root: (state) => {
            states.push(state);

            return { 'aria-labelledby': 'trip-heading', 'data-owner-variant': state.variant };
          },
        },
      },
      createElement('h2', { id: 'trip-heading' }, 'Heading'),
      createElement('p', undefined, 'Description'),
    ),
  );

  assert.deepEqual(states, [{ component: 'article', variant: 'elevated', shape: 'full', dragged: true }]);
  assert.match(html, /^<section /);
  assert.match(html, /data-forwarded=""/);
  assert.match(html, /aria-labelledby="trip-heading"/);
  assert.match(html, /data-owner-variant="elevated"/);
  assert.match(html, /<h2 id="trip-heading">Heading<\/h2><p>Description<\/p><\/section>$/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);

  const defaults = [];

  render({
    slotProps: {
      root: (state) => {
        defaults.push(state);

        return {};
      },
    },
  });
  assert.deepEqual(defaults, [{ component: 'div', variant: 'filled', shape: 'medium', dragged: false }]);
});

test('CA-S06 native handlers and callback refs survive Surface composition and forwarding roots', () => {
  const calls = [];
  const cleanups = [];
  const ref = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const onClick = (event) => calls.push(event);
  const roots = [
    nativeRoot({ slotProps: { root: { ref, onClick } } }),
    nativeRoot({
      slots: { root: (props) => createElement('article', props) },
      slotProps: { root: { ref, onClick } },
    }),
  ];

  for (const root of roots) {
    const node = { nodeType: 1, tagName: root.type };
    const event = new Event('click');
    const cleanup = root.props.ref(node);

    root.props.onClick(event);
    cleanup();
    assert.equal(root.props.ref, ref);
    assert.ok(calls.includes(node));
    assert.ok(calls.includes(event));
    assert.ok(cleanups.includes(node));
  }

  assert.equal(calls.length, 4);
  assert.equal(cleanups.length, 2);
});

test('CA-S06/07 registered Card and own-only root replacements preserve native composition and ref cleanup', () => {
  const calls = [];
  const cleanups = [];
  const ownRef = () => () => cleanups.push('own');
  const primitiveRef = () => () => cleanups.push('primitive');
  const composed = renderSlotElement(
    createElement(
      Card,
      {
        variant: 'outlined',
        slotProps: {
          root: () => ({
            'id': 'consumer-id',
            'className': 'consumer-class',
            'aria-describedby': 'consumer-help',
            'ref': ownRef,
            'onClick': () => calls.push('consumer'),
          }),
        },
      },
      'Composed card',
    ),
    {
      'id': 'primitive-id',
      'role': 'region',
      'aria-describedby': 'primitive-help',
      'className': 'primitive-class',
      'ref': primitiveRef,
      'onClick': () => calls.push('primitive'),
    },
  );
  const root = nativeRoot(composed.props);
  const html = renderToStaticMarkup(root);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onClick(new Event('click'));
  cleanup();
  assert.match(html, /id="primitive-id"/);
  assert.match(html, /role="region"/);
  assert.match(html, /aria-describedby="consumer-help primitive-help"/);
  assert.match(html, /class="[^"]*consumer-class[^"]*primitive-class[^"]*"/);
  assert.match(html, /data-variant="outlined"/);
  assert.match(html, />Composed card<\/div>$/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['own', 'primitive']);

  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const replacement = render({
    slots: { root: OwnRoot },
    slotProps: { root: { id: 'own-root', className: 'native-class' } },
  });
  const passive = renderToStaticMarkup(createSlotElement(Card, { id: 'passive-card' }, 'Passive content'));

  assert.match(replacement, /^<article /);
  assert.match(replacement, /id="own-root"/);
  assert.match(replacement, /data-own-root=""/);
  assert.match(replacement, /data-md3-card=""/);
  assert.match(replacement, /data-md3-surface=""/);
  assert.match(replacement, />Card content<\/article>$/);
  assert.match(passive, /id="passive-card"/);
  assert.match(passive, />Passive content<\/div>$/);
});

test('CARD-CSS-01/04: every variant and controlled drag state decorate the same native Surface', () => {
  for (const variant of ['filled', 'elevated', 'outlined']) {
    for (const dragged of [false, true]) {
      const html = render({ variant, dragged, slotProps: { root: { className: 'consumer-card' } } });
      const classes = classesOf(html);

      assert.deepEqual(
        classes.filter((name) => Object.values(cardClasses).includes(name)).sort(),
        [cardClasses.root, cardClasses[variant], ...(dragged ? [cardClasses.dragged] : [])].sort(),
      );

      for (const expected of [
        surfaceClasses.root,
        surfaceClasses.shapeMedium,
        surfaceClasses.clip,
        surfaceClasses[variant === 'outlined' ? 'outlined' : 'filled'],
        surfaceClasses[variant === 'elevated' ? 'elevation1' : 'elevation0'],
        'consumer-card',
      ]) {
        assert.ok(classes.includes(expected));
      }

      assert.equal((html.match(/<div\b/g) ?? []).length, 1);
      assert.match(html, new RegExp(`data-dragged="${dragged}"`));
      assert.doesNotMatch(html, /style=|role=|tabindex=|ownerState=|slotProps=|slots=/);
    }
  }
});

test('CARD-CSS-01/09: native, forwarding and registered own-prop replacements retain Card/Surface classes', () => {
  function ForwardingRoot(props) {
    return createElement('article', props);
  }

  function OwnRoot({ children, slotProps }) {
    return createElement('section', slotProps.root, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  for (const root of ['article', ForwardingRoot, OwnRoot]) {
    const states = [];
    const html = render({
      component: 'article',
      variant: 'elevated',
      dragged: true,
      shape: 'full',
      slots: { root },
      slotProps: {
        root: (state) => {
          states.push(state);

          return { 'className': 'replacement-card', 'aria-label': 'Trip', 'hidden': true };
        },
      },
    });

    for (const expected of [
      cardClasses.root,
      cardClasses.elevated,
      cardClasses.dragged,
      surfaceClasses.root,
      surfaceClasses.shapeFull,
      surfaceClasses.colorSurfaceContainerLow,
      surfaceClasses.elevation1,
      surfaceClasses.filled,
      surfaceClasses.clip,
      'replacement-card',
    ]) {
      assert.ok(classesOf(html).includes(expected));
    }

    assert.deepEqual(states, [{ component: 'article', variant: 'elevated', shape: 'full', dragged: true }]);
    assert.equal((html.match(/<(?:article|section)\b/g) ?? []).length, 1);
    assert.match(html, /aria-label="Trip"/);
    assert.match(html, /hidden=""/);
    assert.match(html, />Card content<\/(?:article|section)>$/);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|style=/);
  }
});

test('CARD-CSS-06: Card and delegated Surface token declarations flow natively without public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      {
        style: {
          [cardTokens.hoverBoxShadow]: '0 2px 8px navy',
          [cardTokens.disabledContainerColor]: '#eee',
          [surfaceTokens.borderRadius]: '20px',
          [surfaceTokens.containerColor]: '#f2ecff',
        },
      },
      createElement(Card, { slotProps: { root: { id: 'inherited-card' } } }, 'Inherited'),
      createElement(
        Card,
        {
          variant: 'elevated',
          dragged: true,
          slotProps: {
            root: {
              id: 'local-card',
              style: { [cardTokens.elevatedDraggedBoxShadow]: 'none', paddingInline: 12 },
            },
          },
        },
        'Local',
      ),
    ),
  );
  const inheritedRoot = html.match(/<div [^>]*id="inherited-card"[^>]*>/)?.[0] ?? '';

  assert.ok(classesOf(inheritedRoot).includes(cardClasses.root));
  assert.doesNotMatch(inheritedRoot, /style=/);

  for (const declaration of [
    '--md-comp-card-hover-box-shadow:0 2px 8px navy',
    '--md-comp-card-disabled-container-color:#eee',
    '--md-comp-card-elevated-dragged-box-shadow:none',
    '--md-comp-surface-border-radius:20px',
    '--md-comp-surface-container-color:#f2ecff',
  ]) {
    assert.equal(html.split(declaration).length - 1, 1);
  }

  assert.match(html, /padding-inline:12px/);
  assert.doesNotMatch(render(), /style=|--md-comp-(?:card|surface)-/);
});
