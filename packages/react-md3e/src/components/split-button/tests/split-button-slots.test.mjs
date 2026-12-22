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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-split-button-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'split-button-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./split-button-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source-only SplitButton runtime must be available.');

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
  SplitButton,
  resolveSplitButtonSlots,
  splitButtonPrimaryClick,
  registerSlotComponent,
  splitButtonClasses,
  splitButtonTokens,
} = await import(pathToFileURL(runtimePath));
const render = (props = {}) =>
  renderToStaticMarkup(
    createElement(SplitButton, {
      menuButtonLabel: 'More publish options',
      menu: 'Choices',
      children: 'Publish',
      ...props,
    }),
  );
const state = (props = {}) => ({
  menuButtonLabel: 'More publish options',
  menu: 'Choices',
  children: 'Publish',
  variant: 'tonal',
  size: 'small',
  disabled: false,
  loading: false,
  fullWidth: false,
  disableRipple: false,
  ...props,
});

test('SP-S01/06 passive defaults retain two safely named actions, original SVG and zero React warnings', () => {
  const errors = [];
  const runtimeConsole = globalThis.console;
  const previousError = runtimeConsole.error;
  let html;

  try {
    runtimeConsole.error = (...args) => errors.push(args);
    html = render();
  } finally {
    runtimeConsole.error = previousError;
  }

  assert.deepEqual(errors, []);
  assert.match(html, /^<div[^>]*role="group"[^>]*aria-label="Publish"/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 2);
  assert.equal((html.match(/type="button"/g) ?? []).length, 2);
  assert.match(html, /data-md3-split-action=""/);
  assert.match(html, /aria-label="More publish options"/);
  assert.match(html, /aria-haspopup="menu"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /<svg[^>]*viewBox="0 0 24 24"[^>]*aria-hidden="true"/);
  assert.match(html, /focusable="false"/);
  assert.match(html, /<path d="m7 10 5 5 5-5"/);
  assert.doesNotMatch(html, /ownerState=|menuState=|slots=|slotProps=|role="menu"/);
  assert.doesNotMatch(render({ id: 'old-id', className: 'old-class' }), /old-id|old-class/);
  assert.throws(() => render({ menuButtonLabel: ' ' }), /requires a menuButtonLabel/);
});

test('SP-S02/04/06 real slot replacements retain content and resolve current configuration once per part', () => {
  const seen = [];
  const part = (name, props) => (owner) => {
    seen.push([name, owner]);

    return props;
  };

  function OwnButton({ children, slotProps }) {
    return createElement('button', { ...slotProps.root, 'data-own-button': '' }, children);
  }

  registerSlotComponent(OwnButton);

  const html = render({
    startIcon: '+',
    loading: true,
    size: 'large',
    open: true,
    slots: { root: 'section', button: OwnButton, menuButton: OwnButton, icon: 'svg', label: 'strong' },
    slotProps: {
      root: part('root', {
        'id': 'scope',
        'dir': 'rtl',
        'className': 'consumer-root',
        'role': 'alert',
        'data-size': 'wrong',
      }),
      button: part('button', {
        id: 'primary',
        type: 'submit',
        name: 'intent',
        value: 'publish',
        className: 'consumer-primary',
      }),
      menuButton: part('menuButton', {
        'id': 'toggle',
        'type': 'submit',
        'aria-label': 'wrong',
        'aria-labelledby': 'wrong',
      }),
      icon: part('icon', { 'data-icon': '', 'tabIndex': 0, 'aria-hidden': false, 'viewBox': 'wrong' }),
      startIcon: part('startIcon', { 'data-start': '' }),
      label: part('label', { 'data-label': '' }),
      loadingIndicator: part('loadingIndicator', { 'data-loading-slot': '' }),
      portal: part('portal', { 'data-portal': '' }),
      positioner: part('positioner', { 'data-positioner': '' }),
      backdrop: part('backdrop', { 'data-backdrop': '' }),
      paper: part('paper', { 'data-paper': '' }),
      list: part('list', { 'data-list': '' }),
    },
  });

  assert.equal(seen.length, 12);
  assert.equal(
    seen
      .filter(([name]) =>
        ['root', 'button', 'menuButton', 'icon', 'startIcon', 'label', 'loadingIndicator'].includes(name),
      )
      .every(([, owner]) => owner === seen[0][1]),
    true,
  );
  assert.equal(seen[0][1].variant, 'filled');
  assert.equal(seen[0][1].size, 'large');
  assert.equal(seen[0][1].loading, true);
  assert.equal(seen.find(([name]) => name === 'paper')[1].open, true);
  assert.equal(seen.find(([name]) => name === 'paper')[1].menuState.disabled, true);
  assert.match(html, /^<section[^>]*id="scope"[^>]*dir="rtl"/);
  assert.match(html, /role="group"/);
  assert.match(html, /data-size="large"/);

  const primaryTag = html.match(/<button\b[^>]*id="primary"[^>]*>/)?.[0];
  const iconTag = html.match(/<svg\b[^>]*>/)?.[0];

  assert.ok(primaryTag);
  assert.ok(iconTag);
  assert.match(primaryTag, /type="submit"/);
  assert.match(html, /name="intent"/);
  assert.match(html, /value="publish"/);
  assert.equal((html.match(/data-own-button=""/g) ?? []).length, 2);
  assert.equal((html.match(/ disabled=""/g) ?? []).length, 2);
  assert.match(html, /id="toggle"/);
  assert.match(html, /aria-label="More publish options"/);
  assert.match(html, /aria-expanded="true"/);
  assert.match(html, /<strong[^>]*data-label=""[^>]*>Publish<\/strong>/);
  assert.match(html, /data-start=""/);
  assert.match(html, /data-loading-slot=""/);
  assert.match(html, /data-icon=""/);
  assert.doesNotMatch(html, /wrong|aria-hidden="false"/);
  assert.doesNotMatch(iconTag, /tabindex="0"/);
  assert.match(iconTag, /tabindex="-1"/);
});

