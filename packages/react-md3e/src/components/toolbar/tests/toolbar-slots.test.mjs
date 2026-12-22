import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-toolbar-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'toolbar-slot-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0toolbar-source-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0toolbar-source-style:')) {
          const content = readFileSync(id.slice('\0toolbar-source-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./toolbar-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Keep generated JSX runtime selection aligned with the statically imported React renderer.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'The source Toolbar runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  Toolbar,
  toolbarClasses,
  toolbarTokens,
  ToolbarBehavior,
  mergeToolbarBehaviorProps,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const named = { root: { 'aria-label': 'Document tools' } };
const render = (props = {}, content = 'Content') =>
  renderToStaticMarkup(createElement(Toolbar, { slotProps: named, ...props }, content));
const tag = (html, marker) => html.match(new RegExp(`<[^>]*${marker}[^>]*>`))?.[0];
const assertClasses = (element, expected) =>
  assert.deepEqual(
    element
      .match(/class="([^"]*)"/)?.[1]
      .split(/\s+/)
      .sort(),
    [...expected].sort(),
  );

test('TB-SLOT-02/05/08 passive root/frame and named controls retain existing anatomy and boundary', () => {
  const props = { keyboardNavigation: false, slotProps: named, leading: 'Leading', trailing: 'Trailing' };
  const tree = Toolbar({ ...props, children: 'Content' });
  const html = render(props);

  assert.equal(tree.type, 'div');
  assert.equal(tree.props.children.type, 'div');
  assert.notEqual(tree.props.children.type, ToolbarBehavior);
  assert.match(tag(html, 'data-md3-toolbar=""'), /class="source-toolbarRoot md3e-Toolbar-root\b/);
  assert.doesNotMatch(tag(html, 'data-md3-toolbar=""'), /aria-label=|role=/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /role="group"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /aria-label="Document tools"/);
  assert.equal((html.match(/aria-label=/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-toolbar-surface=/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-toolbar-region=/g) ?? []).length, 3);
  assert.match(html, /data-md3-toolbar-region="leading"[^>]*>Leading/);
  assert.match(html, /data-md3-toolbar-region="middle"[^>]*>Content/);
  assert.match(html, /data-md3-toolbar-region="trailing"[^>]*>Trailing/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('TB-SLOT-03/04/06 all existing wrappers replace/decorate once with normalized parent configuration', () => {
  const calls = [];
  const slotProps = Object.fromEntries(
    ['root', 'controls', 'surface', 'leading', 'middle', 'primaryAction', 'trailing', 'fab'].map((name) => [
      name,
      (state) => {
        calls.push({ name, state });

        return {
          ...(name === 'root' ? { 'aria-label': 'Configured tools' } : {}),
          'data-slot-copy': name,
          'className': `consumer-${name}`,
          'style': { opacity: 0.9 },
        };
      },
    ]),
  );
  const html = render({
    variant: 'floating',
    orientation: 'vertical',
    color: 'vibrant',
    defaultExpanded: false,
    leading: 'Leading',
    trailing: 'Trailing',
    primaryAction: 'Primary',
    fab: 'FAB',
    slots: {
      root: 'section',
      controls: 'section',
      surface: 'article',
      leading: 'aside',
      middle: 'main',
      primaryAction: 'section',
      trailing: 'footer',
      fab: 'aside',
    },
    slotProps,
  });

  assert.deepEqual(calls.map(({ name }) => name).sort(), [
    'controls',
    'fab',
    'leading',
    'primaryAction',
    'root',
    'surface',
    'trailing',
  ]);
  assert.equal(new Set(calls.map(({ name }) => name)).size, calls.length);

  for (const { state } of calls) {
    assert.equal(state.variant, 'floating');
    assert.equal(state.orientation, 'vertical');
    assert.equal(state.color, 'vibrant');
    assert.equal(state.expanded, false);
    assert.equal(state.hasFab, true);
    assert.equal(state.hasPrimary, true);
    assert.equal(state.fullWidth, false);
    assert.equal(state.elevation, 3);
  }

  assert.match(html, /^<section /);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /^<section /);
  assert.match(tag(html, 'data-md3-toolbar-surface'), /^<article /);
  assert.match(tag(html, 'data-md3-toolbar-region="leading"'), /^<aside /);
  assert.match(tag(html, 'data-md3-toolbar-region="primary"'), /^<section /);
  assert.match(tag(html, 'data-md3-toolbar-region="trailing"'), /^<footer /);
  assert.match(tag(html, 'data-md3-toolbar-fab'), /^<aside /);
  assert.doesNotMatch(html, /data-md3-toolbar-region="middle"/);
  assert.match(html, />LeadingContent<\/aside>/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /role="toolbar"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /aria-orientation="vertical"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /aria-label="Configured tools"/);
  assertClasses(tag(html, 'data-md3-toolbar-surface'), [
    'source-toolbarSurface',
    toolbarClasses.surface,
    'consumer-surface',
  ]);
  assertClasses(tag(html, 'data-md3-toolbar-region="primary"'), [
    'source-toolbarRegion',
    toolbarClasses.primaryAction,
    'consumer-primaryAction',
  ]);
  assertClasses(tag(html, 'data-md3-toolbar-fab'), ['source-toolbarFab', toolbarClasses.fab, 'consumer-fab']);
});

test('TB-SLOT-03/05/08 registered native replacements preserve static children, handlers, refs and cleanup transport', () => {
  const captured = new Map();
  const calls = [];
  const runtimeConsole = globalThis.console;
  const errors = [];
  const originalError = runtimeConsole.error;

  function OwnPart({ slotProps, children }) {
    captured.set(slotProps.root['data-part'], slotProps.root);

    return createElement('div', slotProps.root, children);
  }

  registerSlotComponent(OwnPart);

  const slotProps = Object.fromEntries(
    ['root', 'controls', 'surface', 'middle'].map((part) => [
      part,
      {
        ...(part === 'root' ? { 'aria-labelledby': 'commands-label', 'dir': 'rtl' } : {}),
        'data-part': part,
        'ref': (node) => {
          calls.push(`attach:${part}:${node.name}`);

          return () => calls.push(`cleanup:${part}`);
        },
        'onClick': () => calls.push(`click:${part}`),
      },
    ]),
  );

  try {
    runtimeConsole.error = (...args) => errors.push(args);

    const html = render({
      keyboardNavigation: false,
      slots: { root: OwnPart, controls: OwnPart, surface: OwnPart, middle: OwnPart },
      slotProps,
    });

    assert.match(html, /dir="rtl"/);
    assert.match(tag(html, 'data-md3-toolbar-controls'), /aria-labelledby="commands-label"/);
    assert.match(html, />Content<\/div>/);
    assert.deepEqual(errors, []);
  } finally {
    runtimeConsole.error = originalError;
  }

  for (const part of ['root', 'controls', 'surface', 'middle']) {
    const props = captured.get(part);
    const cleanup = props.ref({ name: part });

    assert.ok(props.className.split(/\s+/).includes(toolbarClasses[part]));
    props.onClick({});
    cleanup();
  }

  assert.equal(calls.length, 12);
  assert.deepEqual(calls.slice(0, 3), ['attach:root:root', 'click:root', 'cleanup:root']);
});

test('TB-SLOT-04/05 real Base UI controls keep roles, protected state and consumer handler veto', () => {
  let native;
  let keyCalls = 0;
  let focusCalls = 0;
  let primitivePrevented = false;
  const onKeyDown = (event) => {
    keyCalls += 1;
    event.preventDefault();
  };
  const onFocusCapture = (event) => {
    focusCalls += 1;
    event.preventDefault();
  };

  function Controls(props) {
    native = props;

    return createElement('div', props);
  }

  const html = render({
    variant: 'floating',
    defaultExpanded: false,
    primaryAction: 'Save',
    slots: { controls: Controls },
    slotProps: {
      ...named,
      controls: {
        'role': 'button',
        'tabIndex': 9,
        'data-expanded': 'incorrect',
        'data-hidden': true,
        onKeyDown,
        onFocusCapture,
      },
      surface: { 'data-has-primary': false, 'data-md3-toolbar-collapsible': 'incorrect' },
      leading: { 'inert': false, 'data-md3-toolbar-region': 'incorrect' },
      primaryAction: { 'data-md3-toolbar-persistent': 'incorrect' },
    },
  });

  assert.match(tag(html, 'data-md3-toolbar-controls'), /role="toolbar"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /tabindex="-1"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /data-expanded="false"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /data-hidden="false"/);
  assert.match(tag(html, 'data-md3-toolbar-surface'), /data-has-primary="true"/);
  assert.match(tag(html, 'data-md3-toolbar-region="leading"'), /inert=""/);
  assert.match(tag(html, 'data-md3-toolbar-region="primary"'), /data-md3-toolbar-persistent=""/);
  assert.doesNotMatch(html, /incorrect|ownerState=|slotProps=|slots=/);
  assert.equal(typeof native.ref, 'function');
  assert.equal(typeof native.onKeyDown, 'function');
  assert.equal(typeof native.onFocusCapture, 'function');

  const refCalls = [];
  const attributes = mergeToolbarBehaviorProps(
    {
      onKeyDown,
      onFocusCapture,
      ref: (node) => {
        refCalls.push(node);

        return () => refCalls.push('cleanup');
      },
    },
    {
      expanded: false,
      isHidden: false,
      keyboardNavigation: true,
      orientation: 'horizontal',
      loopFocus: true,
      onFocusCapture: (event) => assert.equal(event.defaultPrevented, true),
    },
  );

  const event = {
    defaultPrevented: false,
    preventDefault() {
      this.defaultPrevented = true;
    },
    preventBaseUIHandler() {
      primitivePrevented = true;
    },
  };

  attributes.onKeyDown(event);
  assert.equal(keyCalls, 1);
  assert.equal(primitivePrevented, true);
  event.defaultPrevented = false;
  attributes.onFocusCapture(event);
  assert.equal(focusCalls, 1);

  const node = { name: 'controls' };
  const cleanup = attributes.ref(node);

  cleanup();
  assert.deepEqual(refCalls, [node, 'cleanup']);
});

test('TB-SLOT-01/04/05 native top-level values are ignored and invalid configuration still fails early', () => {
  const html = render({ 'id': 'ignored', 'className': 'ignored', 'style': { color: 'red' }, 'aria-label': 'ignored' });

  assert.doesNotMatch(html, /ignored|color:red/);
  assert.throws(() => render({ slotProps: { root: { id: 'unnamed' } } }), /slotProps.root/);
  assert.throws(() => render({ slotProps: { root: () => ({ 'aria-label': '  ' }) } }), /non-empty/);
  assert.throws(() => render({ orientation: 'vertical' }), /horizontal/);
  assert.throws(() => render({ variant: 'floating', defaultExpanded: false }), /primaryAction or fab/);
  assert.throws(() => render({ variant: 'floating', scrollBehavior: 'collapse' }), /primaryAction or fab/);
  assert.throws(() => render({ scrollThreshold: NaN }), /positive finite/);
  assert.throws(() => render({ scrollThreshold: 0 }), /positive finite/);
  assert.throws(
    () => render({ variant: 'floating', scrollBehavior: 'hide', expanded: false, fab: 'FAB' }),
    /mutually exclusive/,
  );
});

test('TB-SLOT-05/08 registered Toolbar native root accepts primitive decorations without restoring native own props', () => {
  const html = renderToStaticMarkup(
    renderSlotElement(createElement(Toolbar, { keyboardNavigation: false, slotProps: named }, 'Commands'), {
      'id': 'composed-frame',
      'aria-describedby': 'commands-description',
      'data-composed-frame': '',
    }),
  );

  assert.match(tag(html, 'data-md3-toolbar=""'), /id="composed-frame"/);
  assert.match(tag(html, 'data-md3-toolbar=""'), /aria-describedby="commands-description"/);
  assert.match(tag(html, 'data-md3-toolbar=""'), /data-composed-frame=""/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /aria-label="Document tools"/);
});

test('TB-SLOT-04/05/08 registered controls retain the actual Base UI toolbar role, orientation, refs and children', () => {
  let native;

  function OwnControls({ slotProps, children }) {
    native = slotProps.root;

    return createElement('section', slotProps.root, children);
  }

  registerSlotComponent(OwnControls);

  const html = render({
    variant: 'floating',
    orientation: 'vertical',
    primaryAction: 'Publish',
    slots: { controls: OwnControls },
    slotProps: { ...named, controls: { 'id': 'actual-controls', 'role': 'button', 'aria-orientation': 'horizontal' } },
  });

  assert.match(tag(html, 'data-md3-toolbar-controls'), /^<section /);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /id="actual-controls"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /role="toolbar"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /aria-orientation="vertical"/);
  assert.match(tag(html, 'data-md3-toolbar-controls'), /aria-label="Document tools"/);
  assert.match(html, /data-md3-toolbar-region="primary"[^>]*>Publish/);
  assert.equal(typeof native.ref, 'function');
  assert.equal(typeof native.onKeyDown, 'function');
  assert.ok(native.className.split(/\s+/).includes(toolbarClasses.controls));
});

test('TB-CSS-01/03 stable native slots and normalized states merge without wrappers or inline defaults', () => {
  for (const keyboardNavigation of [false, true]) {
    const html = render({
      keyboardNavigation,
      dense: true,
      shape: 'rounded',
      leading: 'Leading',
      trailing: 'Trailing',
      slotProps: {
        ...named,
        root: {
          ...named.root,
          className: 'consumer-root',
          style: { [toolbarTokens.containerSize]: '72px', [toolbarTokens.dockedContainerShape]: '19px' },
        },
        controls: { className: 'consumer-controls' },
        middle: { className: 'consumer-middle' },
      },
    });
    const root = tag(html, 'data-md3-toolbar=""');
    const classes = root.match(/class="([^"]*)"/)[1].split(/\s+/);

    for (const expected of [
      toolbarClasses.root,
      toolbarClasses.docked,
      toolbarClasses.standard,
      toolbarClasses.horizontal,
      toolbarClasses.static,
      toolbarClasses.placementBottom,
      toolbarClasses.alignResponsive,
      toolbarClasses.fullWidth,
      toolbarClasses.rounded,
      toolbarClasses.dense,
      toolbarClasses.elevation0,
      'consumer-root',
    ]) {
      assert.ok(classes.includes(expected), `Missing actual outer-root class ${expected}.`);
    }

    for (const [part, marker] of [
      ['controls', 'data-md3-toolbar-controls'],
      ['surface', 'data-md3-toolbar-surface'],
      ['leading', 'data-md3-toolbar-region="leading"'],
      ['middle', 'data-md3-toolbar-region="middle"'],
      ['trailing', 'data-md3-toolbar-region="trailing"'],
    ]) {
      assert.ok(
        tag(html, marker)
          .match(/class="([^"]*)"/)[1]
          .split(/\s+/)
          .includes(toolbarClasses[part]),
      );
    }

    assert.equal((html.match(/<div\b/g) ?? []).length, 6, 'Only the six original native layout slots render.');
    assert.match(root, /style="--md-comp-toolbar-container-size:72px;--md-comp-toolbar-docked-container-shape:19px"/);
    assert.doesNotMatch(render({ keyboardNavigation }), /style=/, 'No public or private defaults are inline.');
  }

  const floating = render({
    variant: 'floating',
    color: 'vibrant',
    orientation: 'vertical',
    position: 'absolute',
    placement: 'start',
    align: 'end',
    elevation: 1,
    fabPosition: 'start',
    primaryAction: 'Primary',
    fab: 'Fab',
  });
  const classes = tag(floating, 'data-md3-toolbar=""')
    .match(/class="([^"]*)"/)[1]
    .split(/\s+/);

  for (const expected of [
    toolbarClasses.floating,
    toolbarClasses.vibrant,
    toolbarClasses.vertical,
    toolbarClasses.absolute,
    toolbarClasses.placementStart,
    toolbarClasses.alignEnd,
    toolbarClasses.elevation1,
    toolbarClasses.withPrimary,
    toolbarClasses.withFab,
    toolbarClasses.fabPositionStart,
  ]) {
    assert.ok(classes.includes(expected), `Missing normalized floating class ${expected}.`);
  }

  assert.ok(!classes.includes(toolbarClasses.fullWidth));
  assert.ok(!classes.includes(toolbarClasses.square));
});
