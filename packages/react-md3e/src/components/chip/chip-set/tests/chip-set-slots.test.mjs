import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-chip-set-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'chip-set-source-style-stubs',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0chip-set-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0chip-set-style:')) {
          const content = readFileSync(id.slice('\0chip-set-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)/g)]
            .map((match) => `export const ${match[1]} = 'source-${match[1]}';`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./chip-set-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Vite changes NODE_ENV; keep JSX imports consistent with the already imported React renderer.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'A source-only ChipSet runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { ChipSet, chipSetClasses, Chip, Surface, registerSlotComponent, renderSlotElement } = await import(
  pathToFileURL(runtimePath)
);
const named = { root: { 'aria-label': 'Flight filters' } };
const render = (props = {}, children = 'Filters') =>
  renderToStaticMarkup(createElement(ChipSet, { slotProps: named, ...props }, children));
const rootTag = (html) => html.match(/<(?:div|section|article)\b[^>]*data-md3-chip-set[^>]*>/)?.[0];

function captureToolbar(props = {}) {
  let tree;

  function Probe() {
    tree = ChipSet({ slotProps: named, ...props });

    return tree;
  }

  renderToStaticMarkup(createElement(Probe));

  return {
    direction: tree.props.direction,
    context: tree.props.children.props.value,
    toolbar: tree.props.children.props.children,
  };
}

test('CS-S01/02/04 default group remains one named actual toolbar with direct authored chip children', () => {
  const html = render({}, [
    createElement(Chip, { key: 'nonstop', kind: 'filter', label: 'Nonstop', defaultSelected: true }),
    createElement(Chip, { key: 'baggage', kind: 'filter', label: 'Baggage', disabled: true }),
  ]);
  const root = rootTag(html);

  assert.match(root, /role="toolbar"/);
  assert.match(root, /aria-label="Flight filters"/);
  assert.match(root, /aria-orientation="horizontal"/);
  assert.deepEqual(root.match(/class="([^"]*)"/)[1].split(/\s+/), ['source-chipSet', chipSetClasses.root]);
  assert.equal((html.match(/data-md3-chip-set=/g) ?? []).length, 1);
  assert.match(html, /data-md3-chip-set=""[^>]*><span hidden=""><\/span><div[^>]*data-md3-chip=""/);
  assert.equal((html.match(/data-md3-chip=""/g) ?? []).length, 2);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /disabled=""/);
  assert.doesNotMatch(root, /aria-disabled|data-disabled|dir=/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);

  const { context, toolbar } = captureToolbar();

  assert.deepEqual(context, { disabled: false });
  assert.equal(toolbar.props.orientation, 'horizontal');
  assert.equal(toolbar.props.loopFocus, true);
  assert.equal(toolbar.props.disabled, false);
  assert.equal(typeof toolbar.props.render, 'function');
  assert.throws(() => render({ slotProps: undefined }), /requires a non-empty/);
  assert.throws(() => render({ slotProps: { root: { 'aria-label': ' ' } } }), /requires a non-empty/);
  assert.throws(() => render({ 'aria-label': 'Top-level name', 'slotProps': { root: {} } }), /requires a non-empty/);
  assert.match(
    render({ slotProps: { root: { 'aria-labelledby': 'filter-title' } } }),
    /aria-labelledby="filter-title"/,
  );
});

test('CS-S01/02/04/06 root callbacks resolve once and protect toolbar semantics and effective direction', () => {
  const observations = [];
  const children = createElement(Chip, { kind: 'filter', label: 'Direct child' });
  const html = render(
    {
      disabled: true,
      orientation: 'vertical',
      loopFocus: false,
      id: 'ignored-top-id',
      className: 'ignored-top-class',
      dir: 'ltr',
      slotProps: {
        root: (state) => {
          observations.push(state);

          return {
            'aria-label': 'Vertical filters',
            'id': 'filters',
            'dir': 'rtl',
            'title': 'Available filters',
            'className': 'consumer-root',
            'style': { maxWidth: 280, paddingBlock: 12 },
            'role': 'link',
            'aria-orientation': 'horizontal',
            'aria-disabled': false,
            'data-md3-chip-set': 'wrong',
            'data-disabled': undefined,
            'data-orientation': 'wrong',
            'data-owner-copy': state.disabled,
            'children': 'Injected child',
            'dangerouslySetInnerHTML': { __html: '<button>Injected raw HTML</button>' },
          };
        },
      },
    },
    children,
  );
  const root = rootTag(html);

  assert.deepEqual(observations, [{ disabled: true, orientation: 'vertical', loopFocus: false }]);
  assert.match(root, /id="filters"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /title="Available filters"/);
  assert.deepEqual(
    root
      .match(/class="([^"]*)"/)[1]
      .split(/\s+/)
      .sort(),
    ['consumer-root', chipSetClasses.root, 'source-chipSet'].sort(),
  );
  assert.match(root, /style="max-width:280px;padding-block:12px"/);
  assert.match(root, /role="toolbar"/);
  assert.match(root, /aria-orientation="vertical"/);
  assert.match(root, /aria-disabled="true"/);
  assert.match(root, /data-disabled=""/);
  assert.match(root, /data-orientation="vertical"/);
  assert.match(root, /data-md3-chip-set=""/);
  assert.match(root, /data-owner-copy="true"/);
  assert.match(html, /Direct child/);
  assert.doesNotMatch(html, /ignored-top|Injected child|Injected raw HTML|ownerState=|slotProps=|slots=/);

  const captured = captureToolbar({
    disabled: true,
    orientation: 'vertical',
    loopFocus: false,
    slotProps: { root: { ...named.root, dir: 'rtl' } },
  });

  assert.equal(captured.direction, 'rtl');
  assert.deepEqual(captured.context, { disabled: true });
  assert.equal(captured.toolbar.props.orientation, 'vertical');
  assert.equal(captured.toolbar.props.loopFocus, false);
});

