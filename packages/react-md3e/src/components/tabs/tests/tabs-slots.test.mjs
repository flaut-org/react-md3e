import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-tabs-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'tabs-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./tabs-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Preserve the React/JSX-runtime mode imported before Vite defaulted NODE_ENV.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'A source-only Tabs runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Tabs, tabsClasses, tabsTokens, BaseTabs, registerSlotComponent } = await import(pathToFileURL(runtimePath));
const children = (prefix = 'travel', firstBody = 'Flights panel') => [
  createElement(
    BaseTabs.List,
    { 'key': 'list', 'id': `${prefix}-list`, 'aria-label': 'Travel views' },
    createElement(BaseTabs.Tab, { key: 'flights', id: `${prefix}-flights`, value: 'flights' }, 'Flights'),
    createElement(BaseTabs.Tab, { key: 'hotels', id: `${prefix}-hotels`, value: 'hotels' }, 'Hotels'),
  ),
  createElement(BaseTabs.Panel, { key: 'flights-panel', value: 'flights', keepMounted: true }, firstBody),
  createElement(BaseTabs.Panel, { key: 'hotels-panel', value: 'hotels', keepMounted: true }, 'Hotels panel'),
];
const render = (props = {}, content = children()) =>
  renderToStaticMarkup(createElement(Tabs, { defaultValue: 'flights', ...props }, content));
const rootTag = (html) => html.match(/<(?:div|section)\b[^>]*data-md3-tabs=""[^>]*>/)?.[0];
const tagById = (html, id) => html.match(new RegExp(`<[^>]*id="${id}"[^>]*>`))?.[0];

