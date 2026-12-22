import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Current source SSR without shared dist writes. Private class stubs establish native composition,
// not CSS extraction, computed token behavior, mounted events/refs or a built RSC import graph.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-card-content-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'card-content-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0card-content-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0card-content-style:')) {
          const content = readFileSync(id.slice('\0card-content-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./card-content-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source CardContent runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  CardContent,
  cardContentClasses,
  cardContentTokens,
  createSlotElement,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const render = (props = {}) => renderToStaticMarkup(createElement(CardContent, props, 'Card body'));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

function nativeRoot(props) {
  let element = CardContent(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
}

test('CC-S01/03 default CardContent remains one passive native content wrapper', () => {
  const html = render();

  assert.match(html, /^<div class="[^"]+" data-md3-card-content="">Card body<\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.ok(classesOf(html).includes(cardContentClasses.root));
  assert.equal(classesOf(html).length, 2, 'The actual root merges private and stable classes.');
  assert.doesNotMatch(html, /role=|tabindex=|ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('CC-S02/04/05 root callbacks receive current children once and preserve native styling and protected selectors', () => {
  const states = [];
  const children = [createElement('h2', { key: 'heading' }, 'Journey'), createElement('p', { key: 'body' }, 'Details')];
  const html = renderToStaticMarkup(
    createElement(CardContent, {
      children,
      slots: { root: 'section' },
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'journey-body',
            'dir': 'rtl',
            'className': 'consumer-class',
            'style': { paddingInline: 20 },
            'aria-label': 'Journey details',
            'data-owner-has-content': state.children !== undefined,
            'data-md3-card-content': 'incorrect',
          };
        },
      },
    }),
  );

  assert.equal(states.length, 1);
  assert.equal(states[0].children, children);
  assert.match(html, /^<section /);
  assert.match(html, /id="journey-body"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-class[^"]*"/);
  assert.ok(classesOf(html).includes(cardContentClasses.root));
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-class');
  assert.match(html, /style="padding-inline:20px"/);
  assert.match(html, /aria-label="Journey details"/);
  assert.match(html, /data-owner-has-content="true"/);
  assert.match(html, /data-md3-card-content=""/);
  assert.match(html, /<h2>Journey<\/h2><p>Details<\/p><\/section>$/);
  assert.doesNotMatch(html, /incorrect|ownerState=|slotProps=|slots=/);

  const absent = [];

  CardContent({
    slotProps: {
      root: (state) => {
        absent.push(state);

        return {};
      },
    },
  });
  assert.deepEqual(absent, [{ children: undefined }]);
});

test('CC-S06 native handlers and React 19 callback-ref cleanup reach the forwarding root', () => {
  const calls = [];
  const cleanups = [];
  const ref = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const onClick = (event) => calls.push(event);
  const root = nativeRoot({
    children: 'Interactive child content',
    slots: { root: (props) => createElement('article', { ...props, 'data-forwarded': '' }) },
    slotProps: { root: { ref, onClick } },
  });
  const node = { nodeType: 1 };
  const event = new Event('click');
  const cleanup = root.props.ref(node);

  root.props.onClick(event);
  cleanup();
  assert.equal(root.type, 'article');
  assert.equal(root.props.ref, ref);
  assert.ok(root.props.className.split(/\s+/).includes(cardContentClasses.root));
  assert.deepEqual(calls, [node, event]);
  assert.deepEqual(cleanups, [node]);
  assert.equal(root.props.children, 'Interactive child content');
});

test('CC-S07 registered own-only roots and CardContent composition retain native props and both refs', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const custom = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'custom-content' } } });

  assert.match(custom, /^<article /);
  assert.match(custom, /id="custom-content"/);
  assert.match(custom, /data-md3-card-content=""/);
  assert.match(custom, /data-own-root=""/);
  assert.ok(classesOf(custom).includes(cardContentClasses.root));
  assert.match(custom, />Card body<\/article>$/);

  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(CardContent, {
      children: 'Composed content',
      slotProps: {
        root: () => ({
          className: 'consumer-class',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-content',
      className: 'primitive-class',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const root = nativeRoot(composed.props);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onClick(new Event('click'));
  cleanup();
  assert.equal(root.props.id, 'composed-content');
  assert.match(root.props.className, /consumer-class/);
  assert.match(root.props.className, /primitive-class/);
  assert.ok(root.props.className.split(/\s+/).includes(cardContentClasses.root));
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
  assert.equal(root.props.children, 'Composed content');

  const passive = renderToStaticMarkup(createSlotElement(CardContent, { id: 'passive-content' }, 'Passive content'));

  assert.match(passive, /id="passive-content"/);
  assert.ok(classesOf(passive).includes(cardContentClasses.root));
  assert.match(passive, />Passive content<\/div>$/);
});

test('CC-CSS-003/009 native and forwarding replacements retain one stable body root without extra semantics', () => {
  function ForwardRoot(props) {
    return createElement('article', { ...props, 'data-forwarded-root': '' });
  }

  for (const root of ['section', ForwardRoot]) {
    const html = render({
      slots: { root },
      slotProps: { root: { 'id': 'replacement', 'className': 'consumer-body', 'aria-label': 'Details' } },
    });

    assert.match(html, /^<(?:section|article) /);
    assert.equal((html.match(/<(?:section|article)\b/g) ?? []).length, 1);
    assert.ok(classesOf(html).includes(cardContentClasses.root));
    assert.ok(classesOf(html).includes('consumer-body'));
    assert.equal(classesOf(html).length, 3);
    assert.match(html, /id="replacement"/);
    assert.match(html, /aria-label="Details"/);
    assert.match(html, /data-md3-card-content=""/);
    assert.match(html, />Card body<\/(?:section|article)>$/);
    assert.doesNotMatch(html, /<div\b|role=|tabindex=|ownerState=|slotProps=|slots=/);
  }
});

test('CC-CSS-005/006 public token styles remain on intended native/ancestor scopes without injected defaults', () => {
  const nested = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [cardContentTokens.paddingBlock]: '11px', [cardContentTokens.paddingInline]: '23px' } },
      createElement(CardContent, { children: 'Inherited body' }),
      createElement(CardContent, {
        children: 'Local body',
        slots: { root: 'article' },
        slotProps: {
          root: {
            dir: 'rtl',
            style: { [cardContentTokens.paddingBlock]: '7px 13px', paddingInline: 5 },
          },
        },
      }),
    ),
  );

  assert.equal((nested.match(/--md-comp-card-content-padding-block:/g) ?? []).length, 2);
  assert.equal((nested.match(/--md-comp-card-content-padding-inline:/g) ?? []).length, 1);
  assert.match(nested, /<div class="[^"]*md3e-CardContent-root[^"]*" data-md3-card-content="">Inherited body<\/div>/);
  assert.match(nested, /<article[^>]*dir="rtl"/);
  assert.match(nested, /--md-comp-card-content-padding-block:7px 13px;padding-inline:5px/);
  assert.doesNotMatch(render(), /style=|--md-comp-card-content-/);
});
