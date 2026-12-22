import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-navigation-rail-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
// Source-only anatomy checks deliberately stub compiler markers; they cannot establish actual CSS geometry.
const stylePrefix = '\0navigation-rail-slot-classnames:';
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'navigation-rail-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer?.startsWith(sourceDirectory) && source.endsWith('.styles')) {
          return `${stylePrefix}${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith(stylePrefix)) {
          return [...readFileSync(id.slice(stylePrefix.length), 'utf8').matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./navigation-rail-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source NavigationRail runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  NavigationRail,
  navigationRailClasses,
  navigationRailTokens,
  navigationAnatomyClasses,
  Button,
  navigationPanelDirection,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const namedRoot = { 'aria-label': 'Primary destinations' };
const render = (props = {}) =>
  renderToStaticMarkup(createElement(NavigationRail, { slotProps: { root: namedRoot }, ...props }, 'Destinations'));

function sharedLayout(props) {
  const rail = NavigationRail(props);

  return rail.type(rail.props);
}

function nativeRoot(props) {
  return sharedLayout(props).props.children;
}

test('NR-S01/02/06 standard default retains one named landmark, optional parts and required presentation', () => {
  const html = render({ header: 'Header', footer: 'Footer', alignment: 'end', indicator: 'fullWidth', expanded: true });

  assert.match(html, /^<nav /);
  assert.match(html, /role="navigation"/);
  assert.match(html, /aria-label="Primary destinations"/);
  assert.match(html, /data-md3-navigation="rail"/);
  assert.match(html, /data-variant="standard"/);
  assert.match(html, /data-appearance="expressive"/);
  assert.match(html, /data-expanded="true"/);
  assert.match(html, /data-hide-when-collapsed="false"/);
  assert.match(html, /data-alignment="end"/);
  assert.match(html, /data-indicator="fullWidth"/);
  assert.match(html, /data-md3-navigation-header="">Header<\/div>/);
  assert.match(html, /data-md3-navigation-items="">Destinations<\/div>/);
  assert.match(html, /data-md3-navigation-footer="">Footer<\/div><\/nav>$/);
  assert.equal((html.match(/<nav\b/g) ?? []).length, 1);
  assert.equal((html.match(/<div\b/g) ?? []).length, 3);
  assert.doesNotMatch(render(), /data-md3-navigation-header|data-md3-navigation-footer/);
  assert.doesNotMatch(html, /tabindex=|ownerState=|slots=|slotProps=/);

  for (const part of ['root', 'header', 'items', 'footer']) {
    assert.match(html, new RegExp(`class="[^"]*${navigationRailClasses[part]}[^"]*"`));
  }
});

test('NR-C01/02 resolved presentation classes and authored token styles reach only the existing native root', () => {
  const root = nativeRoot({
    expanded: true,
    hideWhenCollapsed: true,
    alignment: 'center',
    indicator: 'fullWidth',
    slotProps: {
      root: { ...namedRoot, style: { [navigationRailTokens.expandedWidth]: '300px', '--consumer-rail-gap': '9px' } },
    },
  });

  for (const key of [
    'root',
    'standard',
    'expressive',
    'expanded',
    'hideWhenCollapsed',
    'alignmentCenter',
    'indicatorFullWidth',
  ]) {
    assert.ok(root.props.className.split(' ').includes(navigationRailClasses[key]));
  }

  assert.equal(root.props.style[navigationRailTokens.expandedWidth], '300px');
  assert.equal(root.props.style['--consumer-rail-gap'], '9px');
  assert.equal(root.props.className.includes(navigationRailClasses.collapsed), false);
  assert.equal(root.type, 'nav');
  assert.equal(root.props.children.filter(Boolean).length, 1);
});

test('NR-S02/05/06 native slot attrs merge while role, family and presentation remain owned', () => {
  const html = render({
    appearance: 'baseline',
    slots: { root: 'aside', header: 'header', items: 'section', footer: 'footer' },
    header: 'Header',
    footer: 'Footer',
    slotProps: {
      root: {
        ...namedRoot,
        'id': 'primary',
        'dir': 'rtl',
        'className': 'consumer-root',
        'style': { paddingInline: 16 },
        'aria-describedby': 'help',
        'role': 'presentation',
        'data-md3-navigation': 'wrong',
        'data-expanded': 'wrong',
        'data-variant': 'wrong',
        'data-appearance': 'wrong',
        'data-hide-when-collapsed': 'wrong',
        'data-alignment': 'wrong',
        'data-indicator': 'wrong',
      },
      header: { 'id': 'header', 'className': 'consumer-header', 'data-md3-navigation-header': 'wrong' },
      items: { 'id': 'items', 'style': { gap: 8 }, 'data-md3-navigation-items': 'wrong' },
      footer: { 'id': 'footer', 'className': 'consumer-footer', 'data-md3-navigation-footer': 'wrong' },
    },
  });

  assert.match(html, /^<aside /);
  assert.deepEqual(
    html
      .match(/^<aside class="([^"]+)"/)?.[1]
      .split(' ')
      .sort(),
    [
      'consumer-root',
      'source-navigationRail',
      'source-navigationRoot',
      navigationAnatomyClasses.root,
      ...['root', 'standard', 'baseline', 'collapsed', 'alignmentStart', 'indicatorContent'].map(
        (key) => navigationRailClasses[key],
      ),
    ].sort(),
  );
  assert.match(html, /id="primary"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /style="padding-inline:16px"/);
  assert.match(html, /aria-describedby="help"/);
  assert.match(html, /role="navigation"/);
  assert.match(html, /data-appearance="baseline"/);
  assert.deepEqual(
    html
      .match(/<header class="([^"]+)"/)?.[1]
      .split(' ')
      .sort(),
    ['consumer-header', 'source-navigationHeader', navigationRailClasses.header].sort(),
  );
  assert.match(html, /<section[^>]*id="items"[^>]*style="gap:8px"/);
  assert.deepEqual(
    html
      .match(/<footer class="([^"]+)"/)?.[1]
      .split(' ')
      .sort(),
    ['consumer-footer', 'source-navigationFooter', navigationRailClasses.footer].sort(),
  );
  assert.doesNotMatch(html, /wrong|presentation/);
  assert.doesNotMatch(render({ id: 'old-id', dir: 'rtl', className: 'old-class' }), /old-id|old-class|dir=/);
});

test('NR-S04/07 callbacks resolve once for actual parts with shared resolved configuration', () => {
  const states = [];
  const callback = (name) => (state) => {
    states.push([name, state]);

    return name === 'root' ? namedRoot : { 'data-part': name };
  };
  const html = render({
    value: 'home',
    defaultValue: 'saved',
    header: 'Header',
    expanded: true,
    slotProps: Object.fromEntries(
      ['root', 'header', 'items', 'footer', 'portal', 'backdrop', 'viewport', 'paper', 'content', 'trigger'].map(
        (part) => [part, callback(part)],
      ),
    ),
  });

  assert.deepEqual(
    states.map(([name]) => name),
    ['root', 'header', 'items'],
  );
  assert.ok(states.every(([, state]) => state === states[0][1]));
  assert.equal(states[0][1].expanded, true);
  assert.equal(states[0][1].appearance, 'expressive');
  assert.equal(states[0][1].alignment, 'start');
  assert.equal(states[0][1].indicator, 'content');
  assert.equal(states[0][1].variant, 'standard');
  assert.equal(states[0][1].keepMounted, false);
  assert.equal(states[0][1].disableEscapeKeyDown, false);
  assert.equal(states[0][1].disableSwipe, false);
  assert.equal(states[0][1].value, 'home');
  assert.equal(states[0][1].defaultValue, 'saved');
  assert.equal(states[0][1].children, 'Destinations');
  assert.equal('slots' in states[0][1], false);
  assert.equal('slotProps' in states[0][1], false);
  assert.match(html, /data-part="header"/);
  assert.match(html, /data-part="items"/);
});

test('NR-S04/06 rejects unnamed landmarks and unsupported baseline expansion', () => {
  for (const root of [{}, { 'aria-label': '  ' }, { 'aria-labelledby': '\n' }]) {
    assert.throws(() => render({ slotProps: { root } }), /requires a non-empty aria-label or aria-labelledby/);
  }

  assert.throws(() => render({ appearance: 'baseline', expanded: true }), /Baseline navigation rails do not expand/);
  assert.match(render({ slotProps: { root: () => ({ 'aria-labelledby': 'heading' }) } }), /aria-labelledby="heading"/);
});

test('NR-S05/07 native handlers, registered composition and React 19 cleanup survive actual slot routing', () => {
  const calls = [];
  const cleanups = [];
  const ref = (part) => (node) => {
    calls.push([part, node]);

    return () => cleanups.push(part);
  };
  const composed = renderSlotElement(
    createElement(NavigationRail, {
      slotProps: {
        root: () => ({ ...namedRoot, ref: ref('root'), onClick: () => calls.push('root-click') }),
        header: { ref: ref('header') },
        items: { ref: ref('items'), onPointerDown: () => calls.push('items-pointer') },
        footer: { ref: ref('footer') },
      },
      header: 'Header',
      footer: 'Footer',
    }),
    { id: 'primitive', ref: ref('primitive'), onClick: () => calls.push('primitive-click') },
  );
  const root = nativeRoot(composed.props);
  const nodes = [{ tagName: 'NAV' }, { tagName: 'HEADER' }, { tagName: 'ITEMS' }, { tagName: 'FOOTER' }];
  const [header, items, footer] = root.props.children;
  const cleanup = [root, header, items, footer].map((element, index) => element.props.ref(nodes[index]));

  root.props.onClick(new Event('click'));
  items.props.onPointerDown(new Event('pointerdown'));
  cleanup.forEach((dispose) => dispose());
  assert.equal(root.props.id, 'primitive');
  assert.deepEqual(calls, [
    ['root', nodes[0]],
    ['primitive', nodes[0]],
    ['header', nodes[1]],
    ['items', nodes[2]],
    ['footer', nodes[3]],
    'root-click',
    'primitive-click',
    'items-pointer',
  ]);
  assert.deepEqual(cleanups, ['root', 'primitive', 'header', 'items', 'footer']);

  function OwnRoot({ children, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const html = render({ slots: { root: OwnRoot } });

  assert.match(html, /^<section /);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /role="navigation"/);
  assert.match(html, /aria-label="Primary destinations"/);
});

test('NR-S04/06/07 modal callbacks and options are handed to the existing panel without resolving twice', () => {
  const states = [];
  const slots = { portal: 'section', backdrop: 'aside', viewport: 'main', paper: 'article', content: 'section' };
  const trigger = createElement(Button, {}, 'Open navigation');
  const initialFocus = { current: null };
  const onClose = () => false;
  const props = {
    variant: 'modal',
    open: true,
    defaultOpen: true,
    trigger,
    onClose,
    keepMounted: true,
    disableSwipe: true,
    disableEscapeKeyDown: true,
    initialFocus,
    finalFocus: false,
    slots,
    slotProps: Object.fromEntries(
      ['root', 'items', 'portal', 'backdrop', 'viewport', 'paper', 'content', 'trigger'].map((part) => [
        part,
        (state) => {
          states.push([part, state]);

          return part === 'root' ? { ...namedRoot, dir: 'rtl' } : { 'data-part': part, 'id': part };
        },
      ]),
    ),
  };
  const selection = sharedLayout(props);
  const panel = selection.props.children;

  assert.deepEqual(
    states.map(([part]) => part),
    ['root', 'items', 'portal', 'backdrop', 'viewport', 'paper', 'content', 'trigger'],
  );
  assert.ok(states.every(([, state]) => state === states[0][1]));
  assert.equal(states[0][1].expanded, true);
  assert.equal(states[0][1].trigger, trigger);
  assert.equal(panel.props.slots, slots);
  assert.equal(panel.props.dir, 'rtl');
  assert.equal(panel.props['aria-label'], 'Primary destinations');
  assert.equal(panel.props.initialFocus, initialFocus);
  assert.equal(panel.props.finalFocus, false);
  assert.equal(panel.props.onClose, onClose);
  assert.equal(panel.props.disableSwipe, true);
  assert.equal(panel.props.disableEscapeKeyDown, true);
  assert.equal(panel.props.keepMounted, true);
  assert.equal(panel.props.slotProps.paper.id, 'paper');
  assert.equal(panel.props.classNames, navigationRailClasses);
  assert.ok(panel.props.slotProps.paper.className.includes('source-navigationRailPaper'));
  assert.ok(panel.props.slotProps.portal.className.includes('source-navigationRailPortal'));
  assert.ok(panel.props.slotProps.backdrop.className.includes('source-navigationRailBackdrop'));
  assert.equal(panel.props.children.props['data-expanded'], true);
  assert.equal(states.length, 8);
});

test('NR-S06 effective modal direction follows native descendants then ancestors without callbacks', () => {
  const slotProps = {
    content: { dir: 'rtl' },
    paper: { dir: 'ltr' },
    viewport: { dir: 'rtl' },
    portal: { dir: 'ltr' },
  };

  assert.equal(navigationPanelDirection('ltr', slotProps, 'rtl'), 'ltr');
  assert.equal(navigationPanelDirection(undefined, slotProps, 'ltr'), 'rtl');
  assert.equal(navigationPanelDirection(undefined, { paper: slotProps.paper, portal: slotProps.portal }, 'rtl'), 'ltr');
  assert.equal(navigationPanelDirection(undefined, { viewport: slotProps.viewport }, 'ltr'), 'rtl');
  assert.equal(navigationPanelDirection(undefined, { portal: slotProps.portal }, 'rtl'), 'ltr');
  assert.equal(navigationPanelDirection(undefined, undefined, 'rtl'), 'rtl');
});

test('NR-S05/06 actual Base UI Drawer trigger receives strict own-only Button native decoration', () => {
  const html = render({
    variant: 'modal',
    trigger: createElement(
      Button,
      { slotProps: { root: { 'data-own-button': '', 'aria-label': 'Open navigation' } } },
      'Open',
    ),
    slotProps: {
      root: namedRoot,
      trigger: { 'id': 'open-navigation', 'className': 'trigger-class', 'data-trigger': 'rail' },
    },
  });
  const button = html.match(/<button\b[^>]*>/)?.[0];

  assert.ok(button);
  assert.match(button, /id="open-navigation"/);
  assert.match(button, /aria-haspopup="dialog"/);
  assert.match(button, /aria-expanded="false"/);
  assert.match(button, /aria-label="Open navigation"/);
  assert.match(button, /data-own-button=""/);
  assert.match(button, /data-trigger="rail"/);
  assert.match(button, /trigger-class/);
  assert.match(button, new RegExp(navigationRailClasses.trigger));
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});
