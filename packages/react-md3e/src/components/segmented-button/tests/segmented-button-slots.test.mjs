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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-segmented-button-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'segmented-button-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./segmented-button-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Keep the generated JSX runtime aligned with the already imported React/server renderer.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'A source-only SegmentedButton runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { SegmentedButton, ButtonSegment, registerSlotComponent, segmentedButtonClasses, segmentedButtonTokens } =
  await import(pathToFileURL(runtimePath));
const named = { root: { 'aria-label': 'Calendar view' } };
const children = () => [
  createElement(ButtonSegment, { key: 'day', value: 'day' }, 'Day'),
  createElement(ButtonSegment, { key: 'week', value: 'week' }, 'Week'),
  createElement(ButtonSegment, { key: 'month', value: 'month', disabled: true }, 'Month'),
];
const render = (props = {}, content = children()) =>
  renderToStaticMarkup(createElement(SegmentedButton, { defaultValue: 'week', slotProps: named, ...props }, content));
const rootTag = (html) => html.match(/<(?:div|section)\b[^>]*data-md3-segmented-button=""[^>]*>/)?.[0];
const buttonTag = (html, value) =>
  [...html.matchAll(/(<button\b[^>]*>)([\s\S]*?)<\/button>/g)].find((match) =>
    match[2].includes(`>${value[0].toUpperCase()}${value.slice(1)}</span>`),
  )?.[1];
const selectedInputs = (html) =>
  [...html.matchAll(/<input\b[^>]*name="view"[^>]*>/g)]
    .map((match) => match[0])
    .filter((tag) => !tag.includes('disabled=""'));

function captureGroup(props = {}) {
  let primitive;
  let direction;

  function Probe() {
    const tree = SegmentedButton({ slotProps: named, ...props });

    direction = tree.props.direction;
    primitive = tree.props.children.props.children;

    return tree;
  }

  renderToStaticMarkup(createElement(Probe));

  return { primitive, direction };
}

test('SB-G1/L1/S1 default root preserves direct segments, actual selection and form anchors', () => {
  const html = render({ name: 'view', form: 'calendar' });
  const root = rootTag(html);

  assert.match(html, /^<div /);
  assert.equal((html.match(/data-md3-segmented-button=""/g) ?? []).length, 1);
  assert.match(root, /role="radiogroup"/);
  assert.match(root, /aria-label="Calendar view"/);
  assert.match(root, /data-full-width="false"/);
  assert.match(root, /data-selection-mode="single"/);
  assert.match(root, /data-orientation="horizontal"/);
  assert.ok(
    root
      .match(/class="([^"]+)"/)[1]
      .split(/\s+/)
      .includes(segmentedButtonClasses.root),
  );
  assert.ok(
    !root
      .match(/class="([^"]+)"/)[1]
      .split(/\s+/)
      .includes(segmentedButtonClasses.fullWidth),
  );
  assert.match(html, /data-md3-segmented-button=""[^>]*><span hidden=""><\/span><button /);
  assert.match(buttonTag(html, 'day'), /aria-checked="false"/);
  assert.match(buttonTag(html, 'week'), /aria-checked="true"/);
  assert.equal(selectedInputs(html).length, 1);
  assert.match(selectedInputs(html)[0], /value="week"/);
  assert.match(selectedInputs(html)[0], /form="calendar"/);
  assert.match(html, /<input[^>]*type="hidden"[^>]*form="calendar"[^>]*disabled=""\/>/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('SB-S1/V1/X1 root callback sees accepted initial values and protects group semantics', () => {
  const seen = [];
  const html = render({
    selectionMode: 'multiple',
    value: ['day', 'week', 'month'],
    disabled: true,
    readOnly: true,
    fullWidth: true,
    name: 'view',
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: (state) => {
        seen.push(state);

        return {
          'aria-label': 'Chosen views',
          'aria-disabled': false,
          'aria-readonly': false,
          'aria-multiselectable': true,
          'className': 'consumer-group',
          'style': { padding: 12 },
          'dir': 'rtl',
          'role': 'navigation',
          'data-md3-segmented-button': 'wrong',
          'data-selection-mode': 'wrong',
          'data-full-width': false,
          'data-disabled': 'wrong',
          'data-multiple': 'wrong',
          'data-orientation': 'wrong',
        };
      },
    },
  });
  const root = rootTag(html);

  assert.equal(seen.length, 1);
  assert.equal(seen[0].selectionMode, 'multiple');
  assert.deepEqual(seen[0].value, ['day', 'week', 'month']);
  assert.equal(seen[0].defaultValue, 'week');
  assert.equal(seen[0].disabled, true);
  assert.equal(seen[0].readOnly, true);
  assert.equal(seen[0].fullWidth, true);
  assert.equal(seen[0].allowEmpty, false);
  assert.equal(seen[0].hideSelectionIndicator, false);
  assert.equal(seen[0].name, 'view');
  assert.match(root, /aria-label="Chosen views"/);
  assert.match(root, /class="[^"]*consumer-group[^"]*"/);
  assert.ok(
    root
      .match(/class="([^"]+)"/)[1]
      .split(/\s+/)
      .includes(segmentedButtonClasses.fullWidth),
  );
  assert.ok(root.match(/class="([^"]+)"/)[1].split(/\s+/).length > 1);
  assert.match(root, /style="padding:12px"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /role="group"/);
  assert.match(root, /aria-disabled="true"/);
  assert.match(root, /data-selection-mode="multiple"/);
  assert.match(root, /data-full-width="true"/);
  assert.match(root, /data-disabled=""/);
  assert.match(root, /data-multiple=""/);
  assert.doesNotMatch(root, /aria-readonly|aria-multiselectable/);
  assert.equal(selectedInputs(html).length, 0);
  assert.doesNotMatch(html, /ignored-top|wrong|ownerState=|slotProps=|slots=/);
});

