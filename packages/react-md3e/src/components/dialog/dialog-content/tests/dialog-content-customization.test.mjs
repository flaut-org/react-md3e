import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Substitute only extracted class strings. Real source slots/ref/event composition execute;
// this does not establish extracted CSS, browser geometry, hydration or RSC graph correctness.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-dialog-content-customization-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'dialog-content-customization-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0dialog-content-customization-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0dialog-content-customization-style:')) {
          const content = readFileSync(id.slice('\0dialog-content-customization-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./dialog-content-customization.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source DialogContent runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  DialogContent,
  dialogContentClasses,
  dialogContentTokens,
  createSlotElement,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const render = (props = {}) => renderToStaticMarkup(createElement(DialogContent, props));
const rootClasses = (html) => html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

function nativeRoot(props) {
  let element = DialogContent(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
}

test('DC-CSS-01/02/07 default root stays one passive native body with normalized finite divider state', () => {
  for (const dividers of [undefined, false, true]) {
    const html = render({ children: 'Journey details', dividers });
    const classes = rootClasses(html);

    assert.match(html, /^<div\b/);
    assert.equal((html.match(/<div\b/g) ?? []).length, 1);
    assert.ok(classes.includes(dialogContentClasses.root));
    assert.ok(classes.includes('source-dialogContent'));
    assert.equal(classes.includes(dialogContentClasses.dividers), dividers === true);
    assert.match(html, /data-md3-dialog-content=""/);
    assert.match(html, new RegExp(`data-dividers="${dividers === true}"`));
    assert.match(html, />Journey details<\/div>$/);
    assert.doesNotMatch(html, /role=|tabindex=|style=|--md-comp-|ownerState=|slotProps=|slots=/);
  }
});

test('DC-CSS-01/02/06 native and forwarding replacements preserve exact children, callbacks and protected markers', () => {
  function Root(props) {
    return createElement('section', { ...props, 'data-forwarded-root': '' });
  }

  for (const root of ['section', Root]) {
    const states = [];
    const children = [
      createElement('h3', { key: 'heading' }, 'Conditions'),
      createElement('p', { key: 'body' }, 'Details'),
    ];
    const html = render({
      children,
      dividers: true,
      slots: { root },
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'conditions',
            'className': 'consumer-content',
            'dir': 'rtl',
            'aria-label': 'Journey conditions',
            'data-md3-dialog-content': 'wrong',
            'data-dividers': 'wrong',
          };
        },
      },
    });
    const classes = rootClasses(html);

    assert.equal(states.length, 1);
    assert.equal(states[0].children, children);
    assert.equal(states[0].dividers, true);
    assert.match(html, /^<section\b/);
    assert.equal((html.match(/<section\b/g) ?? []).length, 1);
    assert.ok(classes.includes(dialogContentClasses.root));
    assert.ok(classes.includes(dialogContentClasses.dividers));
    assert.ok(classes.includes('source-dialogContent'));
    assert.ok(classes.includes('consumer-content'));
    assert.match(html, /id="conditions"/);
    assert.match(html, /dir="rtl"/);
    assert.match(html, /aria-label="Journey conditions"/);
    assert.match(html, /data-md3-dialog-content=""/);
    assert.match(html, /data-dividers="true"/);
    assert.match(html, /><h3>Conditions<\/h3><p>Details<\/p><\/section>$/);
    assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
  }
});

test('DC-CSS-01/02 registered own-only replacements receive stable classes on the actual native root', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const html = render({
    children: 'Registered body',
    dividers: true,
    slots: { root: OwnRoot },
    slotProps: { root: { id: 'registered-body', className: 'consumer-content' } },
  });
  const classes = rootClasses(html);

  assert.match(html, /^<article\b/);
  assert.equal((html.match(/<article\b/g) ?? []).length, 1);
  assert.ok(classes.includes(dialogContentClasses.root));
  assert.ok(classes.includes(dialogContentClasses.dividers));
  assert.ok(classes.includes('source-dialogContent'));
  assert.ok(classes.includes('consumer-content'));
  assert.match(html, /id="registered-body"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /data-md3-dialog-content=""/);
  assert.match(html, />Registered body<\/article>$/);
});

test('DC-CSS-04/07 root token styles forward while ancestor declarations are neither copied nor defaulted', () => {
  const html = render({
    children: 'Customized body',
    dividers: true,
    slotProps: {
      root: {
        style: {
          [dialogContentTokens.paddingBlockStart]: '20px',
          [dialogContentTokens.paddingBlockEnd]: '22px',
          [dialogContentTokens.fontSize]: '18px',
          [dialogContentTokens.dividerWidth]: '2px',
          color: 'rebeccapurple',
        },
      },
    },
  });

  assert.match(html, /--md-comp-dialog-content-padding-block-start:20px/);
  assert.match(html, /--md-comp-dialog-content-padding-block-end:22px/);
  assert.match(html, /--md-comp-dialog-content-font-size:18px/);
  assert.match(html, /--md-comp-dialog-content-divider-width:2px/);
  assert.match(html, /color:rebeccapurple/);

  const nested = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [dialogContentTokens.paddingBlockStart]: '20px', [dialogContentTokens.fontSize]: '18px' } },
      createElement(DialogContent, { dividers: true }, 'Inherited body'),
    ),
  );

  assert.equal((nested.match(/--md-comp-dialog-content-padding-block-start:/g) ?? []).length, 1);
  assert.equal((nested.match(/--md-comp-dialog-content-font-size:/g) ?? []).length, 1);
  assert.equal((nested.match(/style=/g) ?? []).length, 1);
  assert.doesNotMatch(nested, /--_dialog-content|--_md3e-context/);
});

test('DC-CSS-01/06 source parent composition retains native classes, handlers and both React19 ref cleanups', () => {
  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(DialogContent, {
      children: 'Composed body',
      dividers: true,
      slots: { root: (props) => createElement('article', props) },
      slotProps: {
        root: () => ({
          className: 'consumer-content',
          ref: () => () => cleanups.push('consumer'),
          onScroll: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-body',
      className: 'parent-content',
      ref: () => () => cleanups.push('parent'),
      onScroll: () => calls.push('parent'),
    },
  );
  const root = nativeRoot(composed.props);

  assert.deepEqual(calls, []);
  assert.deepEqual(cleanups, []);

  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onScroll(new Event('scroll'));
  cleanup();
  assert.equal(root.type, 'article');
  assert.equal(root.props.id, 'composed-body');
  assert.equal(root.props.children, 'Composed body');
  assert.equal(root.props['data-dividers'], true);
  assert.ok(root.props.className.split(' ').includes(dialogContentClasses.root));
  assert.ok(root.props.className.split(' ').includes(dialogContentClasses.dividers));
  assert.match(root.props.className, /consumer-content/);
  assert.match(root.props.className, /parent-content/);
  assert.deepEqual(calls, ['consumer', 'parent']);
  assert.deepEqual(cleanups, ['consumer', 'parent']);

  const passive = renderToStaticMarkup(createSlotElement(DialogContent, { id: 'passive-body' }, 'Passive body'));

  assert.match(passive, /id="passive-body"/);
  assert.ok(rootClasses(passive).includes(dialogContentClasses.root));
  assert.match(passive, />Passive body<\/div>$/);
});
