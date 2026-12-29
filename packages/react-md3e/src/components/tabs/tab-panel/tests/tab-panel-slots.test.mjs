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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-tab-panel-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'tab-panel-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./tab-panel-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source-only TabPanel runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { TabPanel, tabPanelClasses, tabPanelTokens, BaseTabs, registerSlotComponent } = await import(
  pathToFileURL(runtimePath)
);
const render = (props = {}, selected = 'flights') =>
  renderToStaticMarkup(
    createElement(
      BaseTabs.Root,
      { value: selected },
      createElement(
        BaseTabs.List,
        { 'aria-label': 'Travel views' },
        createElement(BaseTabs.Tab, { value: 'flights' }, 'Flights'),
        createElement(BaseTabs.Tab, { value: 'hotels' }, 'Hotels'),
      ),
      createElement(TabPanel, { value: 'flights', children: 'Flight panel', ...props }),
    ),
  );

function capturePanel(props) {
  let primitive;

  function Probe() {
    primitive = TabPanel(props);

    return null;
  }

  renderToStaticMarkup(createElement(Probe));

  return primitive;
}

const rootTag = (html) => html.match(/<div\b[^>]*role="tabpanel"[^>]*>/)?.[0];
const state = {
  hidden: false,
  orientation: 'horizontal',
  tabActivationDirection: 'none',
  transitionStatus: 'idle',
};

test('TP-G1/L1/V1 default root and content stay on the actual primitive panel', () => {
  const html = render();
  const root = rootTag(html);

  assert.ok(root);
  assert.match(root, /id="[^"]+"/);
  assert.match(root, /class="[^"]+"/);
  assert.match(root, new RegExp(`\\b${tabPanelClasses.root}\\b`));
  assert.match(root, /tabindex="0"/);
  assert.equal((html.match(/role="tabpanel"/g) ?? []).length, 1);
  assert.match(html, /role="tabpanel"[^>]*>Flight panel<\/div>/);
  assert.doesNotMatch(root, /hidden=""|inert=""/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=|data-md3-tab-panel/);
});

test('TP-S1 inactive and null selection preserve primitive unmount and keepMounted semantics', () => {
  const inactive = render({}, 'hotels');
  const kept = render({ keepMounted: true }, 'hotels');
  const empty = render({}, null);
  const keptEmpty = render({ keepMounted: true }, null);

  assert.equal(rootTag(inactive), undefined);
  assert.doesNotMatch(inactive, /Flight panel/);
  assert.equal(rootTag(empty), undefined);

  for (const html of [kept, keptEmpty]) {
    const root = rootTag(html);

    assert.match(root, /hidden=""/);
    assert.match(root, /inert=""/);
    assert.match(root, /tabindex="-1"/);
    assert.match(root, /id="[^"]+"/);
    assert.match(root, new RegExp(`\\b${tabPanelClasses.root}\\b`));
    assert.match(html, />Flight panel<\/div>/);
  }
});

test('TP-S1/M1 root callbacks use actual primitive lifecycle and cannot replace primitive semantics', () => {
  const seen = [];
  const primitive = capturePanel({
    value: 'flights',
    children: 'Flight panel',
    keepMounted: true,
    slotProps: {
      root: (ownerState) => {
        seen.push(ownerState);

        return {
          'className': 'consumer-panel',
          'style': { color: 'red' },
          'role': 'button',
          'hidden': false,
          'inert': false,
          'tabIndex': 77,
          'data-hidden': 'wrong',
          'data-ending-style': 'wrong',
          'data-orientation': 'wrong',
          'data-index': 'wrong',
          'children': 'Replaced',
        };
      },
    },
  });
  const attributes = {
    'id': 'generated-panel',
    'role': 'tabpanel',
    'hidden': false,
    'inert': true,
    'tabIndex': -1,
    'className': 'primitive-class',
    'style': { padding: 8 },
    'children': 'Flight panel',
    'data-hidden': undefined,
    'data-ending-style': '',
    'data-orientation': 'horizontal',
    'data-index': 1,
  };
  // A closing panel can remain rendered before its exit completes. Hidden is not selected.
  const element = primitive.props.render(attributes, {
    ...state,
    transitionStatus: 'ending',
    tabActivationDirection: 'left',
  });

  assert.equal(primitive.type, BaseTabs.Panel);
  assert.equal(primitive.props.keepMounted, true);
  assert.equal(seen.length, 1);
  assert.deepEqual(seen[0], {
    value: 'flights',
    children: 'Flight panel',
    keepMounted: true,
    hidden: false,
    orientation: 'horizontal',
    activationDirection: 'left',
    transitionStatus: 'ending',
  });
  assert.equal(element.type, 'div');
  assert.equal(element.props.id, 'generated-panel');
  assert.equal(element.props.role, 'tabpanel');
  assert.equal(element.props.hidden, false);
  assert.equal(element.props.inert, true);
  assert.equal(element.props.tabIndex, -1);
  assert.equal(element.props['data-hidden'], undefined);
  assert.equal(element.props['data-ending-style'], '');
  assert.equal(element.props['data-orientation'], 'horizontal');
  assert.equal(element.props['data-index'], 1);
  assert.match(element.props.className, /primitive-class/);
  assert.match(element.props.className, /consumer-panel/);
  assert.deepEqual(element.props.style, { padding: 8, color: 'red' });
  assert.equal(element.props.children, 'Flight panel');
});