test('SB-G1/I1/X1 native and registered own-only root replacements retain actual family composition', () => {
  const received = [];
  const nativeRef = () => {};

  function ForwardingRoot(props) {
    received.push(props);

    return createElement('section', { ...props, 'data-forwarding-root': '' });
  }

  function OwnRoot({ children: content, slotProps }) {
    received.push(slotProps.root);

    return createElement('section', { ...slotProps.root, 'data-own-root': '' }, content);
  }

  registerSlotComponent(OwnRoot);

  for (const root of ['section', ForwardingRoot, OwnRoot]) {
    const html = render({
      slots: { root },
      name: 'view',
      value: 'day',
      fullWidth: true,
      slotProps: {
        root: {
          'aria-labelledby': 'calendar-heading',
          'ref': nativeRef,
          'className': 'consumer-replacement',
          'style': { [segmentedButtonTokens.outlineWidth]: '2px' },
          'data-native-decoration': 'kept',
        },
      },
    });

    assert.match(html, /^<section /);
    assert.match(rootTag(html), /aria-labelledby="calendar-heading"/);
    assert.match(rootTag(html), /data-native-decoration="kept"/);
    assert.deepEqual(
      rootTag(html)
        .match(/class="([^"]+)"/)[1]
        .split(/\s+/)
        .filter((name) => name === 'consumer-replacement' || Object.values(segmentedButtonClasses).includes(name))
        .sort(),
      ['consumer-replacement', ...Object.values(segmentedButtonClasses)].sort(),
    );
    assert.match(rootTag(html), /style="--md-comp-segmented-button-outline-width:2px"/);
    assert.match(html, /data-md3-segmented-button=""[^>]*><span hidden=""><\/span><button /);
    assert.match(buttonTag(html, 'day'), /aria-checked="true"/);
    assert.match(buttonTag(html, 'week'), /aria-checked="false"/);
    assert.equal(selectedInputs(html).length, 1);
    assert.match(selectedInputs(html)[0], /value="day"/);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);

    if (root !== 'section') {
      assert.equal(typeof received.at(-1).ref, 'function');
    }
  }

  assert.throws(() => render({ slotProps: { root: {} } }), /requires a non-empty aria-label or aria-labelledby/);
  assert.throws(
    () => render({ slotProps: { root: { 'aria-label': ' ', 'aria-labelledby': ' ' } } }),
    /requires a non-empty aria-label or aria-labelledby/,
  );
});

test('SB-S1/X1 single null and multiple enabled successful values retain their canonical shapes', () => {
  let nullableState;
  const empty = render({
    name: 'view',
    value: null,
    slotProps: {
      root: (state) => {
        nullableState = state;

        return named.root;
      },
    },
  });
  const multiple = render({ selectionMode: 'multiple', value: ['day', 'week', 'month'], name: 'view' });
  const readOnly = render({ readOnly: true });

  assert.equal(nullableState.value, null);
  assert.equal(selectedInputs(empty).length, 0);
  assert.deepEqual(
    selectedInputs(multiple).map((tag) => tag.match(/value="([^"]+)"/)[1]),
    ['day', 'week'],
  );
  assert.match(rootTag(multiple), /role="group"/);
  assert.match(rootTag(readOnly), /aria-readonly="true"/);
  assert.match(buttonTag(multiple, 'day'), /role="checkbox"/);
});

test('SB-I1/S1 nested direction/native props reach Base UI while veto and callback shapes survive', () => {
  const calls = [];
  const rootRef = () => {};
  const nativeKey = (event) => calls.push(event.type);
  const { primitive, direction } = captureGroup({
    value: 'week',
    slotProps: { root: { 'aria-label': 'Direction', 'ref': rootRef, 'onKeyDown': nativeKey, 'dir': 'rtl' } },
    onChange: (event, next) => {
      calls.push(next);

      if (next === 'day') {
        return false;
      }

      if (next === 'week') {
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

  for (const next of [['day'], ['week'], []]) {
    primitive.props.onValueChange(next, { event: new Event('selection', { cancelable: true }), cancel });
  }

  assert.equal(cancelled, 3);
  assert.deepEqual(calls, ['keydown', 'day', 'week']);

  const nullableCalls = [];
  const nullable = captureGroup({
    value: 'week',
    allowEmpty: true,
    onChange: (_event, next) => nullableCalls.push(next),
  }).primitive;

  nullable.props.onValueChange([], { event: new Event('selection'), cancel });
  assert.deepEqual(nullableCalls, [null]);

  const multipleCalls = [];
  const multiple = captureGroup({
    selectionMode: 'multiple',
    value: ['week'],
    onChange: (_event, next) => multipleCalls.push(next),
  }).primitive;
  const prevented = new Event('selection', { cancelable: true });

  prevented.preventDefault();
  multiple.props.onValueChange(['day', 'week'], { event: prevented, cancel });
  multiple.props.onValueChange([], { event: new Event('selection'), cancel });
  assert.deepEqual(multipleCalls, [['day', 'week'], []]);
  assert.equal(cancelled, 3);

  const readonlyCalls = [];
  const readonly = captureGroup({
    readOnly: true,
    onChange: (_event, next) => readonlyCalls.push(next),
  }).primitive;

  readonly.props.onValueChange(['day'], { event: new Event('selection'), cancel });
  assert.deepEqual(readonlyCalls, []);
  assert.equal(cancelled, 4);
});
