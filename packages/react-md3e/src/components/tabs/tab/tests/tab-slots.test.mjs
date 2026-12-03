import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-tab-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'tab-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./tab-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source-only Tab runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Tab, BaseTabs, registerSlotComponent } = await import(pathToFileURL(runtimePath));
const render = (props = {}, selected = 'flights') =>
  renderToStaticMarkup(
    createElement(
      BaseTabs.Root,
      { value: selected },
      createElement(
        BaseTabs.List,
        { 'aria-label': 'Travel views' },
        createElement(Tab, { value: 'flights', label: 'Flights', ...props }),
        createElement(BaseTabs.Tab, { value: 'hotels' }, 'Hotels'),
      ),
      createElement(BaseTabs.Panel, { value: 'flights', keepMounted: true }, 'Flight panel'),
    ),
  );
const rootTag = (html) => html.match(/<button\b[^>]*data-md3-tab=""[^>]*>/)?.[0];

function capturePrimitive(props = {}) {
  let captured;

  function Probe() {
    captured = Tab({ value: 'flights', label: 'Flights', ...props });

    return captured;
  }

  renderToStaticMarkup(
    createElement(
      BaseTabs.Root,
      { value: 'flights' },
      createElement(BaseTabs.List, { 'aria-label': 'Travel views' }, createElement(Probe)),
    ),
  );

  return captured;
}

const state = { disabled: false, active: true, orientation: 'horizontal', tabActivationDirection: 'none' };
const event = (kind) => {
  const nativeEvent = new Event(kind, { cancelable: true });

  return {
    nativeEvent,
    currentTarget: { closest: () => null },
    get defaultPrevented() {
      return nativeEvent.defaultPrevented;
    },
    preventDefault() {
      nativeEvent.preventDefault();
    },
  };
};

test('TB-G1/L1 default Tab retains button semantics, direct decorative parts and label precedence', () => {
  const html = render({ icon: '◇', badge: '3', children: 'Ignored child' });
  const root = rootTag(html);

  assert.match(root, /role="tab"/);
  assert.match(root, /type="button"/);
  assert.match(root, /aria-selected="true"/);
  assert.equal((html.match(/data-md3-tab=""/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-tab-focus-ring=""/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-tab-content=""/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-tab-label=""/g) ?? []).length, 1);
  assert.ok(html.indexOf('◇') < html.indexOf('Flights'));
  assert.ok(html.indexOf('Flights') < html.indexOf('>3<'));
  assert.doesNotMatch(html, /Ignored child|ownerState=|slotProps=|slots=/);
});