test('SP-C02/05/07 stable native classes and inherited token styles survive href/loading/replacement branches', () => {
  const html = render({
    variant: 'outlined',
    size: 'extraLarge',
    loading: true,
    fullWidth: true,
    startIcon: '+',
    buttonProps: { href: '/publish', slotProps: { label: { className: 'legacy-label' } } },
    slots: { root: 'section', startIcon: 'i', label: 'strong', loadingIndicator: 'em' },
    slotProps: {
      root: { className: 'consumer-root', style: { [splitButtonTokens.gap]: '7px' } },
      button: { className: 'consumer-action' },
      menuButton: { className: 'consumer-toggle' },
      icon: { className: 'consumer-icon' },
      startIcon: { className: 'consumer-start' },
      label: { className: 'consumer-label' },
      loadingIndicator: { className: 'consumer-loading' },
    },
  });
  const nativePart = (tag, key, consumerClass) => {
    const native = html.match(new RegExp(`<${tag}\\b[^>]*class="[^"]*\\b${splitButtonClasses[key]}\\b[^>]*>`))?.[0];

    assert.ok(native, `${key} must decorate the actual ${tag} target.`);
    assert.match(native, new RegExp(`\\b${consumerClass}\\b`));

    return native;
  };
  const root = nativePart('section', 'root', 'consumer-root');
  const primary = nativePart('a', 'button', 'consumer-action');

  for (const key of ['outlined', 'sizeExtraLarge', 'disabled', 'loading', 'fullWidth']) {
    assert.match(root, new RegExp(`\\b${splitButtonClasses[key]}\\b`));
  }

  assert.match(root, /style="--md-comp-split-button-gap:7px"/);
  assert.match(primary, /aria-disabled="true"/);
  assert.doesNotMatch(primary, /href=/);
  nativePart('button', 'menuButton', 'consumer-toggle');
  nativePart('svg', 'icon', 'consumer-icon');
  nativePart('i', 'startIcon', 'consumer-start');
  assert.match(nativePart('strong', 'label', 'consumer-label'), /legacy-label/);
  nativePart('em', 'loadingIndicator', 'consumer-loading');
  assert.equal((html.match(/data-md3-split-button=""/g) ?? []).length, 1);
  assert.match(render({ buttonProps: { href: '/publish' } }), /<a[^>]*href="\/publish"[^>]*>/);
});

test('SP-S05/07 native primary handlers precede and can cancel only the semantic primary action', () => {
  const calls = [];
  const element = SplitButton({
    children: 'Publish',
    menu: 'Choices',
    menuButtonLabel: 'More',
    onClick: () => calls.push('action'),
    buttonProps: { slotProps: { root: { onClick: () => calls.push('legacy') } } },
    slotProps: {
      button: {
        onClick: (event) => {
          calls.push('native');
          event.preventDefault();
        },
      },
      menuButton: { onClick: () => calls.push('toggle-native') },
    },
  });
  const [button, menu] = element.props.children;
  const cancelled = new Event('click', { cancelable: true });

  button.props.slotProps.root.onClick(cancelled);
  menu.props.trigger.props.buttonProps.slotProps.root.onClick(new Event('click', { cancelable: true }));
  assert.deepEqual(calls, ['native', 'legacy', 'toggle-native']);
  assert.equal(cancelled.defaultPrevented, true);
  splitButtonPrimaryClick(
    () => calls.push('allowed-native'),
    () => calls.push('allowed-action'),
  )(new Event('click', { cancelable: true }));
  assert.deepEqual(calls.slice(-2), ['allowed-native', 'allowed-action']);
  assert.equal(splitButtonPrimaryClick(undefined, undefined), undefined);
});

