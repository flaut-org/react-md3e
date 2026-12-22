import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-loading-indicator-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'loading-indicator-source-style-stubs',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0loading-indicator-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0loading-indicator-style:')) {
          const content = readFileSync(id.slice('\0loading-indicator-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)/g)]
            .map((match) => `export const ${match[1]} = 'stub-${match[1]}';`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./loading-indicator-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Keep React's JSX/runtime mode consistent with the renderer imported before Vite's build.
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
  LoadingIndicator,
  loadingIndicatorClasses,
  loadingIndicatorTokens,
  createSlotElement,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const named = { root: { 'aria-label': 'Loading results' } };
const render = (props = {}) => renderToStaticMarkup(createElement(LoadingIndicator, { slotProps: named, ...props }));
const tagById = (html, id) => html.match(new RegExp(`<[^>]*id="${id}"[^>]*>`))?.[0];

test('LI-SLOT-01/02/05/06 default anatomy and determinate semantics preserve the existing three parts', () => {
  const html = render();

  assert.match(html, /^<span /);
  assert.equal((html.match(/<span\b/g) ?? []).length, 3);
  assert.match(html, /role="progressbar"/);
  assert.match(html, /aria-label="Loading results"/);
  assert.match(html, /aria-valuemin="0"/);
  assert.match(html, /aria-valuemax="100"/);
  assert.doesNotMatch(html, /aria-valuenow=|tabindex=|ownerState=|slotProps=|slots=/);
  assert.match(html, /data-variant="uncontained"/);
  assert.match(html, /data-color="primary"/);
  assert.match(html, /data-indeterminate="true"/);
  assert.match(
    html,
    /<span class="[^"]+" aria-hidden="true" data-md3-loading-rotor=""><span class="[^"]+" data-md3-loading-shape=""><\/span><\/span><\/span>$/,
  );

  for (const [value, current, fraction] of [
    [-30, -10, 0],
    [0, 0, 0.5],
    [50, 10, 1],
  ]) {
    const determinate = render({ variant: 'contained', color: 'tertiary', size: 64, value, min: -10, max: 10 });

    assert.match(determinate, new RegExp(`aria-valuenow="${current}"`));
    assert.match(determinate, /aria-valuemin="-10"/);
    assert.match(determinate, /aria-valuemax="10"/);
    assert.match(determinate, /data-indeterminate="false"/);
    assert.match(determinate, /data-variant="contained"/);
    assert.match(determinate, /data-color="tertiary"/);
    assert.match(determinate, new RegExp(`--_loading-progress:${fraction};inline-size:64px;block-size:64px`));
  }

  assert.match(render({ slotProps: { root: { 'aria-hidden': true } } }), /aria-hidden="true"/);
  assert.match(
    render({ slotProps: { root: { 'aria-labelledby': 'operation-name' } } }),
    /aria-labelledby="operation-name"/,
  );
  assert.match(render({ value: null, size: 0 }), /--_loading-progress:0;inline-size:0;block-size:0/);
});

test('LI-SLOT-02/05/06 nested native decorations compose and component-owned semantics/content stay protected', () => {
  const html = render({
    'id': 'ignored-top',
    'className': 'ignored-class',
    'aria-label': 'ignored-label',
    'value': 45,
    'slotProps': {
      root: {
        'id': 'root',
        'dir': 'rtl',
        'aria-label': 'Preparing results',
        'className': 'consumer-root',
        'style': { marginInline: 12, inlineSize: 72 },
        'role': 'button',
        'aria-valuenow': 99,
        'aria-valuemin': -1,
        'aria-valuemax': 200,
        'data-indeterminate': true,
        'data-md3-loading-indicator': 'wrong',
        'data-variant': 'wrong',
        'data-color': 'wrong',
        'children': 'Injected root',
        'dangerouslySetInnerHTML': { __html: 'Injected root' },
      },
      rotor: {
        'id': 'rotor',
        'className': 'consumer-rotor',
        'style': { opacity: 0.9 },
        'aria-hidden': false,
        'data-md3-loading-rotor': 'wrong',
        'dangerouslySetInnerHTML': { __html: 'Injected rotor' },
      },
      shape: {
        'id': 'shape',
        'title': 'Decorative contour',
        'className': 'consumer-shape',
        'style': { backgroundColor: 'red' },
        'data-md3-loading-shape': 'wrong',
        'children': 'Injected shape',
        'dangerouslySetInnerHTML': { __html: 'Injected shape' },
      },
    },
  });
  const root = tagById(html, 'root');
  const rotor = tagById(html, 'rotor');
  const shape = tagById(html, 'shape');

  assert.match(root, /role="progressbar"/);
  assert.match(root, /aria-label="Preparing results"/);
  assert.match(root, /aria-valuenow="45"/);
  assert.match(root, /aria-valuemin="0"/);
  assert.match(root, /aria-valuemax="100"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /data-indeterminate="false"/);
  assert.match(root, /data-variant="uncontained"/);
  assert.match(root, /data-color="primary"/);
  assert.deepEqual(
    new Set(root.match(/class="([^"]+)"/)[1].split(' ')),
    new Set([
      'stub-loadingRoot',
      loadingIndicatorClasses.root,
      loadingIndicatorClasses.uncontained,
      loadingIndicatorClasses.colorPrimary,
      loadingIndicatorClasses.determinate,
      'consumer-root',
    ]),
  );
  assert.match(root, /--_loading-progress:0.45;inline-size:72px;margin-inline:12px/);
  assert.deepEqual(
    new Set(rotor.match(/class="([^"]+)"/)[1].split(' ')),
    new Set(['stub-loadingRotor', loadingIndicatorClasses.rotor, 'consumer-rotor']),
  );
  assert.match(rotor, /aria-hidden="true"/);
  assert.match(rotor, /style="opacity:0.9"/);
  assert.deepEqual(
    new Set(shape.match(/class="([^"]+)"/)[1].split(' ')),
    new Set(['stub-loadingMorph', loadingIndicatorClasses.shape, 'consumer-shape']),
  );
  assert.match(shape, /style="background-color:red"/);
  assert.match(shape, /title="Decorative contour"/);
  assert.doesNotMatch(html, /wrong|Injected|ignored|ownerState=|slots=|slotProps=/);
});

test('LI-SLOT-06/07 callbacks resolve once per actual part with validated configuration and replacements retain nesting', () => {
  const calls = [];
  const Root = (props) => createElement('div', { ...props, 'data-custom-root': '' });
  const Shape = (props) => createElement('i', { ...props, 'data-custom-shape': '' });
  const html = render({
    variant: 'contained',
    color: 'secondary',
    size: '3rem',
    value: 200,
    min: 20,
    max: 80,
    slots: { root: Root, rotor: 'span', shape: Shape },
    slotProps: {
      root: (state) => {
        calls.push(['root', state]);

        return { 'aria-label': `Loading ${state.value}`, 'id': 'custom-root' };
      },
      rotor: (state) => {
        calls.push(['rotor', state]);

        return { 'data-custom-rotor': state.indeterminate };
      },
      shape: (state) => {
        calls.push(['shape', state]);

        return { 'data-fraction': state.fraction };
      },
    },
  });

  assert.deepEqual(
    calls.map(([name]) => name),
    ['root', 'rotor', 'shape'],
  );
  assert.equal(calls[0][1], calls[1][1]);
  assert.equal(calls[0][1], calls[2][1]);
  assert.deepEqual(calls[0][1], {
    variant: 'contained',
    color: 'secondary',
    size: '3rem',
    value: 80,
    min: 20,
    max: 80,
    fraction: 1,
    indeterminate: false,
  });
  assert.match(html, /^<div /);
  assert.match(html, /class="[^"]*\bmd3e-LoadingIndicator-root\b[^"]*"/);
  assert.match(html, /<span class="[^"]*\bmd3e-LoadingIndicator-rotor\b[^"]*"/);
  assert.match(html, /<i class="[^"]*\bmd3e-LoadingIndicator-shape\b[^"]*"/);
  assert.match(html, /aria-label="Loading 80"/);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /<span [^>]*data-custom-rotor="false"[^>]*><i [^>]*data-fraction="1"[^>]*><\/i><\/span><\/div>$/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('LI-C01/02/05/06/08 native classes cover every prop state and token styles remain caller-owned', () => {
  const colors = [
    ['primary', loadingIndicatorClasses.colorPrimary],
    ['secondary', loadingIndicatorClasses.colorSecondary],
    ['tertiary', loadingIndicatorClasses.colorTertiary],
    ['inherit', loadingIndicatorClasses.colorInherit],
  ];

  for (const variant of ['uncontained', 'contained']) {
    for (const [color, colorClass] of colors) {
      for (const value of [undefined, 0, 130]) {
        const html = render({
          variant,
          color,
          value,
          slotProps: {
            root: {
              'id': 'matrix-root',
              'aria-label': 'Loading matrix',
              'className': 'matrix-consumer',
              'style': { [loadingIndicatorTokens.size]: '2rem', [loadingIndicatorTokens.color]: 'rebeccapurple' },
            },
            rotor: { id: 'matrix-rotor' },
            shape: { id: 'matrix-shape' },
          },
        });
        const root = tagById(html, 'matrix-root');

        assert.deepEqual(
          new Set(root.match(/class="([^"]+)"/)[1].split(' ')),
          new Set([
            'stub-loadingRoot',
            loadingIndicatorClasses.root,
            loadingIndicatorClasses[variant],
            colorClass,
            value === undefined ? loadingIndicatorClasses.indeterminate : loadingIndicatorClasses.determinate,
            'matrix-consumer',
          ]),
        );
        assert.match(tagById(html, 'matrix-rotor'), new RegExp(`\\b${loadingIndicatorClasses.rotor}\\b`));
        assert.match(tagById(html, 'matrix-shape'), new RegExp(`\\b${loadingIndicatorClasses.shape}\\b`));
        assert.match(root, /--md-comp-loading-indicator-size:2rem;--md-comp-loading-indicator-color:rebeccapurple/);
        assert.equal((html.match(/--md-comp-/g) ?? []).length, 2, 'Only consumer-supplied public tokens are inline.');
        assert.equal((html.match(/<span\b/g) ?? []).length, 3, 'Styling must not introduce a native wrapper.');

        if (value === undefined) {
          assert.doesNotMatch(root, /aria-valuenow=/);
        } else {
          assert.match(root, new RegExp(`aria-valuenow="${Math.min(value, 100)}"`));
        }
      }
    }
  }

  assert.doesNotMatch(render(), /--md-comp-/);
});

test('LI-SLOT-07 each native event/ref forwards unchanged, including React 19 cleanup and custom elements', () => {
  for (const custom of [false, true]) {
    const calls = [];
    const parts = ['root', 'rotor', 'shape'];
    const nativeProps = Object.fromEntries(
      parts.map((name) => [
        name,
        {
          ...(name === 'root' ? { 'aria-label': 'Loading results' } : {}),
          ref: (node) => {
            calls.push([name, node]);

            return () => calls.push([name, 'cleanup']);
          },
          onClick: (event) => calls.push([name, event]),
        },
      ]),
    );
    const CustomPart = (props) => createElement('span', props);
    const tree = LoadingIndicator({
      slots: custom ? { root: CustomPart, rotor: CustomPart, shape: CustomPart } : undefined,
      slotProps: nativeProps,
    });
    const elements = [tree, tree.props.children, tree.props.children.props.children];
    const event = new Event('click');

    elements.forEach((element, index) => {
      const name = parts[index];
      const node = { nodeType: 1, part: name };
      const cleanup = element.props.ref(node);

      element.props.onClick(event);
      cleanup();
      assert.equal(element.props.ref, nativeProps[name].ref);
      assert.equal(element.type, custom ? CustomPart : 'span');
      assert.deepEqual(calls.slice(index * 3, index * 3 + 3), [
        [name, node],
        [name, event],
        [name, 'cleanup'],
      ]);
    });
  }
});

test('LI-SLOT-08 registered own-prop replacements and LoadingIndicator registration retain native composition', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const replacement = render({
    slots: { root: OwnRoot },
    slotProps: { root: { 'aria-label': 'Own root', 'id': 'own' } },
  });
  const composed = renderToStaticMarkup(
    renderSlotElement(createElement(LoadingIndicator, { value: 25, slotProps: named }), {
      'id': 'composed',
      'aria-describedby': 'operation',
    }),
  );
  const created = renderToStaticMarkup(
    createSlotElement(LoadingIndicator, { 'aria-label': 'Created indicator', 'id': 'created' }),
  );

  assert.match(replacement, /id="own"/);
  assert.match(replacement, /data-own-root=""/);
  assert.equal((replacement.match(/<span\b/g) ?? []).length, 3);
  assert.match(composed, /id="composed"/);
  assert.match(composed, /aria-describedby="operation"/);
  assert.match(composed, /aria-valuenow="25"/);
  assert.match(composed, /aria-label="Loading results"/);
  assert.match(created, /id="created"/);
  assert.match(created, /aria-label="Created indicator"/);
});

test('LI-SLOT-06 invalid ranges/values reject before callbacks and indeterminate callbacks have no invented playhead', () => {
  const calls = [];
  const root = (state) => {
    calls.push(state);

    return { 'aria-label': 'Loading results' };
  };

  for (const props of [
    { value: NaN },
    { value: Infinity },
    { min: 5, max: 5 },
    { min: -Number.MAX_VALUE, max: Number.MAX_VALUE },
  ]) {
    assert.throws(() => render({ ...props, slotProps: { root } }), /Indicator (?:range|value)/);
  }

  assert.deepEqual(calls, []);
  render({ value: null, slotProps: { root } });
  assert.deepEqual(calls, [
    {
      variant: 'uncontained',
      color: 'primary',
      size: undefined,
      value: undefined,
      min: 0,
      max: 100,
      fraction: 0,
      indeterminate: true,
    },
  ]);
});