test('TB-S1/V1 every mounted slot callback receives actual primitive selection once and preserves markers', () => {
  const seen = new Map();
  const markers = {
    root: 'data-md3-tab',
    content: 'data-md3-tab-content',
    label: 'data-md3-tab-label',
    focusRing: 'data-md3-tab-focus-ring',
  };
  const prop = (part) => (ownerState) => {
    const states = seen.get(part) ?? [];

    states.push(ownerState);
    seen.set(part, states);

    return {
      'className': `consumer-${part}`,
      'data-part': part,
      ...(markers[part] ? { [markers[part]]: 'wrong' } : {}),
      'aria-hidden': false,
      'tabIndex': 99,
      ...(part === 'root' ? { 'role': 'button', 'type': 'submit', 'aria-selected': true, 'disabled': true } : {}),
    };
  };
  const parts = ['root', 'content', 'icon', 'label', 'badge', 'ripple', 'focusRing'];
  const html = render(
    {
      disabled: true,
      icon: '◇',
      badge: '3',
      slotProps: Object.fromEntries(parts.map((part) => [part, prop(part)])),
    },
    'hotels',
  );
  const root = rootTag(html);

  for (const part of parts) {
    assert.equal(seen.get(part).length, 1);
    assert.equal(seen.get(part)[0].selected, false);
    assert.equal(seen.get(part)[0].disabled, true);
    assert.equal(seen.get(part)[0].value, 'flights');
    assert.equal(seen.get(part)[0].label, 'Flights');
    assert.equal(seen.get(part)[0].orientation, 'horizontal');
    assert.match(html, new RegExp(`consumer-${part}`));
  }

  assert.match(root, /role="tab"/);
  assert.match(root, /type="button"/);
  assert.match(root, /aria-selected="false"/);
  assert.match(root, /aria-disabled="true"/);
  assert.doesNotMatch(root, /(?:^|\s)disabled=""|tabindex="99"/);
  assert.doesNotMatch(
    html,
    /tabindex="99"|data-md3-tab-content="wrong"|data-md3-tab-label="wrong"|data-md3-tab-focus-ring="wrong"/,
  );
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('TB-X1/I1 registered native roots and inner replacements retain children, decorations and composed ref cleanup', () => {
  const received = new Map();
  const refs = [];
  const cleanup = [];
  const slotRef = (part) => (node) => {
    refs.push([part, node]);

    return () => cleanup.push(part);
  };

  function OwnRoot({ children, slotProps }) {
    received.set('root', slotProps.root);

    return createElement('button', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  function OwnLabel({ children, slotProps }) {
    received.set('label', slotProps.root);

    return createElement('span', { ...slotProps.root, 'data-own-label': '' }, children);
  }

  registerSlotComponent(OwnRoot);
  registerSlotComponent(OwnLabel);

  const html = render({
    slots: { root: OwnRoot, label: OwnLabel },
    slotProps: {
      root: { 'id': 'flights-tab', 'ref': slotRef('root'), 'data-native': 'root' },
      label: { 'ref': slotRef('label'), 'data-native': 'label' },
    },
  });
  const labelNode = { id: 'label-node' };
  const detachLabel = received.get('label').ref(labelNode);

  detachLabel();
  assert.match(rootTag(html), /id="flights-tab"/);
  assert.match(rootTag(html), /data-native="root"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /data-own-label=""/);
  assert.match(html, /data-native="label"/);
  assert.match(html, />Flights<\/span>/);
  assert.match(rootTag(html), /role="tab"[^>]*aria-selected="true"/);
  assert.deepEqual(refs, [['label', labelNode]]);
  assert.deepEqual(cleanup, ['label']);
});

test('TB-I1 click and focus consumers run once before primitive activation and standard prevention vetoes it', () => {
  const calls = [];
  let prevented = false;
  const primitive = capturePrimitive({
    slotProps: {
      root: {
        onClick: (input) => {
          calls.push('consumer-click');

          if (prevented) {
            input.preventDefault();
          }
        },
        onFocus: (input) => {
          calls.push('consumer-focus');

          if (prevented) {
            input.preventDefault();
          }
        },
      },
    },
  });
  const root = primitive.props.render(
    {
      id: 'registered-tab',
      role: 'tab',
      tabIndex: 0,
      onClick: () => calls.push('primitive-click'),
      onFocus: () => calls.push('primitive-focus'),
    },
    state,
  );

  root.props.onClick(event('click'));
  root.props.onFocus(event('focus'));
  prevented = true;
  root.props.onClick(event('click'));
  root.props.onFocus(event('focus'));
  assert.deepEqual(calls, [
    'consumer-click',
    'primitive-click',
    'consumer-focus',
    'primitive-focus',
    'consumer-click',
    'consumer-focus',
  ]);
});

test('TB-I1 native root refs preserve primitive and consumer React 19 cleanups and native metadata', () => {
  const refs = [];
  const cleanup = [];
  const ref = (kind) => (node) => {
    refs.push([kind, node]);

    return () => cleanup.push(kind);
  };
  const primitive = capturePrimitive({
    slotProps: { root: { id: 'custom-tab', ref: ref('consumer'), style: { color: 'red' } } },
  });
  const root = primitive.props.render(
    {
      'id': 'custom-tab',
      'role': 'tab',
      'tabIndex': 0,
      'ref': ref('primitive'),
      'aria-selected': true,
      'aria-controls': 'registered-panel',
      'style': { padding: 4 },
    },
    state,
  );
  const node = { id: 'tab-node' };
  const detach = root.props.ref(node);

  detach();
  assert.equal(root.props.id, 'custom-tab');
  assert.equal(root.props.tabIndex, 0);
  assert.equal(root.props['aria-controls'], 'registered-panel');
  assert.equal(root.props.style.color, 'red');
  assert.equal(root.props.style.padding, 4);
  assert.deepEqual(refs, [
    ['primitive', node],
    ['consumer', node],
  ]);
  assert.deepEqual(cleanup, ['primitive', 'consumer']);
});

test('TB-X1 static IDs reach primitive registration, explicit controls stay meaningful and callback IDs fail clearly', () => {
  const primitive = capturePrimitive({
    slotProps: { root: { 'id': 'flights-tab', 'aria-controls': 'flights-panel' } },
  });
  const html = render({ slotProps: { root: { 'id': 'flights-tab', 'aria-controls': 'flights-panel' } } });

  assert.equal(primitive.props.id, 'flights-tab');
  assert.match(rootTag(html), /id="flights-tab"/);
  assert.match(rootTag(html), /aria-controls="flights-panel"/);
  assert.throws(
    () => render({ slotProps: { root: () => ({ id: 'unregistered-tab' }) } }),
    /static slotProps.root object/,
  );
  assert.throws(() => render({ label: undefined, children: undefined, icon: '◇' }), /icon-only Tab requires/);
  assert.doesNotThrow(() =>
    render({ label: undefined, icon: '◇', slotProps: { root: () => ({ 'aria-label': 'Flights' }) } }),
  );
  assert.doesNotThrow(() =>
    render({ label: undefined, icon: '◇', slotProps: { root: { 'aria-labelledby': 'external-label' } } }),
  );
});
