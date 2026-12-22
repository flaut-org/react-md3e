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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-navigation-drawer-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
// Source checks use stable class strings, without implying actual compiled CSS or browser geometry.
const stylePrefix = '\0navigation-drawer-source-classnames:';
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'navigation-drawer-source-classnames',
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
    ssr: fileURLToPath(new URL('./navigation-drawer-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source NavigationDrawer runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  NavigationDrawer,
  navigationDrawerClasses,
  navigationDrawerTokens,
  navigationAnatomyClasses,
  NavigationRail,
  NavigationBar,
  NavigationItem,
  Button,
  navigationPanelDirection,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const namedRoot = { 'aria-label': 'Mail destinations' };
const render = (props = {}, children = 'Destinations') =>
  renderToStaticMarkup(
    createElement(NavigationDrawer, { variant: 'standard', slotProps: { root: namedRoot }, ...props }, children),
  );

function sharedLayout(props) {
  const drawer = NavigationDrawer(props);

  return drawer.type(drawer.props);
}

test('ND-S02/03 standard retains named navigation and direct existing optional wrappers', () => {
  const html = render({ header: 'Mail', footer: 'Settings' });

  assert.match(html, /^<nav /);
  assert.match(html, /role="navigation"/);
  assert.match(html, /aria-label="Mail destinations"/);
  assert.match(html, /data-md3-navigation="drawer"/);
  assert.match(html, /data-variant="standard"/);
  assert.match(html, /data-md3-navigation-header="">Mail<\/div>/);
  assert.match(html, /data-md3-navigation-items="">Destinations<\/div>/);
  assert.match(html, /data-md3-navigation-footer="">Settings<\/div><\/nav>$/);
  assert.equal((html.match(/<nav\b/g) ?? []).length, 1);
  assert.equal((html.match(/<div\b/g) ?? []).length, 3);
  assert.doesNotMatch(render(), /data-md3-navigation-header|data-md3-navigation-footer/);
  assert.doesNotMatch(html, /tabindex=|ownerState=|slotProps=|slots=|dialog|aria-modal/);

  for (const part of ['root', 'header', 'items', 'footer', 'standard']) {
    assert.match(html, new RegExp(`class="[^"]*${navigationDrawerClasses[part]}[^"]*"`));
  }
});

test('NDC-03/07 native root retains authored tokens and variant classes without extra anatomy', () => {
  const root = sharedLayout({
    variant: 'standard',
    slotProps: {
      root: { ...namedRoot, style: { [navigationDrawerTokens.width]: '320px', '--consumer-drawer-space': 2 } },
    },
  }).props.children;

  assert.equal(root.type, 'nav');
  assert.equal(root.props.children.filter(Boolean).length, 1);
  assert.equal(root.props.style[navigationDrawerTokens.width], '320px');
  assert.equal(root.props.style['--consumer-drawer-space'], 2);
  assert.ok(root.props.className.split(' ').includes(navigationDrawerClasses.root));
  assert.ok(root.props.className.split(' ').includes(navigationDrawerClasses.standard));
  assert.equal(root.props.className.split(' ').includes(navigationDrawerClasses.modal), false);
});

test('ND-S01/03/05 native parts merge attrs/classes/styles while identities remain component-owned', () => {
  const html = render({
    header: 'Mail',
    footer: 'Settings',
    slots: { root: 'aside', header: 'header', items: 'section', footer: 'footer' },
    slotProps: {
      root: {
        ...namedRoot,
        'id': 'mail-nav',
        'dir': 'rtl',
        'className': 'consumer-root',
        'style': { marginInline: 12 },
        'aria-describedby': 'mail-help',
        'role': 'presentation',
        'data-md3-navigation': 'wrong',
        'data-variant': 'wrong',
      },
      header: { 'id': 'mail-title', 'className': 'consumer-header', 'data-md3-navigation-header': 'wrong' },
      items: { 'className': 'consumer-items', 'style': { gap: 8 }, 'data-md3-navigation-items': 'wrong' },
      footer: { 'title': 'Settings', 'className': 'consumer-footer', 'data-md3-navigation-footer': 'wrong' },
    },
  });

  assert.match(html, /^<aside /);
  assert.match(html, /id="mail-nav"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-describedby="mail-help"/);
  assert.match(html, /style="margin-inline:12px"/);
  assert.match(html, /role="navigation"/);
  assert.match(html, /data-md3-navigation="drawer"/);
  assert.match(html, /data-variant="standard"/);
  assert.deepEqual(
    html
      .match(/^<aside class="([^"]+)"/)?.[1]
      .split(' ')
      .sort(),
    [
      'consumer-root',
      'source-navigationDrawer',
      'source-navigationRoot',
      navigationAnatomyClasses.root,
      navigationDrawerClasses.root,
      navigationDrawerClasses.standard,
    ].sort(),
  );
  assert.match(html, /<header[^>]*class="[^"]*consumer-header[^>]*id="mail-title"/);
  assert.match(html, /<section[^>]*consumer-items[^>]*style="gap:8px"/);
  assert.match(html, /<footer[^>]*consumer-footer[^>]*title="Settings"/);

  for (const [tag, part] of [
    ['header', 'header'],
    ['section', 'items'],
    ['footer', 'footer'],
  ]) {
    assert.match(html, new RegExp(`<${tag}[^>]*class="[^"]*${navigationDrawerClasses[part]}[^"]*"`));
  }

  assert.doesNotMatch(html, /wrong|presentation/);
  assert.doesNotMatch(
    render({ id: 'legacy-id', dir: 'rtl', className: 'legacy-class' }),
    /legacy-id|legacy-class|dir=/,
  );
});

