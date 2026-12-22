import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-fab-menu-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'fab-menu-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./fab-menu-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: {
      external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/],
    },
  },
});

// Vite's build default must not mix production JSX runtime with already-imported development React.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'A source-only FabMenu runtime must be available.');

// Resolve bare externals before writing outside node_modules' ancestor tree.
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  FabMenu,
  FabMenuItem,
  fabMenuClasses,
  fabMenuTokens,
  fabMenuItems,
  indexFabMenuItems,
  resolveFabMenuSlots,
  registerSlotComponent,
} = await import(pathToFileURL(runtimePath));
const children = () => [
  createElement(FabMenuItem, { key: 'document' }, 'Document'),
  createElement(FabMenuItem, { key: 'folder' }, 'Folder'),
];
const render = (props = {}) =>
  renderToStaticMarkup(createElement(FabMenu, { label: 'Create', icon: '+', children: children(), ...props }));
const state = (extra = {}) => ({
  children: children(),
  icon: '+',
  label: 'Create',
  closeLabel: 'Close menu',
  color: 'primary',
  size: 'regular',
  lowered: false,
  disabled: false,
  open: false,
  itemCount: 2,
  ...extra,
});

test('FM-S02/04/06 default FabMenu retains its named safe toggle and original native icon topology', () => {
  const errors = [];
  const runtimeConsole = globalThis.console;
  const originalError = runtimeConsole.error;
  let html;

  try {
    runtimeConsole.error = (...args) => errors.push(args);
    html = render();
  } finally {
    runtimeConsole.error = originalError;
  }

  assert.deepEqual(errors, []);
  assert.match(html, /^<div[^>]*data-md3-fab-menu=""/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.match(html, /type="button"/);
  assert.match(html, /aria-label="Create"/);
  assert.match(html, /aria-haspopup="menu"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /data-fab-size="regular"/);
  assert.match(html, /data-fab-menu-icon="action">\+<\/span>/);
  assert.match(html, /<svg[^>]*data-fab-menu-icon="close"[^>]*aria-hidden="true"/);
  assert.doesNotMatch(html, /role="menu"|ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
  assert.throws(() => render({ children: [createElement(FabMenuItem, { key: 'only' }, 'Only')] }), /two to six/);
});

test('FM-S04/05/07 native slot callbacks resolve once with accepted normalized state and protected identities', () => {
  const seen = [];
  const part = (name, props) => (owner) => {
    seen.push([name, owner]);

    return props;
  };
  const html = render({
    defaultOpen: true,
    disabled: true,
    size: 'medium',
    color: 'secondary',
    slots: { root: 'section' },
    slotProps: {
      root: part('root', {
        'id': 'scope',
        'dir': 'rtl',
        'className': 'consumer-root',
        'data-open': true,
        'data-fab-size': 'incorrect',
      }),
      fab: part('fab', {
        'id': 'toggle-id',
        'className': 'consumer-toggle',
        'aria-label': 'incorrect',
        'aria-controls': 'incorrect',
        'aria-expanded': true,
        'type': 'submit',
        'disableRipple': true,
      }),
      icons: part('icons', { 'data-icon-root': '', 'tabIndex': 0 }),
      icon: part('icon', { 'data-icon-part': '', 'tabIndex': 0 }),
      openIcon: part('openIcon', { 'className': 'consumer-close', 'aria-hidden': false, 'tabIndex': 0 }),
      portal: part('portal', { 'data-portal': '' }),
      backdrop: part('backdrop', { 'data-backdrop': '' }),
      positioner: part('positioner', { 'data-positioner': '' }),
      actions: part('actions', { 'data-actions': '' }),
      paper: part('paper', { 'data-paper': '' }),
      list: part('list', { 'data-list': '' }),
    },
  });

  assert.equal(seen.length, 11);
  assert.equal(new Set(seen.map(([, owner]) => owner)).size, 1);
  assert.equal(seen[0][1].open, false);
  assert.equal(seen[0][1].disabled, true);
  assert.equal(seen[0][1].itemCount, 2);
  assert.equal(seen[0][1].size, 'medium');
  assert.match(html, /^<section[^>]*id="scope"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /data-open="false"/);
  assert.match(html, /data-fab-size="medium"/);
  assert.match(html, /id="toggle-id"/);
  assert.match(html, /aria-label="Create"/);
  assert.match(html, /type="button"/);
  assert.match(html, /data-ripple="disabled"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.match(html, /class="[^"]*consumer-toggle[^"]*"/);
  assert.match(html, /class="(?=[^"]*\bmd3e-FabMenu-openIcon\b)(?=[^"]*\bconsumer-close\b)[^"]*"/);
  assert.doesNotMatch(html, /incorrect|aria-hidden="false"|type="submit"/);
});

test('FM-S02/07 popup aliases retain legacy Menu state and compose refs, handlers and presentation', () => {
  const calls = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => calls.push([name, 'cleanup']);
  };
  const OwnerRoot = (props) => createElement('div', props);
  const selected = resolveFabMenuSlots(
    { actions: OwnerRoot, paper: OwnerRoot, list: OwnerRoot },
    {
      actions: {
        id: 'actions-id',
        className: 'actions',
        style: { padding: 2 },
        onClick: () => calls.push('actions'),
        ref: ref('actions-ref'),
      },
      paper: { className: 'paper', onClick: () => calls.push('paper'), ref: ref('paper-ref') },
      list: {
        id: 'list-id',
        className: 'list',
        style: { padding: 4 },
        onClick: () => calls.push('list'),
        ref: ref('list-ref'),
      },
    },
    state(),
    {
      slotProps: {
        paper: (menuState) => {
          calls.push(['legacy-state', menuState]);

          return { className: 'legacy', ref: ref('legacy-ref'), onClick: () => calls.push('legacy') };
        },
      },
    },
  );
  const menuState = { open: true, density: 0 };
  const props = selected.menuSlotProps.paper(menuState);
  const node = { nodeType: 1 };
  const cleanup = props.ref(node);

  assert.equal(selected.menuSlots.paper, OwnerRoot);
  assert.equal(props.id, 'list-id');
  assert.deepEqual(props.style, { padding: 4 });
  assert.deepEqual(
    props.className.split(/\s+/).sort(),
    ['actions', 'legacy', 'list', 'paper', fabMenuClasses.actions, fabMenuClasses.paper, fabMenuClasses.list].sort(),
  );
  assert.equal(calls[0][1], menuState);
  props.onClick(new Event('click'));
  cleanup();
  assert.deepEqual(
    calls.filter((call) => typeof call === 'string'),
    ['list', 'paper', 'actions', 'legacy'],
  );
  assert.equal(calls.filter((call) => Array.isArray(call) && call[1] === node).length, 4);
  assert.equal(calls.filter((call) => Array.isArray(call) && call[1] === 'cleanup').length, 4);
  assert.throws(() => resolveFabMenuSlots({ actions: 'section', paper: 'div' }, {}, state(), {}), /share one popup/);
});

test('FabMenu enforces the six-action limit and rejects text and numbers in nested fragments', () => {
  const actions = ['Form', 'Drawing', 'Spreadsheet', 'Presentation'].map((label) =>
    createElement(FabMenuItem, { key: label }, label),
  );
  const renderMenu = (extra) =>
    render({
      children: createElement(Fragment, null, children(), createElement(Fragment, null, false, actions, null, extra)),
      slotProps: { root: ({ itemCount }) => ({ 'data-count': itemCount }) },
    });

  assert.match(renderMenu(), /data-count="6"/);
  assert.throws(() => renderMenu(createElement(FabMenuItem, null, 'Note')), RangeError);

  for (const invalid of ['Note', 0]) {
    assert.throws(() => renderMenu(invalid), { name: 'TypeError', message: /FabMenuItem elements/ });
  }
});

test('FM-S03/07 fragment action indices stay native, ordered, keyed and component-owned', () => {
  const seen = [];

  function OwnItem({ children: content, slotProps }) {
    return createElement('div', slotProps.root, content);
  }

  registerSlotComponent(OwnItem);

  const original = createElement(
    OwnItem,
    {
      key: 'original',
      slotProps: {
        root: (owner) => {
          seen.push(owner);

          return { 'data-fab-index': 99, 'title': 'Action' };
        },
      },
    },
    'Document',
  );
  const indexed = indexFabMenuItems([original]);
  const owner = { open: true };
  const props = indexed[0].props.slotProps.root(owner);

  assert.equal(indexed[0].key, 'original');
  assert.equal(props['data-fab-index'], 0);
  assert.equal(props.title, 'Action');
  assert.equal(indexed[0].props.children, 'Document');
  assert.deepEqual(seen, [owner]);
  assert.equal('data-fab-index' in indexed[0].props, false);
  assert.equal(fabMenuItems([original, false, null]).length, 1);
});

test('FM-S02/04/07 registered native roots and icon replacements retain parent contents', () => {
  function OwnScope({ children: content, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-scope': '' }, content);
  }

  registerSlotComponent(OwnScope);

  const html = render({
    slots: { root: OwnScope, icons: 'span', icon: 'i' },
    slotProps: { root: { id: 'own-root' }, icon: { 'data-owned-icon': '' } },
  });

  assert.match(html, /^<article[^>]*id="own-root"/);
  assert.match(html, /data-own-scope=""/);
  assert.match(html, /data-md3-fab-menu=""/);
  assert.match(html, /<i[^>]*data-owned-icon=""[^>]*>\+<\/i>/);
  assert.match(html, /aria-label="Create"/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
});

test('FM-S08 explicit fab IDs and legacy Menu trigger IDs register the actual toggle', () => {
  const legacy = render({
    fabProps: { id: 'legacy-fab-id' },
    menuProps: { slotProps: { trigger: { id: 'registered-menu-id' } } },
  });
  const explicit = render({
    fabProps: { id: 'legacy-fab-id' },
    menuProps: { slotProps: { trigger: { id: 'registered-menu-id' } } },
    slotProps: { fab: { id: 'explicit-fab-id' } },
  });
  const open = render({ open: true, closeLabel: 'Close creation actions' });

  assert.match(legacy, /<button[^>]*id="registered-menu-id"/);
  assert.doesNotMatch(legacy, /id="legacy-fab-id"/);
  assert.match(explicit, /<button[^>]*id="explicit-fab-id"/);
  assert.doesNotMatch(explicit, /id="registered-menu-id"|id="legacy-fab-id"/);
  assert.match(open, /aria-label="Close creation actions"/);
  assert.match(open, /aria-expanded="true"/);
  assert.match(open, /data-open="true"/);
});

test('FM-CSS-05/06 native and replacement slots preserve semantic classes, accepted state and token decoration', () => {
  function ForwardingRoot(props) {
    return createElement('section', props);
  }

  function ForwardingFab(props) {
    return createElement('button', props);
  }

  function OwnRoot({ children: content, slotProps }) {
    return createElement('article', slotProps.root, content);
  }

  function OwnFab({ children: content, slotProps }) {
    return createElement('button', slotProps.root, content);
  }

  registerSlotComponent(OwnRoot);
  registerSlotComponent(OwnFab);

  const sizes = {
    regular: fabMenuClasses.sizeRegular,
    medium: fabMenuClasses.sizeMedium,
    large: fabMenuClasses.sizeLarge,
  };
  const colors = {
    primary: fabMenuClasses.colorPrimary,
    secondary: fabMenuClasses.colorSecondary,
    tertiary: fabMenuClasses.colorTertiary,
  };

  for (const [size, sizeClass] of Object.entries(sizes)) {
    for (const [color, colorClass] of Object.entries(colors)) {
      for (const configuration of [
        { open: false },
        { open: true, lowered: true, slots: { root: ForwardingRoot, fab: ForwardingFab, icon: 'i' } },
        { open: true, disabled: true, slots: { root: OwnRoot, fab: OwnFab } },
      ]) {
        const effectiveOpen = configuration.open && !configuration.disabled;
        const html = render({
          ...configuration,
          size,
          color,
          slotProps: {
            root: { className: 'consumer-scope', style: { [fabMenuTokens.reservedSize]: '72px' } },
            fab: { className: 'consumer-toggle', style: { [fabMenuTokens.openIconSize]: '23px' } },
            icons: { className: 'consumer-icons' },
            icon: { className: 'consumer-icon' },
            openIcon: { className: 'consumer-close' },
          },
        });
        const root = html.match(/^<(div|section|article)\b[^>]*>/)?.[0] ?? '';
        const toggle = html.match(/<button\b[^>]*>/)?.[0] ?? '';

        for (const [target, part, consumer] of [
          [root, fabMenuClasses.root, 'consumer-scope'],
          [toggle, fabMenuClasses.fab, 'consumer-toggle'],
        ]) {
          const classes = target.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

          for (const expected of [part, consumer, sizeClass, colorClass, fabMenuClasses.itemCount2]) {
            assert.ok(classes.includes(expected), `Missing native ${part} class ${expected}.`);
          }

          assert.equal(Object.values(sizes).filter((name) => classes.includes(name)).length, 1);
          assert.equal(Object.values(colors).filter((name) => classes.includes(name)).length, 1);
          assert.equal(classes.includes(fabMenuClasses.open), effectiveOpen);
          assert.equal(classes.includes(fabMenuClasses.closed), !effectiveOpen);
          assert.equal(classes.includes(fabMenuClasses.lowered), configuration.lowered ?? false);
          assert.equal(classes.includes(fabMenuClasses.disabled), configuration.disabled ?? false);
        }

        assert.match(root, /--md-comp-fab-menu-reserved-size:72px/);
        assert.match(toggle, /--md-comp-fab-menu-open-icon-size:23px/);
        assert.match(toggle, /type="button"/);
        assert.ok(toggle.includes(`aria-expanded="${effectiveOpen}"`));
        assert.ok(toggle.includes(`aria-label="${effectiveOpen ? 'Close menu' : 'Create'}"`));
        assert.match(html, /class="(?=[^"]*\bmd3e-FabMenu-icons\b)(?=[^"]*\bconsumer-icons\b)[^"]*"/);
        assert.match(html, /class="(?=[^"]*\bmd3e-FabMenu-icon\b)(?=[^"]*\bconsumer-icon\b)[^"]*"/);
        assert.match(html, /class="(?=[^"]*\bmd3e-FabMenu-openIcon\b)(?=[^"]*\bconsumer-close\b)[^"]*"/);
        assert.equal((html.match(/<button\b/g) ?? []).length, 1);
        assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|--_md3e-context-/);
      }
    }
  }

  for (let count = 2; count <= 6; count += 1) {
    const html = render({
      children: Array.from({ length: count }, (_, index) =>
        createElement(FabMenuItem, { key: index }, `Action ${index}`),
      ),
    });

    assert.match(html, new RegExp(`md3e-FabMenu-itemCount${count}(?: |")`));
  }

  assert.doesNotMatch(render(), /style=/, 'The library does not write component-token defaults inline.');
});

test('FM-CSS-05/07 deferred Menu native parts receive stable aliases without creating a backdrop', () => {
  const selected = resolveFabMenuSlots(undefined, undefined, state(), undefined);

  assert.equal(selected.menuSlotProps.backdrop, undefined, 'An unrequested backdrop remains absent.');

  const decorated = resolveFabMenuSlots(
    { portal: 'section', backdrop: 'aside', positioner: 'section', list: 'section' },
    {
      portal: { className: 'consumer-portal' },
      backdrop: { className: 'consumer-backdrop' },
      positioner: { className: 'consumer-positioner' },
      list: { className: 'consumer-popup', style: { [fabMenuTokens.actionsGap]: '9px' } },
    },
    state(),
    { slotProps: { root: { className: 'legacy-portal' }, paper: { className: 'legacy-popup' } } },
  );
  const menuState = { open: true, density: 0 };
  const nativeParts = [
    ['root', [fabMenuClasses.portal, 'consumer-portal', 'legacy-portal']],
    ['backdrop', [fabMenuClasses.backdrop, 'consumer-backdrop']],
    ['positioner', [fabMenuClasses.positioner, 'consumer-positioner']],
    ['paper', [fabMenuClasses.actions, fabMenuClasses.paper, fabMenuClasses.list, 'consumer-popup', 'legacy-popup']],
  ];

  for (const [part, expected] of nativeParts) {
    const value = decorated.menuSlotProps[part];
    const props = typeof value === 'function' ? value(menuState) : value;
    const html = renderToStaticMarkup(createElement(decorated.menuSlots[part], props));
    const classes = html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

    for (const name of expected) {
      assert.ok(classes.includes(name), `Missing native Menu ${part} class ${name}.`);
    }

    if (part === 'paper') {
      assert.match(html, /--md-comp-fab-menu-actions-gap:9px/);
    }
  }
});
