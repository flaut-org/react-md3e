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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-tab-list-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'tab-list-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./tab-list-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source-only TabList runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { TabList, BaseTabs, registerSlotComponent, tabListClasses, tabListTokens } = await import(
  pathToFileURL(runtimePath)
);
const tabs = () => [
  createElement(BaseTabs.Tab, { key: 'flights', value: 'flights' }, 'Flights'),
  createElement(BaseTabs.Tab, { key: 'hotels', value: 'hotels' }, 'Hotels'),
];
const render = (props = {}, value = 'flights') =>
  renderToStaticMarkup(
    createElement(
      BaseTabs.Root,
      { value },
      createElement(TabList, { slotProps: { root: { 'aria-label': 'Travel views' } }, ...props }, tabs()),
    ),
  );
const listTag = (html) => html.match(/<(?:div|section)\b[^>]*data-md3-tab-list=""[^>]*>/)?.[0];
const indicatorTag = (html) => html.match(/<span\b[^>]*data-md3-tab-indicator=""[^>]*>/)?.[0];
const classNames = (tag) => new Set(tag.match(/class="([^"]+)"/)[1].split(/\s+/));

function renderListTree(props) {
  let tree;

  function Probe() {
    tree = TabList(props);

    return null;
  }

  renderToStaticMarkup(createElement(Probe));

  return tree;
}

test('TL-G1/L1 default list retains direct tab order and one initially hidden measured indicator', () => {
  const html = render();

  assert.equal((html.match(/data-md3-tab-list=""/g) ?? []).length, 1);
  assert.match(listTag(html), /role="tablist"/);
  assert.match(listTag(html), /aria-label="Travel views"/);
  assert.match(listTag(html), /data-scrollable="false"/);
  assert.ok(html.indexOf('Flights') < html.indexOf('Hotels'));
  assert.match(html, /role="tab"[^>]*aria-selected="true"/);
  assert.match(html, /role="tab"[^>]*aria-selected="false"/);
  assert.match(html, /<\/button><button/);
  assert.match(html, /<\/button><span[^>]*data-md3-tab-indicator=""/);
  assert.match(indicatorTag(html), /role="presentation"/);
  assert.match(indicatorTag(html), /aria-hidden="true"/);
  assert.match(indicatorTag(html), /hidden=""/);
  assert.deepEqual(
    [tabListClasses.root, tabListClasses.scroller, tabListClasses.list].map((name) =>
      classNames(listTag(html)).has(name),
    ),
    [true, true, true],
  );
  assert.equal(classNames(listTag(html)).has(tabListClasses.scrollable), false);
  assert.ok(classNames(indicatorTag(html)).has(tabListClasses.indicator));
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('TL-S1/I1 root scroller and list aliases resolve once with configuration and retain native precedence', () => {
  const seen = [];
  const slot = (name, props) => (state) => {
    seen.push([name, state]);

    return props;
  };
  const html = render({
    scrollable: true,
    selectionFollowsFocus: true,
    loopFocus: false,
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: slot('root', {
        'id': 'root-id',
        'aria-label': 'Root label',
        'className': 'root-class',
        'style': { padding: 8 },
        'role': 'toolbar',
        'aria-orientation': 'vertical',
        'data-scrollable': 'wrong',
      }),
      scroller: slot('scroller', { id: 'scroller-id', className: 'scroller-class', style: { minWidth: 90 } }),
      list: slot('list', {
        'id': 'list-id',
        'aria-label': 'List label',
        'className': 'list-class',
        'style': { padding: 12 },
      }),
      indicator: (state) => {
        seen.push(['indicator', state]);

        return { 'data-measured': state.activeTabSize !== null };
      },
    },
  });
  const root = listTag(html);

  assert.deepEqual(
    seen.map(([name]) => name),
    ['root', 'scroller', 'list', 'indicator'],
  );
  assert.equal(seen[0][1], seen[1][1]);
  assert.equal(seen[0][1], seen[2][1]);
  assert.equal(seen[0][1].scrollable, true);
  assert.equal(seen[0][1].selectionFollowsFocus, true);
  assert.equal(seen[0][1].loopFocus, false);
  assert.equal(seen[0][1].orientation, 'horizontal');
  assert.equal('value' in seen[0][1], false);
  assert.equal(seen[3][1].activeTabPosition, null);
  assert.equal(seen[3][1].activeTabSize, null);
  assert.match(root, /id="list-id"/);
  assert.match(root, /aria-label="List label"/);

  const classes = classNames(root);

  for (const name of [
    'root-class',
    'scroller-class',
    'list-class',
    ...Object.values(tabListClasses).filter((value) => value !== tabListClasses.indicator),
  ]) {
    assert.ok(classes.has(name));
  }

  assert.ok(classes.size > 3);
  assert.match(root, /padding:12px/);
  assert.match(root, /min-width:90px/);
  assert.match(root, /role="tablist"/);
  assert.match(root, /data-scrollable="true"/);
  assert.doesNotMatch(root, /aria-orientation="vertical"/);
  assert.match(indicatorTag(html), /data-measured="false"/);
  assert.doesNotMatch(html, /ignored-top|wrong|ownerState=|slotProps=|slots=/);
});

test('TL-L1/X1 native and registered list aliases replace the same actual node and preserve child content', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-own-list': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  for (const name of ['root', 'scroller', 'list']) {
    const html = render({
      slots: { [name]: OwnRoot },
      slotProps: { [name]: { 'id': `travel-${name}`, 'aria-label': 'Travel views', 'data-alias': name } },
    });

    assert.equal((html.match(/data-md3-tab-list=""/g) ?? []).length, 1);
    assert.match(listTag(html), /^<section /);
    assert.match(listTag(html), /data-own-list=""/);
    assert.match(listTag(html), new RegExp(`data-alias="${name}"`));
    assert.match(html, /Flights/);
    assert.match(html, /Hotels/);

    for (const key of ['root', 'scroller', 'list']) {
      assert.ok(classNames(listTag(html)).has(tabListClasses[key]));
    }

    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  }

  assert.throws(() => render({ slots: { root: 'section', list: 'div' } }), /aliases of one native element/);
  assert.throws(() => render({ slots: { scroller: 'section', list: 'div' } }), /aliases of one native element/);
  assert.doesNotThrow(() => render({ slots: { root: OwnRoot, scroller: OwnRoot, list: OwnRoot } }));
});