test('SP-S02/07 legacy and new part props compose ordinary precedence, refs and React 19 cleanup', () => {
  const events = [];
  const nodes = [];
  const cleanup = [];
  const ref = (name) => (node) => {
    nodes.push([name, node]);

    return () => cleanup.push(name);
  };
  const resolved = resolveSplitButtonSlots(
    undefined,
    {
      button: {
        id: 'new',
        className: 'new',
        style: { padding: 8 },
        ref: ref('new'),
        onPointerDown: () => events.push('new'),
      },
    },
    state({
      buttonProps: {
        id: 'legacy',
        className: 'legacy',
        style: { color: 'red', padding: 2 },
        ref: ref('legacy'),
        onPointerDown: () => events.push('legacy'),
        slotProps: { root: { className: 'nested', ref: ref('nested'), onPointerDown: () => events.push('nested') } },
      },
    }),
  );
  const node = { nodeType: 1 };
  const detach = resolved.primary.ref(node);

  assert.equal(resolved.primary.id, 'new');
  assert.deepEqual(resolved.primary.className.split(/\s+/).sort(), ['legacy', 'nested', 'new']);
  assert.deepEqual(resolved.primary.style, { color: 'red', padding: 8 });
  resolved.primary.onPointerDown(new Event('pointerdown'));
  detach();
  assert.deepEqual(events, ['new', 'nested', 'legacy']);
  assert.equal(nodes.length, 3);
  assert.equal(
    nodes.every(([, current]) => current === node),
    true,
  );
  assert.deepEqual(cleanup.sort(), ['legacy', 'nested', 'new']);
});

test('SP-S04/06/07 popup adapters retain Menu state, alias precedence and trigger registration IDs', () => {
  const calls = [];
  const legacy = () => {
    calls.push('legacy');
  };
  const current = () => {
    calls.push('current');
  };
  const Paper = (props) => createElement('div', props);
  const resolved = resolveSplitButtonSlots(
    { paper: Paper, list: Paper },
    {
      menuButton: { id: 'explicit-id' },
      paper: (owner) => {
        calls.push(owner.open, owner.menuState);

        return { id: 'new-paper', onClick: current };
      },
    },
    state({
      menuButtonProps: { id: 'legacy-id' },
      menuProps: {
        id: 'legacy-paper',
        className: 'legacy-paper',
        placement: 'top-end',
        slotProps: {
          trigger: { 'id': 'registered-id', 'aria-labelledby': 'unowned', 'type': 'submit' },
          paper: { onClick: legacy },
          list: { id: 'legacy-list', className: 'legacy-list' },
        },
      },
    }),
  );
  const menuState = { open: true, disabled: false, placement: 'top-end' };
  const popup = resolved.menuSlotProps.paper(menuState);
  const combinedPopup = { ...popup, ...resolved.menuSlotProps.list };

  assert.equal(resolved.menuOptions.placement, 'top-end');
  assert.equal('id' in resolved.menuOptions, false);
  assert.equal(popup.id, 'new-paper');
  assert.equal(combinedPopup.id, 'new-paper');
  assert.deepEqual(
    popup.className.split(/\s+/).sort(),
    ['legacy-list', 'legacy-paper', splitButtonClasses.list, splitButtonClasses.paper].sort(),
  );
  assert.equal(resolved.menuSlotProps.root.className, splitButtonClasses.portal);
  assert.equal(resolved.menuSlotProps.positioner.className, splitButtonClasses.positioner);
  assert.equal(calls[0], true);
  assert.equal(calls[1], menuState);
  popup.onClick(new Event('click'));
  assert.deepEqual(calls.slice(-2), ['current', 'legacy']);
  assert.equal(resolved.menuSlots.paper, Paper);
  assert.equal(resolved.menuSlotProps.trigger.id, 'explicit-id');
  assert.equal(resolved.menuSlotProps.trigger.type, 'button');
  assert.equal(resolved.menuSlotProps.trigger['aria-label'], 'More publish options');
  assert.equal(resolved.menuSlotProps.trigger['aria-labelledby'], undefined);
  assert.throws(() => resolveSplitButtonSlots({ paper: 'section', list: 'div' }, {}, state()), /share one popup/);

  const html = render({
    menuButtonProps: { id: 'legacy-id' },
    menuProps: { slotProps: { trigger: { id: 'registered-id' } } },
  });

  assert.match(html, /<button[^>]*id="registered-id"/);
  assert.doesNotMatch(html, /id="legacy-id"/);
});

test('SP-S04/07 default static and pure styling configuration introduce no client callback protocol', () => {
  const element = SplitButton({
    menuButtonLabel: 'More',
    menu: 'Choices',
    children: 'Publish',
    slotProps: { root: (owner) => ({ 'data-size': owner.size }), label: { className: 'label' } },
  });
  const functions = [];
  const inspect = (value) => {
    if (typeof value === 'function') {
      functions.push(value);

      return;
    }

    if (!value || typeof value !== 'object') {
      return;
    }

    if ('$$typeof' in value && 'props' in value) {
      inspect(value.props);

      return;
    }

    for (const child of Object.values(value)) {
      inspect(child);
    }
  };

  inspect(element.props);
  assert.equal(functions.length, 0);
  assert.equal(element.props['data-size'], 'small');
});
