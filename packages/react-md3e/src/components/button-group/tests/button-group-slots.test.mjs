import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement, useContext } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-button-group-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'button-group-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./button-group-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Vite defaults NODE_ENV; keep the JSX runtime aligned with the already imported React server renderer.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'A source-only ButtonGroup runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { ButtonGroup, buttonGroupClasses, buttonGroupTokens, ButtonGroupContext, BaseToggle, registerSlotComponent } =
  await import(pathToFileURL(runtimePath));
const children = (prefix = 'theme') => [
  createElement(BaseToggle, { key: 'light', id: `${prefix}-light`, value: 'light' }, 'Light'),
  createElement(BaseToggle, { key: 'dark', id: `${prefix}-dark`, value: 'dark' }, 'Dark'),
];
const named = { root: { 'aria-label': 'Appearance' } };
const render = (props = {}, content = children()) =>
  renderToStaticMarkup(createElement(ButtonGroup, { defaultValue: 'light', slotProps: named, ...props }, content));
const rootTag = (html) => html.match(/<(?:div|section)\b[^>]*data-md3-button-group=""[^>]*>/)?.[0];
const tagById = (html, id) => html.match(new RegExp(`<[^>]*id="${id}"[^>]*>`))?.[0];

function captureGroup(props = {}) {
  let primitive;
  let direction;

  function Probe() {
    const tree = ButtonGroup({ slotProps: named, ...props });

    direction = tree.props.direction;
    primitive = tree.props.children[1].props.children;

    return tree;
  }

  renderToStaticMarkup(createElement(Probe));

  return { primitive, direction };
}

test('BG-G1/L1/S1 default root preserves direct children, markers and Base UI initial selection', () => {
  const html = render();
  const root = rootTag(html);

  assert.match(html, /^<span hidden=""><\/span><div /);
  assert.equal((html.match(/data-md3-button-group=""/g) ?? []).length, 1);
  assert.match(root, /role="group"/);
  assert.match(root, /aria-label="Appearance"/);
  assert.match(root, /data-group-variant="connected"/);
  assert.match(root, /data-orientation="horizontal"/);
  assert.match(root, /data-full-width="false"/);
  assert.match(html, /data-md3-button-group=""[^>]*><button/);
  assert.match(tagById(html, 'theme-light'), /aria-pressed="true"/);
  assert.match(tagById(html, 'theme-dark'), /aria-pressed="false"/);
  assert.ok(html.indexOf('Light') < html.indexOf('Dark'));
  assert.doesNotMatch(root, /style=/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|type="hidden"/);
});

test('BG-CSS-03/08 semantic classes and caller tokens reach replacement native roots in every group mode', () => {
  function ForwardingRoot(props) {
    return createElement('section', { ...props, 'data-custom-group': '' });
  }

  for (const selectionMode of ['single', 'multiple', 'none']) {
    for (const variant of ['connected', 'standard']) {
      for (const orientation of ['horizontal', 'vertical']) {
        const html = render({
          selectionMode,
          defaultValue: undefined,
          variant,
          orientation,
          fullWidth: true,
          slots: { root: ForwardingRoot },
          slotProps: {
            root: {
              'aria-label': `${selectionMode} appearance`,
              'className': 'caller-group',
              'style': { [buttonGroupTokens.gap]: '6px', [buttonGroupTokens.buttonFlexGrow]: 2 },
            },
          },
        });
        const root = rootTag(html);
        const classes = root.match(/class="([^"]+)"/)[1].split(/\s+/);

        assert.match(html, /^<span hidden=""><\/span><section /);
        assert.match(root, /data-custom-group=""/);
        assert.match(root, /role="group"/);
        assert.match(root, new RegExp(`aria-label="${selectionMode} appearance"`));

        for (const name of [
          'caller-group',
          buttonGroupClasses.root,
          buttonGroupClasses[variant],
          buttonGroupClasses[orientation],
          buttonGroupClasses.fullWidth,
        ]) {
          assert.equal(classes.filter((value) => value === name).length, 1);
        }

        assert.ok(!classes.includes(buttonGroupClasses[variant === 'connected' ? 'standard' : 'connected']));
        assert.ok(!classes.includes(buttonGroupClasses[orientation === 'horizontal' ? 'vertical' : 'horizontal']));
        assert.match(root, /style="--md-comp-button-group-gap:6px;--md-comp-button-group-button-flex-grow:2"/);
        assert.match(html, /data-custom-group=""[^>]*><button/);
        assert.equal((html.match(/style=/g) ?? []).length, 1);
      }
    }
  }
});