test('TS-G1/L1/S1 default root preserves one grouping wrapper, child order and Base UI initial selection', () => {
  const html = render();

  assert.match(html, /^<div /);
  assert.equal((html.match(/data-md3-tabs=""/g) ?? []).length, 1);
  assert.match(rootTag(html), /data-variant="primary"/);
  assert.match(rootTag(html), /data-orientation="horizontal"/);
  assert.match(rootTag(html), new RegExp(`class="[^"]*\\b${tabsClasses.root}\\b`));
  assert.match(rootTag(html), new RegExp(`class="[^"]*\\b${tabsClasses.primary}\\b`));
  assert.doesNotMatch(rootTag(html), new RegExp(`\\b${tabsClasses.secondary}\\b`));
  assert.match(html, /<span hidden=""><\/span><div[^>]*id="travel-list"/);
  assert.match(tagById(html, 'travel-flights'), /role="tab"/);
  assert.match(tagById(html, 'travel-flights'), /aria-selected="true"/);
  assert.match(tagById(html, 'travel-hotels'), /aria-selected="false"/);
  assert.ok(html.indexOf('Flights') < html.indexOf('Hotels'));
  assert.ok(html.indexOf('Travel views') < html.indexOf('Flights panel'));
  assert.match(html, /role="tabpanel"/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('TS-S1/V1/X1 root callback receives normalized configuration once and keeps native props nested', () => {
  const seen = [];
  const html = render({
    variant: 'secondary',
    value: null,
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: (state) => {
        seen.push(state);

        return {
          'id': 'travel-scope',
          'className': 'consumer-tabs',
          'style': { padding: 12 },
          'dir': 'rtl',
          'aria-label': 'Travel scope',
          'data-variant': 'wrong',
          'data-orientation': 'vertical',
          'data-md3-tabs': 'wrong',
        };
      },
    },
  });
  const root = rootTag(html);

  assert.equal(seen.length, 1);
  assert.equal(seen[0].variant, 'secondary');
  assert.equal(seen[0].orientation, 'horizontal');
  assert.equal(seen[0].value, null);
  assert.equal(seen[0].defaultValue, 'flights');
  assert.match(root, /id="travel-scope"/);
  assert.match(root, /class="[^"]*consumer-tabs[^"]*"/);
  assert.ok(root.match(/class="([^"]+)"/)[1].split(/\s+/).length > 1);
  assert.match(root, /style="padding:12px"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /aria-label="Travel scope"/);
  assert.match(root, /data-variant="secondary"/);
  assert.match(root, /data-orientation="horizontal"/);
  assert.match(tagById(html, 'travel-flights'), /aria-selected="false"/);
  assert.match(tagById(html, 'travel-hotels'), /aria-selected="false"/);
  assert.doesNotMatch(html, /ignored-top|wrong|ownerState=|slotProps=|slots=/);
});

test('TS-I1/X1 forwarding and registered root replacements retain native handlers and child composition', () => {
  const events = [];
  const received = [];
  const ref = () => {};
  const keyDown = (event) => events.push(event);
  const ForwardingRoot = (props) => {
    received.push(props);

    return createElement('section', { ...props, 'data-forwarding-root': '' });
  };

  function OwnRoot({ children: content, slotProps }) {
    received.push(slotProps.root);

    return createElement('section', { ...slotProps.root, 'data-own-root': '' }, content);
  }

  registerSlotComponent(OwnRoot);

  for (const root of [ForwardingRoot, OwnRoot]) {
    const html = render({
      slots: { root },
      slotProps: { root: { 'ref': ref, 'onKeyDown': keyDown, 'data-native-decoration': 'kept' } },
    });
    const native = received.at(-1);
    const event = new Event('keydown');

    native.onKeyDown(event);
    assert.match(html, /^<section /);
    assert.match(rootTag(html), /data-native-decoration="kept"/);
    assert.ok(native.className.split(/\s+/).includes(tabsClasses.root));
    assert.ok(native.className.split(/\s+/).includes(tabsClasses.primary));
    assert.equal((html.match(/role="tablist"/g) ?? []).length, 1);
    assert.match(tagById(html, 'travel-flights'), /aria-selected="true"/);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  }

  assert.equal(events.length, 2);
});

test('TABS-CSS-02/04/07 literal classes and tokens reach the native root with local overrides intact', () => {
  for (const variant of ['primary', 'secondary']) {
    const html = render({
      variant,
      slots: { root: 'section' },
      slotProps: {
        root: {
          className: 'consumer-tabs',
          style: { [tabsTokens.indicatorHeight]: '5px', [tabsTokens.activeColor]: 'rebeccapurple', minInlineSize: 17 },
        },
      },
    });
    const root = rootTag(html);
    const classes = root.match(/class="([^"]+)"/)[1].split(/\s+/);

    assert.match(html, /^<section /);
    assert.ok(classes.includes(tabsClasses.root));
    assert.ok(classes.includes(tabsClasses[variant]));
    assert.ok(classes.includes('consumer-tabs'));
    assert.ok(!classes.includes(tabsClasses[variant === 'primary' ? 'secondary' : 'primary']));
    assert.match(root, new RegExp(`${tabsTokens.indicatorHeight}:5px`));
    assert.match(root, new RegExp(`${tabsTokens.activeColor}:rebeccapurple`));
    assert.match(root, /min-inline-size:17px/);
    assert.doesNotMatch(root, /role="tablist"/);
    assert.equal((html.match(/data-md3-tabs=""/g) ?? []).length, 1);
  }
});

test('TS-S1/X1 nested roots retain independent controlled selection and presentation', () => {
  const inner = createElement(Tabs, { value: 'hotels', variant: 'secondary' }, children('inner'));
  const html = render({ value: 'flights', variant: 'primary' }, children('outer', inner));

  assert.equal((html.match(/data-md3-tabs=""/g) ?? []).length, 2);
  assert.match(tagById(html, 'outer-flights'), /aria-selected="true"/);
  assert.match(tagById(html, 'outer-hotels'), /aria-selected="false"/);
  assert.match(tagById(html, 'inner-flights'), /aria-selected="false"/);
  assert.match(tagById(html, 'inner-hotels'), /aria-selected="true"/);
  assert.match(html, /data-variant="primary"/);
  assert.match(html, /data-variant="secondary"/);
});

test('TS-I1/S1 explicit native direction/ref reach the primitive and selection callbacks retain cancellation', () => {
  const calls = [];
  const rootRef = () => calls.push('attached');
  const nativeKey = (event) => calls.push(event.type);
  let captured;
  let direction;

  function Probe() {
    const tree = Tabs({
      value: 'flights',
      onChange: (event, next) => {
        calls.push(next);

        if (next === 'hotels') {
          return false;
        }

        if (next === 'flights') {
          event.preventDefault();
        }

        return undefined;
      },
      slotProps: { root: { ref: rootRef, onKeyDown: nativeKey, dir: 'rtl' } },
    });

    direction = tree.props.direction;
    captured = tree.props.children;

    return tree;
  }

  renderToStaticMarkup(createElement(Probe));

  assert.equal(direction, 'rtl');
  assert.equal(captured.props.dir, 'rtl');
  assert.equal(captured.props.ref, rootRef);
  captured.props.onKeyDown(new Event('keydown'));

  let cancelled = 0;
  const cancel = () => {
    cancelled += 1;
  };

  for (const next of ['hotels', 'flights', null]) {
    captured.props.onValueChange(next, {
      event: new Event('selection', { cancelable: true }),
      cancel,
    });
  }

  assert.equal(cancelled, 2);
  assert.deepEqual(calls, ['keydown', 'hotels', 'flights', null]);
});