test('TP-X1/V1 registered own-only replacements receive native root props and children', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const html = render({
    slots: { root: OwnRoot },
    slotProps: {
      root: {
        'className': 'consumer-panel',
        'data-testid': 'flights-panel',
        'dir': 'rtl',
        'aria-labelledby': 'flights-heading',
      },
    },
  });
  const root = rootTag(html);

  assert.match(root, /data-own-root=""/);
  assert.match(root, /data-testid="flights-panel"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /aria-labelledby="flights-heading"/);
  assert.match(root, /consumer-panel/);
  assert.match(root, new RegExp(`\\b${tabPanelClasses.root}\\b`));
  assert.match(html, />Flight panel<\/div>/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('TP-CSS-01/03 native and forwarding replacements retain root classes and inline token controls without a wrapper', () => {
  function ForwardingRoot(props) {
    return createElement('section', props);
  }

  for (const Root of ['section', ForwardingRoot]) {
    const html = render({
      slots: { root: Root },
      slotProps: {
        root: ({ hidden }) => ({
          'className': hidden ? 'consumer-hidden' : 'consumer-visible',
          'style': {
            [tabPanelTokens.focusOutlineColor]: '#123456',
            [tabPanelTokens.focusOutlineWidth]: '4px',
            [tabPanelTokens.focusOutlineOffset]: '-4px',
          },
          'aria-label': 'Flight results',
        }),
      },
    });
    const panel = html.match(/<section\b[^>]*role="tabpanel"[^>]*>/)?.[0];

    assert.ok(panel);
    assert.match(panel, new RegExp(`\\b${tabPanelClasses.root}\\b`));
    assert.match(panel, /consumer-visible/);
    assert.match(panel, /--md-comp-tab-panel-focus-outline-color:#123456/);
    assert.match(panel, /--md-comp-tab-panel-focus-outline-width:4px/);
    assert.match(panel, /--md-comp-tab-panel-focus-outline-offset:-4px/);
    assert.match(panel, /aria-label="Flight results"/);
    assert.match(panel, /id="[^"]+"/);
    assert.equal((html.match(/<section\b/g) ?? []).length, 1);
    assert.match(html, /role="tabpanel"[^>]*>Flight panel<\/section>/);
  }
});

test('TP-I1 consumer events compose once and both registration and consumer refs retain cleanup', () => {
  const calls = [];
  const node = { id: 'panel-node' };
  const reference = (label) => (input) => {
    calls.push([label, input]);

    return () => calls.push([`${label}-cleanup`]);
  };
  const primitive = capturePanel({
    value: 'flights',
    slotProps: {
      root: {
        ref: reference('consumer-ref'),
        onKeyDown: (input) => {
          calls.push(['consumer-event']);
          input.preventDefault();
        },
      },
    },
  });
  const element = primitive.props.render(
    {
      ref: reference('primitive-ref'),
      onKeyDown: (input) => calls.push(['primitive-event', input.defaultPrevented]),
    },
    state,
  );
  const event = new Event('keydown', { cancelable: true });

  element.props.onKeyDown(event);

  const cleanup = element.props.ref(node);

  cleanup();
  assert.deepEqual(calls, [
    ['consumer-event'],
    ['primitive-event', true],
    ['primitive-ref', node],
    ['consumer-ref', node],
    ['primitive-ref-cleanup'],
    ['consumer-ref-cleanup'],
  ]);
});

test('TP-X1 #154 static panel IDs work but live callbacks cannot replace registration', () => {
  assert.match(rootTag(render({ slotProps: { root: { id: 'custom-panel' } } })), /id="custom-panel"/);
  assert.throws(
    () => render({ slotProps: { root: () => ({ id: 'custom-panel', className: 'consumer' }) } }),
    /callback cannot set id/,
  );

  const primitive = capturePanel({
    value: 'flights',
    keepMounted: true,
    slotProps: { root: () => ({ id: undefined }) },
  });

  for (const hidden of [false, true, false]) {
    const element = primitive.props.render({ id: 'registered-panel', hidden }, { ...state, hidden });

    assert.equal(element.props.id, 'registered-panel');
    assert.equal(element.props.hidden, hidden);
  }
});

test('TP-X1 explicit ARIA names remain supported without divergent panel identity', () => {
  const attributes = { 'id': 'registered-panel', 'aria-labelledby': 'automatic-tab' };
  const named = capturePanel({ value: 'flights', slotProps: { root: { 'aria-label': 'Flight results' } } });
  const labelled = capturePanel({
    value: 'flights',
    slotProps: { root: { 'aria-label': 'Flight results', 'aria-labelledby': 'explicit-tab' } },
  });
  const namedElement = named.props.render(attributes, state);
  const labelledElement = labelled.props.render(attributes, state);

  assert.equal(namedElement.props.id, 'registered-panel');
  assert.equal(namedElement.props['aria-label'], 'Flight results');
  assert.equal(namedElement.props['aria-labelledby'], undefined);
  assert.equal(labelledElement.props.id, 'registered-panel');
  assert.equal(labelledElement.props['aria-labelledby'], 'explicit-tab');
});