test('BG-S1/V1/X1 callback resolves configuration once and protects required group semantics', () => {
  const seen = [];
  const html = render({
    value: null,
    variant: 'standard',
    disabled: true,
    fullWidth: true,
    orientation: 'vertical',
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: (state) => {
        seen.push(state);

        return {
          'aria-label': 'Native name',
          'className': 'consumer-group',
          'style': { padding: 12 },
          'dir': 'rtl',
          'role': 'navigation',
          'data-md3-button-group': 'wrong',
          'data-group-variant': 'wrong',
          'data-orientation': 'wrong',
          'data-full-width': false,
          'data-disabled': 'wrong',
          'data-multiple': 'wrong',
        };
      },
    },
  });
  const root = rootTag(html);

  assert.equal(seen.length, 1);
  assert.equal(seen[0].variant, 'standard');
  assert.equal(seen[0].selectionMode, 'single');
  assert.equal(seen[0].size, 'small');
  assert.equal(seen[0].buttonVariant, 'tonal');
  assert.equal(seen[0].allowEmpty, false);
  assert.equal(seen[0].disabled, true);
  assert.equal(seen[0].value, null);
  assert.equal(seen[0].defaultValue, 'light');
  assert.match(root, /aria-label="Native name"/);
  assert.match(root, /class="[^"]*consumer-group[^"]*"/);
  assert.ok(root.match(/class="([^"]+)"/)[1].split(/\s+/).length > 1);
  assert.match(root, /style="padding:12px"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /role="group"/);
  assert.match(root, /data-group-variant="standard"/);
  assert.match(root, /data-orientation="vertical"/);
  assert.match(root, /data-full-width="true"/);
  assert.match(root, /data-disabled=""/);
  assert.doesNotMatch(root, /data-multiple/);
  assert.match(tagById(html, 'theme-light'), /aria-pressed="false"/);
  assert.match(tagById(html, 'theme-dark'), /aria-pressed="false"/);
  assert.doesNotMatch(html, /ignored-top|wrong|ownerState=|slotProps=|slots=/);
});

test('BG-I1/X1 named forwarding/registered action roots preserve handlers, ref cleanup and child configuration', () => {
  const events = [];
  const received = [];
  const attached = [];
  const rootRef = (node) => {
    attached.push(node);

    return () => attached.push('cleanup');
  };
  const keyDown = (event) => events.push(event);
  const ForwardingRoot = (props) => {
    received.push(props);

    return createElement('section', { ...props, 'data-forwarding-root': '' });
  };

  function OwnRoot({ children: content, slotProps }) {
    received.push(slotProps.root);

    return createElement('section', { ...slotProps.root, 'data-own-root': '' }, content);
  }

  function ContextProbe() {
    const group = useContext(ButtonGroupContext);

    return createElement('button', { 'data-context-size': group.size, 'disabled': group.disabled }, 'Action');
  }

  registerSlotComponent(OwnRoot);

  for (const root of [ForwardingRoot, OwnRoot]) {
    const html = render(
      {
        selectionMode: 'none',
        defaultValue: undefined,
        size: 'large',
        disabled: true,
        slots: { root },
        slotProps: {
          root: {
            'aria-labelledby': 'action-label',
            'ref': rootRef,
            'onKeyDown': keyDown,
            'data-native-decoration': 'kept',
          },
        },
      },
      createElement(ContextProbe),
    );
    const native = received.at(-1);
    const event = new Event('keydown');
    const node = { native: 'root' };

    native.onKeyDown(event);
    native.ref(node)();
    assert.match(html, /^<span hidden=""><\/span><section /);
    assert.match(rootTag(html), /role="group"/);
    assert.match(rootTag(html), /data-native-decoration="kept"/);
    assert.match(rootTag(html), /aria-labelledby="action-label"/);
    assert.match(html, /data-context-size="large" disabled=""/);
    assert.doesNotMatch(html, /aria-pressed=|ownerState=|slotProps=|slots=/);
  }

  assert.equal(events.length, 2);
  assert.equal(attached.length, 4);
  assert.deepEqual(
    attached.filter((entryValue) => typeof entryValue === 'string'),
    ['cleanup', 'cleanup'],
  );
  assert.throws(() => render({ slotProps: { root: {} } }), /requires an accessible name/);
  assert.throws(
    () => render({ slotProps: { root: { 'aria-label': ' ', 'aria-labelledby': ' ' } } }),
    /requires an accessible name/,
  );
});