test('TL-I1/X1 alias handlers compose consumer-first and all native refs keep React 19 cleanup', () => {
  const events = [];
  const attached = [];
  const detached = [];
  const ref = (name) => (node) => {
    attached.push([name, node]);

    return () => detached.push(name);
  };
  const tree = renderListTree({
    scrollable: true,
    selectionFollowsFocus: true,
    loopFocus: false,
    slotProps: {
      root: { 'aria-label': 'Travel views', 'onKeyDown': () => events.push('root'), 'ref': ref('root') },
      scroller: { onKeyDown: () => events.push('scroller'), ref: ref('scroller') },
      list: { onKeyDown: () => events.push('list'), ref: ref('list') },
    },
  });
  const node = { id: 'list-node' };
  const cleanup = tree.props.ref(node);

  tree.props.onKeyDown(new Event('keydown'));
  cleanup();
  assert.deepEqual(events, ['list', 'scroller', 'root']);
  assert.deepEqual(attached, [
    ['root', node],
    ['scroller', node],
    ['list', node],
  ]);
  assert.deepEqual(detached, ['root', 'scroller', 'list']);
  assert.equal(tree.type, BaseTabs.List);
  assert.equal(tree.props.activateOnFocus, true);
  assert.equal(tree.props.loopFocus, false);
});