test('ND-S02 standard callbacks run once for actual parts with one configuration object', () => {
  const calls = [];
  const html = render({
    value: 'inbox',
    defaultValue: 'outbox',
    header: 'Mail',
    slotProps: Object.fromEntries(
      ['root', 'header', 'items', 'footer', 'portal', 'backdrop', 'viewport', 'paper', 'content', 'trigger'].map(
        (part) => [
          part,
          (state) => {
            calls.push([part, state]);

            return part === 'root' ? namedRoot : { 'data-part': part };
          },
        ],
      ),
    ),
  });

  assert.deepEqual(
    calls.map(([part]) => part),
    ['root', 'header', 'items'],
  );
  assert.ok(calls.every(([, state]) => state === calls[0][1]));
  assert.equal(calls[0][1].variant, 'standard');
  assert.equal(calls[0][1].value, 'inbox');
  assert.equal(calls[0][1].defaultValue, 'outbox');
  assert.equal(calls[0][1].children, 'Destinations');
  assert.equal(calls[0][1].keepMounted, false);
  assert.equal(calls[0][1].disableEscapeKeyDown, false);
  assert.equal(calls[0][1].disableSwipe, false);
  assert.equal('slots' in calls[0][1], false);
  assert.equal('slotProps' in calls[0][1], false);
  assert.match(html, /data-part="header"/);
  assert.match(html, /data-part="items"/);
});

test('ND-S02 unnamed roots fail; default modal remains hydration-mounted rather than inline', () => {
  for (const root of [{}, { 'aria-label': '  ' }, { 'aria-labelledby': '\n' }]) {
    assert.throws(() => render({ slotProps: { root } }), /requires a non-empty aria-label or aria-labelledby/);
    assert.throws(
      () => render({ variant: 'modal', slotProps: { root } }),
      /requires a non-empty aria-label or aria-labelledby/,
    );
  }

  assert.match(
    render({ slotProps: { root: () => ({ 'aria-labelledby': 'mail-title' }) } }),
    /aria-labelledby="mail-title"/,
  );

  const defaultModal = render({ variant: undefined, defaultOpen: true });

  assert.match(defaultModal, /<span hidden/);
  assert.doesNotMatch(defaultModal, /<nav\b|role="dialog"/);
});

