import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-toolbar-overflow-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const menuAdapterPath = fileURLToPath(new URL('./toolbar-overflow-menu.runtime.ts', import.meta.url));
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'overflow-slot-source-adapters',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer?.endsWith('/toolbar-overflow.component.tsx') && source === '../../menu/menu.component') {
          return menuAdapterPath;
        }

        if (importer && source.endsWith('.styles')) {
          return `\0toolbar-overflow-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0toolbar-overflow-style:')) {
          const content = readFileSync(id.slice('\0toolbar-overflow-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name}=${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./toolbar-overflow-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry);
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  ToolbarOverflow,
  ToolbarContext,
  toolbarOverflowClasses: classes,
  toolbarOverflowTokens: tokens,
  registerSlotComponent,
  renderSlotElement,
  menuSnapshots,
  useActualMenu,
} = await import(pathToFileURL(runtimePath));
const actions = [
  {
    id: 'save',
    control: createElement('button', { type: 'button' }, 'Save'),
    menuItem: createElement('button', { role: 'menuitem' }, 'Save'),
  },
  {
    id: 'share',
    overflow: 'always',
    control: createElement('button', { type: 'button' }, 'Share'),
    menuItem: createElement('button', { role: 'menuitem' }, 'Share'),
  },
];
const render = (props, context) => {
  const element = createElement(ToolbarOverflow, { actions, label: 'More commands', ...props });

  return renderToStaticMarkup(context ? createElement(ToolbarContext.Provider, { value: context }, element) : element);
};
const tag = (html, marker) => html.match(new RegExp(`<[^>]*${marker}[^>]*>`))?.[0];
const classNames = (html) => new Set(html.match(/class="([^"]*)"/)?.[1].split(/\s+/));

test('TO-S02/05/06 default root action order and unavailable measurement representations remain intact', () => {
  useActualMenu(true);

  const html = render();

  assert.match(html, /^<div /);
  assert.deepEqual(
    classNames(tag(html, 'data-md3-toolbar-overflow=""')),
    new Set(['source-toolbarOverflow', classes.root, classes.horizontal]),
  );
  assert.match(tag(html, 'data-md3-toolbar-overflow=""'), /data-orientation="horizontal"/);

  const save = tag(html, 'data-md3-toolbar-overflow-action="save"');
  const share = tag(html, 'data-md3-toolbar-overflow-action="share"');

  assert.match(save, /data-overflowed="false"/);
  assert.doesNotMatch(save, /inert|aria-hidden/);
  assert.match(share, /data-overflowed="true"/);
  assert.match(share, /inert=""/);
  assert.match(share, /aria-hidden="true"/);
  assert.deepEqual(classNames(save), new Set([classes.action]));
  assert.deepEqual(classNames(share), new Set([classes.action, classes.overflowed]));
  assert.ok(classNames(tag(html, 'data-md3-toolbar-overflow-trigger')).has(classes.triggerContainer));
  assert.ok(classNames(tag(html, 'aria-label="More commands"')).has(classes.trigger));
  assert.ok(classNames(tag(html, 'aria-label="More commands"')).has('md3e-IconButton-root'));
  assert.ok(classNames(tag(html, 'aria-label="More commands"')).has('md3e-Menu-trigger'));
  assert.match(html, /aria-label="More commands"/);
  assert.match(html, /aria-haspopup="menu"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /<svg class="md3e-ToolbarOverflow-icon" viewBox="0 0 24 24" aria-hidden="true"><path/);
  assert.equal(menuSnapshots[0].open, false);
  assert.equal(menuSnapshots[0].modal, false);
  assert.equal(menuSnapshots[0].placement, 'top-end');
  assert.equal(menuSnapshots[0].slotProps.backdrop, undefined);
  assert.ok(
    html.indexOf('data-md3-toolbar-overflow-action="save"') < html.indexOf('data-md3-toolbar-overflow-action="share"'),
  );
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('TO-S01/03/05 native replacements preserve owned markers and resolve each actual callback once', () => {
  useActualMenu(false);

  const counts = {};
  const states = [];
  const slot =
    (name, result = {}) =>
    (state) => {
      counts[name] = (counts[name] ?? 0) + 1;
      states.push([name, state]);

      return result;
    };
  const html = render(
    {
      id: 'ignored-top',
      className: 'ignored-top',
      slots: {
        root: 'section',
        action: 'article',
        triggerContainer: 'aside',
        trigger: 'button',
        menuItemContainer: 'section',
      },
      slotProps: {
        root: slot('root', {
          'id': 'commands',
          'className': 'consumer-root',
          'style': { color: 'red', [tokens.itemSpacing]: '13px' },
          'data-orientation': 'wrong',
        }),
        action: slot('action', {
          'className': 'consumer-action',
          'data-md3-toolbar-overflow-action': 'wrong',
          'inert': false,
          'aria-hidden': false,
        }),
        triggerContainer: slot('triggerContainer', {
          'data-empty': 'wrong',
          'inert': true,
          'className': 'consumer-trigger-container',
        }),
        trigger: slot('trigger', {
          'id': 'overflow-toggle',
          'aria-label': 'wrong',
          'aria-labelledby': 'wrong',
          'type': 'submit',
          'className': 'consumer-trigger',
        }),
        icon: slot('icon', { 'data-icon': '', 'aria-hidden': false, 'className': 'consumer-icon' }),
        menuItemContainer: slot('menuItemContainer', {
          'role': 'button',
          'data-md3-toolbar-overflow-menu-item': 'wrong',
          'className': 'consumer-menu-item',
        }),
        portal: slot('portal', { 'data-portal': '', 'className': 'consumer-portal' }),
        backdrop: slot('backdrop', { 'data-backdrop': '', 'className': 'consumer-backdrop' }),
        positioner: slot('positioner', { 'data-positioner': '', 'className': 'consumer-positioner' }),
        paper: slot('paper', { 'aria-label': 'More options', 'className': 'consumer-paper' }),
        list: slot('list', { 'data-list': '', 'className': 'consumer-list' }),
      },
    },
    { orientation: 'vertical', expanded: true },
  );

  assert.match(html, /^<section /);
  assert.match(tag(html, 'id="commands"'), /style="color:red;--md-comp-toolbar-overflow-item-spacing:13px"/);
  assert.match(tag(html, 'id="commands"'), /data-orientation="vertical"/);
  assert.deepEqual(
    new Set(
      tag(html, 'id="commands"')
        .match(/class="([^"]*)"/)[1]
        .split(/\s+/),
    ),
    new Set(['source-toolbarOverflow', classes.root, classes.vertical, 'consumer-root']),
  );
  assert.match(tag(html, 'data-md3-toolbar-overflow-action="share"'), /^<article /);
  assert.match(tag(html, 'data-md3-toolbar-overflow-action="share"'), /inert=""/);
  assert.match(tag(html, 'data-md3-toolbar-overflow-trigger'), /^<aside /);
  assert.match(tag(html, 'id="overflow-toggle"'), /aria-label="More commands"/);
  assert.match(tag(html, 'id="overflow-toggle"'), /type="button"/);
  assert.doesNotMatch(tag(html, 'id="overflow-toggle"'), /aria-labelledby=/);
  assert.match(tag(html, 'data-md3-toolbar-overflow-menu-item="share"'), /^<section /);
  assert.match(tag(html, 'data-md3-toolbar-overflow-menu-item="share"'), /role="presentation"/);
  assert.match(tag(html, 'data-icon'), /aria-hidden="true"/);

  for (const [marker, required] of [
    ['data-md3-toolbar-overflow-action="share"', [classes.action, classes.overflowed, 'consumer-action']],
    ['data-md3-toolbar-overflow-trigger', [classes.triggerContainer, 'consumer-trigger-container']],
    ['id="overflow-toggle"', [classes.trigger, 'consumer-trigger']],
    ['data-icon', [classes.icon, 'consumer-icon']],
    ['data-md3-toolbar-overflow-menu-item="share"', [classes.menuItemContainer, 'consumer-menu-item']],
  ]) {
    for (const name of required) {
      assert.ok(classNames(tag(html, marker)).has(name));
    }
  }

  assert.deepEqual(counts, {
    root: 1,
    action: 2,
    triggerContainer: 1,
    trigger: 1,
    icon: 1,
    portal: 1,
    backdrop: 1,
    positioner: 1,
    paper: 1,
    list: 1,
    menuItemContainer: 1,
  });
  assert.ok(
    states.every(
      ([, state]) =>
        state.orientation === 'vertical' &&
        state.expanded &&
        state.open === false &&
        state.overflowCount === 1 &&
        state.overflowedActionIds[0] === 'share',
    ),
  );
  assert.deepEqual(
    states
      .filter(([name]) => name === 'action')
      .map(([, state]) => [state.action.id, state.actionIndex, state.overflowed]),
    [
      ['save', 0, false],
      ['share', 1, true],
    ],
  );
  assert.equal(menuSnapshots[0].placement, 'right-start');

  for (const [name, key] of [
    ['root', 'portal'],
    ['backdrop', 'backdrop'],
    ['positioner', 'positioner'],
    ['paper', 'paper'],
    ['list', 'list'],
  ]) {
    assert.deepEqual(
      new Set(menuSnapshots[0].slotProps[name].className.split(/\s+/)),
      new Set([classes[key], `consumer-${key}`]),
    );
  }

  assert.equal(menuSnapshots[0].slotProps.paper['aria-label'], 'More options');
  assert.doesNotMatch(html, /ignored-top|ownerState=|slotProps=|slots=/);
});

test('TO-S03/04 actual Menu adapter receives popup replacements and native callback/ref payloads', () => {
  useActualMenu(true);

  const calls = [];
  const rootClick = () => calls.push('root');
  const actionClick = () => calls.push('action');
  const triggerClick = () => calls.push('trigger');
  const triggerRef = (node) => {
    calls.push(node);

    return () => calls.push('trigger-cleanup');
  };
  const rootRef = (node) => {
    calls.push(node);

    return () => calls.push('root-cleanup');
  };
  const popupRef = (node) => {
    calls.push(node);
  };
  let rootNative;
  let actionNative;

  function Root(props) {
    rootNative = props;

    return createElement('div', props);
  }

  function Action(props) {
    actionNative = props;

    return createElement('div', props);
  }

  render({
    slots: { root: Root, action: Action, portal: 'section', paper: 'section', list: 'section', positioner: 'aside' },
    slotProps: {
      root: { ref: rootRef, onClick: rootClick },
      action: { onClick: actionClick },
      trigger: { ref: triggerRef, onClick: triggerClick },
      paper: { ref: popupRef },
    },
  });

  const menu = menuSnapshots[0];

  assert.deepEqual(menu.slots, { root: 'section', positioner: 'aside', paper: 'section', list: 'section' });
  assert.equal(menu.slotProps.paper.ref, popupRef);
  assert.equal(typeof rootNative.onClick, 'function');
  assert.ok(rootNative.className.includes(classes.root));
  assert.ok(actionNative.className.includes(classes.action));
  assert.equal(actionNative.onClick, actionClick);
  assert.equal(menu.trigger.props.slotProps.root.onClick, triggerClick);
  rootNative.onClick();
  actionNative.onClick();
  menu.trigger.props.slotProps.root.onClick();

  const rootNode = { nodeType: 1 };
  const triggerNode = { nodeType: 1 };
  const cleanupRoot = rootNative.ref(rootNode);
  const cleanupTrigger = menu.trigger.props.slotProps.root.ref(triggerNode);

  cleanupRoot();
  cleanupTrigger();
  assert.deepEqual(calls, ['root', 'action', 'trigger', rootNode, triggerNode, 'root-cleanup', 'trigger-cleanup']);
});

test('TO-S02/06 empty never and always actions keep deterministic initial state and custom icons stay authored', () => {
  useActualMenu(false);

  let customIconCalls = 0;
  const custom = createElement('i', { 'data-authored-icon': '' }, '…');
  const html = render({
    actions: [],
    icon: custom,
    slotProps: {
      icon: () => {
        customIconCalls += 1;

        return {};
      },
    },
  });

  assert.match(tag(html, 'data-md3-toolbar-overflow-trigger'), /data-empty="true"/);
  assert.match(tag(html, 'data-md3-toolbar-overflow-trigger'), /inert=""/);
  assert.ok(classNames(tag(html, 'data-md3-toolbar-overflow-trigger')).has(classes.empty));
  assert.match(html, /data-authored-icon/);
  assert.doesNotMatch(html, /data-md3-toolbar-overflow-action=|data-md3-toolbar-overflow-menu-item=/);
  assert.equal(customIconCalls, 0);
  assert.doesNotMatch(html, new RegExp(classes.icon));

  const never = render({ actions: actions.map((action) => ({ ...action, overflow: 'never' })) });

  assert.equal((never.match(/data-overflowed="false"/g) ?? []).length, 2);

  const always = render({ actions: actions.map((action) => ({ ...action, overflow: 'always' })) });

  assert.equal((always.match(/data-overflowed="true"/g) ?? []).length, 2);
  assert.equal((always.match(/data-md3-toolbar-overflow-menu-item=/g) ?? []).length, 2);
});

test('TO-S04/05/08 registered own-prop roots retain primitive semantics and composed native identities', () => {
  useActualMenu(true);

  function OwnRoot({ children, slotProps }) {
    return createElement('div', slotProps.root, children);
  }

  function OwnTrigger({ children, slotProps }) {
    return createElement('button', slotProps.root, children);
  }

  registerSlotComponent(OwnRoot, 'root');
  registerSlotComponent(OwnTrigger, 'root');

  const html = renderToStaticMarkup(
    renderSlotElement(
      createElement(ToolbarOverflow, {
        actions,
        label: 'More commands',
        slots: { root: OwnRoot, trigger: OwnTrigger },
        slotProps: { root: { id: 'consumer-root' }, trigger: { id: 'consumer-toggle' } },
      }),
      { 'id': 'composed-root', 'data-integrated': '' },
    ),
  );

  assert.match(tag(html, 'id="composed-root"'), /data-integrated=""/);
  assert.ok(classNames(tag(html, 'id="composed-root"')).has(classes.root));
  assert.ok(classNames(tag(html, 'id="consumer-toggle"')).has(classes.trigger));
  assert.match(tag(html, 'id="consumer-toggle"'), /aria-label="More commands"/);
  assert.match(tag(html, 'id="consumer-toggle"'), /aria-haspopup="menu"/);
  assert.match(tag(html, 'id="consumer-toggle"'), /aria-expanded="false"/);
  assert.doesNotMatch(html, /slotProps=|slots=|ownerState=/);
});

test('TO-S01/06 malformed configuration retains explicit validation', () => {
  useActualMenu(true);
  assert.throws(() => render({ label: '   ' }), /non-empty label/);
  assert.throws(() => render({ actions: [actions[0], actions[0]] }), /ids must be unique/);
});
