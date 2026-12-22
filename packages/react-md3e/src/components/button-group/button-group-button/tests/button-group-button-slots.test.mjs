import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-button-group-button-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'button-group-button-source-style-stubs',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0button-group-button-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0button-group-button-style:')) {
          const content = readFileSync(id.slice('\0button-group-button-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)/g)]
            .map((match) => `export const ${match[1]} = 'stub-${match[1]}';`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./button-group-button-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Vite changes NODE_ENV; preserve the JSX mode of the already imported React server renderer.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'The source runtime entry must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  ButtonGroup,
  ButtonGroupButton,
  ButtonGroupContext,
  Button,
  buttonClasses,
  buttonGroupButtonClasses,
  buttonGroupButtonTokens,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const named = { root: { 'aria-label': 'Appearance' } };
const child = (value, props = {}) =>
  createElement(ButtonGroupButton, { key: value, value, slotProps: { root: { id: value } }, ...props }, value);
const render = (props = {}, children = [child('light'), child('dark')]) =>
  renderToStaticMarkup(createElement(ButtonGroup, { slotProps: named, defaultValue: 'light', ...props }, children));
const tagById = (html, id) => html.match(new RegExp(`<[^>]*id="${id}"[^>]*>`))?.[0];

function captureChild(props = {}, group = {}) {
  let tree;

  function Probe() {
    tree = ButtonGroupButton({ value: 'light', ...props });

    return tree;
  }

  renderToStaticMarkup(
    createElement(
      ButtonGroupContext.Provider,
      { value: { size: 'small', variant: 'tonal', disabled: false, selectionMode: 'single', ...group } },
      createElement(Probe),
    ),
  );

  return tree;
}

test('BGB-G1/L1/S1 defaults remain direct native buttons with group-owned initial pressed state', () => {
  const html = render();

  assert.equal((html.match(/<button\b/g) ?? []).length, 2);
  assert.match(html, /data-md3-button-group=""[^>]*><button/);
  assert.match(tagById(html, 'light'), /aria-pressed="true"/);
  assert.match(tagById(html, 'dark'), /aria-pressed="false"/);
  assert.match(tagById(html, 'light'), /data-variant="tonal"/);
  assert.match(tagById(html, 'light'), /data-size="small"/);
  assert.match(tagById(html, 'light'), /type="button"/);
  assert.match(html, /class="[^"]*stub-buttonLabel[^"]*">light<\/span>/);
  assert.match(html, new RegExp(`class="[^"]*${buttonGroupButtonClasses.label}[^"]*">light</span>`));
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|type="hidden"/);
  assert.throws(() => renderToStaticMarkup(child('outside')), /must be inside ButtonGroup/);
});

test('BGB-V1/S1/X1 all real parts accept replacements, native props and actual loading/selected owner state', () => {
  const calls = [];
  const slotProps = Object.fromEntries(
    ['root', 'startIcon', 'endIcon', 'label', 'loadingIndicator'].map((slot) => [
      slot,
      (state) => {
        calls.push({ slot, state });

        return {
          'id': `part-${slot}`,
          'className': `consumer-${slot}`,
          'style': { marginInline: 4 },
          'data-variant': 'wrong',
          ...(slot === 'root' ? { 'aria-pressed': false, 'disabled': false } : { 'aria-hidden': false }),
        };
      },
    ]),
  );
  const html = render(
    { value: 'light', size: 'large', buttonVariant: 'outlined' },
    child('light', {
      startIcon: 'Start',
      endIcon: 'End',
      loading: true,
      loadingIndicator: 'Wait',
      shape: 'square',
      fullWidth: true,
      disableRipple: true,
      slots: { root: 'button', startIcon: 'i', endIcon: 'i', label: 'strong', loadingIndicator: 'em' },
      slotProps,
    }),
  );

  assert.deepEqual(calls.map(({ slot }) => slot).sort(), ['endIcon', 'label', 'loadingIndicator', 'root', 'startIcon']);

  for (const { slot, state } of calls) {
    assert.equal(state.value, 'light');
    assert.equal(state.selectionMode, 'single');
    assert.equal(state.selected, true);
    assert.equal(state.disabled, true);
    assert.equal(state.loading, true);
    assert.equal(state.variant, 'outlined');
    assert.equal(state.size, 'large');
    assert.equal(state.shape, 'square');
    assert.equal(state.fullWidth, true);
    assert.equal(state.disableRipple, true);
    assert.match(tagById(html, `part-${slot}`), new RegExp(`class="[^"]*consumer-${slot}[^"]*stub-`));
    assert.match(tagById(html, `part-${slot}`), new RegExp(`class="[^"]*${buttonGroupButtonClasses[slot]}[^"]*"`));
    assert.match(tagById(html, `part-${slot}`), new RegExp(`class="[^"]*${buttonClasses[slot]}[^"]*"`));
    assert.match(tagById(html, `part-${slot}`), /style="margin-inline:4px"/);
  }

  const root = tagById(html, 'part-root');

  assert.match(root, /^<button /);
  assert.match(root, /aria-pressed="true"/);
  assert.match(root, /disabled=""/);
  assert.match(root, /aria-busy="true"/);
  assert.match(root, /data-variant="outlined"/);
  assert.match(root, /data-shape="square"/);
  assert.match(root, /data-ripple="disabled"/);
  assert.match(html, /<i [^>]*id="part-startIcon"[^>]*aria-hidden="true"/);
  assert.match(html, /<strong [^>]*id="part-label"/);
  assert.match(html, /<em [^>]*id="part-loadingIndicator"[^>]*aria-hidden="true"/);
  assert.ok(html.indexOf('Start') < html.indexOf('>light</strong>'));
  assert.ok(html.indexOf('>light</strong>') < html.indexOf('End'));
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('BGB-S1/X1 controlled null/multiple and nested selection use each actual Toggle state', () => {
  const seen = [];
  const statefulChild = (value) =>
    child(value, { slotProps: { root: (state) => ({ 'id': value, 'data-state-copy': String(state.selected) }) } });
  const single = render({ value: null }, [statefulChild('light'), statefulChild('dark')]);
  const multiple = render({ selectionMode: 'multiple', value: ['light', 'dark'] }, [
    statefulChild('light'),
    statefulChild('dark'),
  ]);

  for (const value of ['light', 'dark']) {
    assert.match(tagById(single, value), /aria-pressed="false"/);
    assert.match(tagById(single, value), /data-state-copy="false"/);
    assert.match(tagById(multiple, value), /aria-pressed="true"/);
    assert.match(tagById(multiple, value), /data-state-copy="true"/);
  }

  render(
    { value: 'outer', disabled: true },
    createElement(
      ButtonGroup,
      { value: 'inner', disabled: false, slotProps: { root: { 'aria-label': 'Inner' } } },
      child('inner', {
        slotProps: {
          root: (state) => {
            seen.push(state);

            return {};
          },
        },
      }),
    ),
  );
  assert.equal(seen.length, 1);
  assert.equal(seen[0].selected, true);
  assert.equal(seen[0].disabled, false);
});

test('BGB-I1/S1 selectable native injection stays nested, preserves primitive state, handler order and ref cleanup', () => {
  const calls = [];
  const refs = [];
  const consumerRef = (node) => {
    refs.push(['consumer', node]);

    return () => refs.push(['consumer-cleanup']);
  };
  const primitiveRef = (node) => {
    refs.push(['primitive', node]);

    return () => refs.push(['primitive-cleanup']);
  };
  const seen = [];
  const primitive = captureChild({
    children: 'Light',
    slotProps: {
      root: (state) => {
        seen.push(state);

        return {
          'id': 'consumer',
          'role': 'link',
          'aria-pressed': false,
          'aria-describedby': 'consumer-description',
          'tabIndex': 99,
          'disabled': false,
          'ref': consumerRef,
          'onClick': () => calls.push('consumer'),
        };
      },
    },
  });

  seen.length = 0;

  const button = primitive.props.render(
    {
      'id': 'primitive',
      'role': 'button',
      'aria-pressed': true,
      'aria-describedby': 'primitive-description',
      'tabIndex': -1,
      'disabled': true,
      'ref': primitiveRef,
      'onClick': () => calls.push('primitive'),
    },
    { pressed: true, disabled: true },
  );
  const native = button.props.slotProps.root;

  assert.equal(button.type, Button);
  assert.equal(button.props.children, 'Light');
  assert.equal(button.props.selected, true);
  assert.equal(button.props.disabled, true);
  assert.equal(button.props.id, undefined);
  assert.equal(button.props.ref, undefined);
  assert.equal(button.props.onClick, undefined);
  assert.equal(seen.length, 1);
  assert.equal(seen[0].selected, true);
  assert.equal(seen[0].disabled, true);
  assert.equal(native.id, 'primitive');
  assert.equal(native.role, 'button');
  assert.equal(native['aria-pressed'], true);
  assert.equal(native.tabIndex, -1);
  assert.equal(native.disabled, true);
  assert.equal(native['aria-describedby'], 'consumer-description primitive-description');
  native.onClick(new Event('click'));
  assert.deepEqual(calls, ['consumer', 'primitive']);

  const node = { native: 'button' };
  const cleanup = native.ref(node);

  cleanup();
  assert.deepEqual(refs, [['consumer', node], ['primitive', node], ['consumer-cleanup'], ['primitive-cleanup']]);
});

test('BGB-I1/X1 none actions and own-only forwarding roots retain all native decorations without toggle selection', () => {
  const seen = [];
  const received = [];

  function OwnButton({ children, slotProps }) {
    received.push(slotProps.root);

    return createElement('button', { ...slotProps.root, 'data-own-button': '' }, children);
  }

  registerSlotComponent(OwnButton);

  const html = render(
    { selectionMode: 'none', defaultValue: undefined, size: 'medium' },
    child('action', {
      slots: { root: OwnButton },
      slotProps: {
        root: (state) => {
          seen.push(state);

          return { 'id': 'action', 'name': 'action', 'dir': 'rtl', 'aria-label': 'Action', 'data-native': 'kept' };
        },
      },
    }),
  );

  assert.equal(seen.length, 1);
  assert.equal(seen[0].selectionMode, 'none');
  assert.equal(seen[0].selected, undefined);
  assert.equal(seen[0].size, 'medium');
  assert.match(tagById(html, 'action'), /data-own-button=""/);
  assert.match(tagById(html, 'action'), /name="action"/);
  assert.match(tagById(html, 'action'), /dir="rtl"/);
  assert.match(tagById(html, 'action'), /aria-label="Action"/);
  assert.match(tagById(html, 'action'), /data-native="kept"/);
  assert.equal(received.length, 1);
  assert.doesNotMatch(html, /aria-pressed=|type="hidden"|ownerState=|slotProps=|slots=/);

  const injected = renderSlotElement(createElement(ButtonGroupButton, { value: 'bridge', children: 'Bridge' }), {
    id: 'bridge-native',
  });

  assert.equal(injected.props.id, undefined);
  assert.equal(injected.props.slotProps.root.id, 'bridge-native');
  assert.equal(injected.props.children, 'Bridge');
});

test('BGB-CSS-01/04/05/07 native child classes survive every selection mode and root replacement without a new skin', () => {
  function ForwardingButton(props) {
    return createElement('button', props);
  }

  function OwnButton({ children, slotProps }) {
    return createElement('button', slotProps.root, children);
  }

  registerSlotComponent(OwnButton);
  assert.deepEqual(buttonGroupButtonTokens, {});

  for (const selectionMode of ['none', 'single', 'multiple']) {
    for (const Root of ['button', ForwardingButton, OwnButton]) {
      const states = [];
      const html = render(
        { selectionMode, defaultValue: selectionMode === 'multiple' ? ['action'] : 'action' },
        child('action', {
          slots: { root: Root },
          loading: true,
          slotProps: {
            root: (state) => {
              states.push(state);

              return { id: 'action', className: 'consumer-root', style: { opacity: 0.5 }, name: 'action' };
            },
          },
        }),
      );
      const root = tagById(html, 'action');

      assert.equal(states.length, 1);
      assert.equal(states[0].disabled, true);
      assert.equal(states[0].selected, selectionMode === 'none' ? undefined : true);

      for (const className of [
        'consumer-root',
        buttonGroupButtonClasses.root,
        buttonClasses.root,
        buttonClasses.tonal,
        buttonClasses.sizeSmall,
        buttonClasses.loading,
        buttonClasses.disabled,
      ]) {
        assert.match(root, new RegExp(`class="[^"]*\\b${className}\\b[^"]*"`));
      }

      assert.match(html, /data-md3-button-group=""[^>]*><button/);
      assert.match(root, /type="button"/);
      assert.match(root, /name="action"/);
      assert.match(root, /style="opacity:0.5"/);
      assert.match(root, /disabled=""/);
      assert.match(root, /aria-busy="true"/);

      if (selectionMode === 'none') {
        assert.doesNotMatch(root, /aria-pressed=|md3e-Button-selected|md3e-Button-unselected/);
      } else {
        assert.match(root, /aria-pressed="true"/);
        assert.match(root, new RegExp(`class="[^"]*${buttonClasses.selected}[^"]*"`));
      }

      assert.doesNotMatch(html, /type="hidden"|--md-comp-button-group-button-/);
    }
  }
});