test('ND-S06/10 registered native roots preserve handlers and React 19 cleanup refs', () => {
  const calls = [];
  const disposals = [];
  const ref = (part) => (node) => {
    calls.push([part, node]);

    return () => disposals.push(part);
  };
  const composed = renderSlotElement(
    createElement(NavigationDrawer, {
      variant: 'standard',
      header: 'Mail',
      footer: 'Settings',
      slotProps: {
        root: () => ({ ...namedRoot, ref: ref('root'), onClick: () => calls.push('consumer-click') }),
        header: { ref: ref('header') },
        items: { ref: ref('items'), onPointerDown: () => calls.push('items-pointer') },
        footer: { ref: ref('footer') },
      },
    }),
    { id: 'primitive-id', ref: ref('primitive'), onClick: () => calls.push('primitive-click') },
  );
  const root = sharedLayout(composed.props).props.children;
  const elements = [root, ...root.props.children];
  const nodes = elements.map((_, index) => ({ index }));
  const cleanups = elements.map((element, index) => element.props.ref(nodes[index]));

  root.props.onClick(new Event('click'));
  elements[2].props.onPointerDown(new Event('pointerdown'));
  cleanups.forEach((cleanup) => cleanup());
  assert.equal(root.props.id, 'primitive-id');
  assert.deepEqual(calls, [
    ['root', nodes[0]],
    ['primitive', nodes[0]],
    ['header', nodes[1]],
    ['items', nodes[2]],
    ['footer', nodes[3]],
    'consumer-click',
    'primitive-click',
    'items-pointer',
  ]);
  assert.deepEqual(disposals, ['root', 'primitive', 'header', 'items', 'footer']);

  function OwnRoot({ children, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const html = render({ slots: { root: OwnRoot } });

  assert.match(html, /^<section /);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /role="navigation"/);
  assert.match(html, /aria-label="Mail destinations"/);
  assert.match(html, new RegExp(navigationDrawerClasses.root));
});

test('ND-S02/07/09 modal aliases/options reach actual panel without re-resolving native callbacks', () => {
  const calls = [];
  const slots = { portal: 'section', backdrop: 'aside', viewport: 'main', paper: 'article', content: 'section' };
  const trigger = createElement(Button, {}, 'Open navigation');
  const initialFocus = { current: null };
  const onClose = () => false;
  const onOpenChange = () => false;
  const onOpenChangeComplete = () => undefined;
  const container = () => null;
  const selection = sharedLayout({
    open: true,
    defaultOpen: true,
    defaultValue: 'inbox',
    trigger,
    onClose,
    onOpenChange,
    onOpenChangeComplete,
    keepMounted: true,
    disableEscapeKeyDown: true,
    disableSwipe: true,
    initialFocus,
    finalFocus: false,
    container,
    slots,
    slotProps: Object.fromEntries(
      ['root', 'items', 'portal', 'backdrop', 'viewport', 'paper', 'content', 'trigger'].map((part) => [
        part,
        (state) => {
          calls.push([part, state]);

          return part === 'root' ? { ...namedRoot, dir: 'rtl' } : { 'data-part': part, 'id': part };
        },
      ]),
    ),
  });
  const panel = selection.props.children;

  assert.deepEqual(
    calls.map(([part]) => part),
    ['root', 'items', 'portal', 'backdrop', 'viewport', 'paper', 'content', 'trigger'],
  );
  assert.ok(calls.every(([, state]) => state === calls[0][1]));
  assert.equal(calls[0][1].variant, 'modal');
  assert.equal(calls[0][1].open, true);
  assert.equal(calls[0][1].trigger, trigger);
  assert.equal(selection.props.defaultValue, 'inbox');
  assert.equal(panel.props.slots, slots);
  assert.equal(panel.props.dir, 'rtl');
  assert.equal(panel.props['aria-label'], 'Mail destinations');
  assert.equal(panel.props.initialFocus, initialFocus);
  assert.equal(panel.props.finalFocus, false);
  assert.equal(panel.props.onClose, onClose);
  assert.equal(panel.props.onOpenChange, onOpenChange);
  assert.equal(panel.props.onOpenChangeComplete, onOpenChangeComplete);
  assert.equal(panel.props.container, container);
  assert.equal(panel.props.disableSwipe, true);
  assert.equal(panel.props.disableEscapeKeyDown, true);
  assert.equal(panel.props.keepMounted, true);
  assert.equal(panel.props.slotProps.paper.id, 'paper');
  assert.equal(panel.props.classNames, navigationDrawerClasses);
  assert.ok(panel.props.slotProps.paper.className.includes('source-navigationDrawerPaper'));
  assert.ok(panel.props.slotProps.portal.className.includes('source-navigationDrawerPortal'));
  assert.ok(panel.props.slotProps.backdrop.className.includes('source-navigationDrawerBackdrop'));
  assert.equal(panel.props.children.props['data-variant'], 'modal');
  assert.ok(panel.props.children.props.className.split(' ').includes(navigationDrawerClasses.modal));
  assert.equal(calls.length, 8);

  assert.equal(navigationPanelDirection(panel.props.dir, panel.props.slotProps, 'ltr'), 'rtl');
  assert.equal(navigationPanelDirection(undefined, { content: { dir: 'rtl' }, portal: { dir: 'ltr' } }, 'ltr'), 'rtl');
});

test('ND-S06 actual Base UI trigger composes strict Button native slot and disabled state', () => {
  const html = render({
    variant: 'modal',
    trigger: createElement(
      Button,
      { disabled: true, slotProps: { root: { 'data-own-button': '', 'aria-label': 'Open navigation' } } },
      'Open',
    ),
    slotProps: {
      root: namedRoot,
      trigger: { 'id': 'open-drawer', 'className': 'consumer-trigger', 'data-trigger': 'drawer', 'disabled': false },
    },
  });
  const button = html.match(/<button\b[^>]*>/)?.[0];

  assert.ok(button);
  assert.match(button, /id="open-drawer"/);
  assert.match(button, /disabled=""/);
  assert.match(button, /aria-haspopup="dialog"/);
  assert.match(button, /aria-expanded="false"/);
  assert.match(button, /aria-label="Open navigation"/);
  assert.match(button, /data-own-button=""/);
  assert.match(button, /data-trigger="drawer"/);
  assert.match(button, /consumer-trigger/);
  assert.match(button, new RegExp(navigationDrawerClasses.trigger));
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('ND-S09/10 shared strict layout retains Bar/Rail and existing selected destination context', () => {
  for (const Root of [NavigationDrawer, NavigationRail, NavigationBar]) {
    const props = Root === NavigationDrawer ? { variant: 'standard' } : {};
    const html = renderToStaticMarkup(
      createElement(
        Root,
        { ...props, defaultValue: 'inbox', slotProps: { root: namedRoot } },
        createElement(NavigationItem, { value: 'inbox' }, 'Inbox'),
        createElement(NavigationItem, { value: 'outbox' }, 'Outbox'),
      ),
    );

    assert.equal((html.match(/role="navigation"/g) ?? []).length, 1);
    assert.equal((html.match(/aria-current="page"/g) ?? []).length, 1);
    assert.match(html, /Inbox/);
    assert.match(html, /Outbox/);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  }
});