test('CS-S02/05/08 native, forwarding and registered library replacements retain one native root and owned content', () => {
  function OwnRoot({ slotProps, children }) {
    return createElement('section', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  function ForwardingRoot(props) {
    return createElement('article', { ...props, 'data-forwarding-root': '' });
  }

  registerSlotComponent(OwnRoot);

  for (const [replacement, expected] of [
    ['section', /^<section /],
    [ForwardingRoot, /^<article /],
    [OwnRoot, /^<section /],
    [Surface, /^<div /],
  ]) {
    const html = render({
      slots: { root: replacement },
      slotProps: { root: { ...named.root, 'id': 'custom-group', 'data-decoration': 'forwarded' } },
    });

    assert.match(html, expected);
    assert.match(rootTag(html), /id="custom-group"/);
    assert.match(rootTag(html), /data-decoration="forwarded"/);
    assert.match(rootTag(html), /role="toolbar"/);
    assert.match(rootTag(html), /source-chipSet/);
    assert.equal(
      rootTag(html)
        .match(/class="([^"]*)"/)[1]
        .split(/\s+/)
        .filter((name) => name === chipSetClasses.root).length,
      1,
    );
    assert.match(html, /<span hidden=""><\/span>Filters<\/(?:div|section|article)>$/);
    assert.equal((html.match(/data-md3-chip-set=""/g) ?? []).length, 1);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  }

  const composed = renderToStaticMarkup(
    renderSlotElement(createElement(ChipSet, { slotProps: named }, 'Own children'), {
      'id': 'composed-group',
      'aria-describedby': 'filter-help',
    }),
  );

  assert.match(rootTag(composed), /id="composed-group"/);
  assert.match(rootTag(composed), /aria-describedby="filter-help"/);
  assert.match(composed, /Own children/);
});

test('CS-S03 Home/End compose consumer-first, skip unavailable/nested controls and preserve veto', () => {
  const focused = [];
  const events = [];
  const group = {};
  const nested = {};
  const controls = [
    { disabled: true, getAttribute: () => null, closest: () => group, focus: () => focused.push('disabled') },
    { disabled: false, getAttribute: () => 'true', closest: () => group, focus: () => focused.push('aria-disabled') },
    { disabled: false, getAttribute: () => null, closest: () => group, focus: () => focused.push('first') },
    { disabled: false, getAttribute: () => null, closest: () => nested, focus: () => focused.push('nested') },
    { disabled: false, getAttribute: () => null, closest: () => group, focus: () => focused.push('last') },
  ];

  group.querySelectorAll = () => controls;

  const { toolbar } = captureToolbar({
    slotProps: {
      root: {
        ...named.root,
        onKeyDown: (event) => {
          events.push('consumer');

          if (event.altKey) {
            event.preventDefault();
          }
        },
      },
    },
  });
  const keyEvent = (key, altKey = false) => ({
    key,
    altKey,
    currentTarget: group,
    defaultPrevented: false,
    preventDefault() {
      this.defaultPrevented = true;
      events.push('prevented');
    },
  });
  const home = keyEvent('Home');

  toolbar.props.onKeyDown(home);
  toolbar.props.onKeyDown(keyEvent('End'));
  toolbar.props.onKeyDown(keyEvent('End', true));
  toolbar.props.onKeyDown(keyEvent('ArrowRight'));
  assert.deepEqual(focused, ['first', 'last']);
  assert.deepEqual(events, ['consumer', 'prevented', 'consumer', 'prevented', 'consumer', 'prevented', 'consumer']);
  assert.equal(home.defaultPrevented, true);
});

test('CS-S02/03 native events and primitive-entry/render-adapter refs retain cleanup transport', () => {
  let native;
  const refs = [];
  const clicks = [];

  function ForwardingRoot(props) {
    native = props;

    return createElement('div', props);
  }

  const consumerRef = (node) => {
    refs.push(node);

    return () => refs.push('cleanup');
  };
  const config = {
    slots: { root: ForwardingRoot },
    slotProps: {
      root: {
        ...named.root,
        onClick: () => clicks.push('consumer'),
        ref: consumerRef,
      },
    },
  };

  render(config);

  native.onClick({ defaultPrevented: false });
  assert.deepEqual(clicks, ['consumer']);

  const { toolbar } = captureToolbar(config);
  const adapted = toolbar.props.render({ ref: consumerRef }, { disabled: false, orientation: 'horizontal' });

  assert.equal(toolbar.props.ref, consumerRef);
  assert.equal(adapted.props.ref, consumerRef);

  const node = {};
  const cleanup = adapted.props.ref(node);

  assert.equal(refs[0], node);
  assert.equal(typeof cleanup, 'function');
  cleanup();
  assert.deepEqual(refs, [node, 'cleanup']);
});