test('TL-M1/V1 measured indicator state refs and geometry survive customization while decorative state stays owned', () => {
  const calls = [];
  const cleanup = [];
  const refs = (name) => (node) => {
    calls.push([name, node]);

    return () => cleanup.push(name);
  };
  let received;
  const tree = renderListTree({
    slotProps: {
      root: { 'aria-label': 'Travel views' },
      indicator: (state) => {
        received = state;

        return {
          'role': 'button',
          'aria-hidden': false,
          'hidden': false,
          'tabIndex': 0,
          'data-md3-tab-indicator': 'wrong',
          'style': { '--active-tab-left': 'wrong', 'color': 'red' },
          'ref': refs('consumer'),
          'onTransitionEnd': () => calls.push('consumer-event'),
        };
      },
    },
  });
  const indicator = tree.props.children[1];
  const position = { left: 120, right: 80, top: 0, bottom: 0 };
  const size = { width: 96, height: 48 };
  const rendered = indicator.props.render(
    {
      className: 'primitive-indicator',
      hidden: true,
      style: { '--active-tab-left': '120px', '--active-tab-width': '96px' },
      ref: refs('primitive'),
      onTransitionEnd: () => calls.push('primitive-event'),
      suppressHydrationWarning: true,
    },
    {
      activeTabPosition: position,
      activeTabSize: size,
      orientation: 'horizontal',
      tabActivationDirection: 'right',
    },
  );
  const node = { id: 'indicator-node' };
  const detach = rendered.props.ref(node);

  rendered.props.onTransitionEnd(new Event('transitionend'));
  detach();
  assert.equal(indicator.type, BaseTabs.Indicator);
  assert.equal(received.activeTabPosition, position);
  assert.equal(received.activeTabSize, size);
  assert.equal(rendered.props.role, 'presentation');
  assert.equal(rendered.props['aria-hidden'], true);
  assert.equal(rendered.props.hidden, true);
  assert.equal(rendered.props.tabIndex, -1);
  assert.equal(rendered.props['data-md3-tab-indicator'], '');
  assert.equal(rendered.props.style['--active-tab-left'], '120px');
  assert.equal(rendered.props.style['--active-tab-width'], '96px');
  assert.equal(rendered.props.style.color, 'red');
  assert.equal(rendered.props.suppressHydrationWarning, true);
  assert.deepEqual(calls, [['primitive', node], ['consumer', node], 'consumer-event', 'primitive-event']);
  assert.deepEqual(cleanup, ['primitive', 'consumer']);
});

test('TL-I1/S1 missing names fail clearly and controlled null selection does not create a floating indicator', () => {
  assert.throws(() => render({ slotProps: {} }), /requires a non-empty aria-label or aria-labelledby/);
  assert.throws(() => render({ 'aria-label': 'Ignored old name', 'slotProps': {} }), /requires a non-empty/);
  assert.throws(() => render({ slotProps: { root: { 'aria-label': '   ' } } }), /requires a non-empty/);

  const labelled = render({ slotProps: { scroller: { 'aria-labelledby': 'travel-heading' } } });
  const empty = render({}, null);

  assert.match(listTag(labelled), /aria-labelledby="travel-heading"/);
  assert.doesNotMatch(empty, /data-md3-tab-indicator=""/);
  assert.equal((empty.match(/aria-selected="false"/g) ?? []).length, 2);
});

test('TL-CSS-01/02 native replacements retain all aliases and direct public token values without extra wrappers', () => {
  const html = render({
    scrollable: true,
    slots: { root: 'section', indicator: 'span' },
    slotProps: {
      root: { 'aria-label': 'Travel views', 'style': { [tabListTokens.containerColor]: '#112233' } },
      list: { style: { [tabListTokens.dividerColor]: '#445566' } },
      indicator: { className: 'local-marker' },
    },
  });
  const root = listTag(html);
  const marker = indicatorTag(html);

  assert.match(root, /^<section /);
  assert.equal((html.match(/<section\b/g) ?? []).length, 1);

  for (const key of ['root', 'scroller', 'list', 'scrollable']) {
    assert.ok(classNames(root).has(tabListClasses[key]));
  }

  assert.match(root, /--md-comp-tab-list-container-color:#112233/);
  assert.match(root, /--md-comp-tab-list-divider-color:#445566/);
  assert.ok(classNames(marker).has(tabListClasses.indicator));
  assert.ok(classNames(marker).has('local-marker'));
  assert.match(html, /<\/button><span[^>]*data-md3-tab-indicator=""/);
});