test('BG-S1/X1 selectable custom roots and nested multiple groups retain actual independent pressed state', () => {
  function OwnSelectionRoot({ children: content, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-own-selection-root': '' }, content);
  }

  registerSlotComponent(OwnSelectionRoot);

  const inner = createElement(
    ButtonGroup,
    {
      selectionMode: 'multiple',
      value: ['light', 'dark'],
      slotProps: { root: { 'aria-label': 'Inner' } },
    },
    children('inner'),
  );
  const content = [...children('outer'), createElement('div', { key: 'inner' }, inner)];

  for (const root of ['section', OwnSelectionRoot]) {
    const html = render({ value: 'dark', slots: { root } }, content);

    assert.match(html, /^<span hidden=""><\/span><section /);
    assert.equal((html.match(/data-md3-button-group=""/g) ?? []).length, 2);
    assert.match(tagById(html, 'outer-light'), /aria-pressed="false"/);
    assert.match(tagById(html, 'outer-dark'), /aria-pressed="true"/);
    assert.match(tagById(html, 'inner-light'), /aria-pressed="true"/);
    assert.match(tagById(html, 'inner-dark'), /aria-pressed="true"/);
    assert.match(html, /data-multiple=""/);
  }
});

test('BG-I1/S1 direction/native ref reach the primitive; allowEmpty, cancellation and callback shapes survive', () => {
  const calls = [];
  const rootRef = () => {};
  const nativeKey = (event) => calls.push(event.type);
  const { primitive, direction } = captureGroup({
    value: 'light',
    slotProps: { root: { 'aria-label': 'Direction', 'ref': rootRef, 'onKeyDown': nativeKey, 'dir': 'rtl' } },
    onChange: (event, next) => {
      calls.push(next);

      if (next === 'dark') {
        return false;
      }

      if (next === 'light') {
        event.preventDefault();
      }

      return undefined;
    },
  });

  assert.equal(direction, 'rtl');
  assert.equal(primitive.props.dir, 'rtl');
  assert.equal(primitive.props.ref, rootRef);
  primitive.props.onKeyDown(new Event('keydown'));

  let cancelled = 0;
  const cancel = () => {
    cancelled += 1;
  };

  for (const next of [['dark'], ['light'], []]) {
    primitive.props.onValueChange(next, { event: new Event('selection', { cancelable: true }), cancel });
  }

  assert.equal(cancelled, 3);
  assert.deepEqual(calls, ['keydown', 'dark', 'light']);

  const emptyCalls = [];
  const permitted = captureGroup({ allowEmpty: true, onChange: (_event, next) => emptyCalls.push(next) }).primitive;

  permitted.props.onValueChange([], { event: new Event('selection'), cancel });
  assert.deepEqual(emptyCalls, [null]);

  const multipleCalls = [];
  const multiple = captureGroup({
    selectionMode: 'multiple',
    onChange: (_event, next) => multipleCalls.push(next),
  }).primitive;
  const prevented = new Event('selection', { cancelable: true });

  prevented.preventDefault();
  multiple.props.onValueChange(['light', 'dark'], { event: prevented, cancel });
  multiple.props.onValueChange([], { event: new Event('selection'), cancel });
  assert.deepEqual(multipleCalls, [['light', 'dark'], []]);
  assert.equal(cancelled, 3);
});
