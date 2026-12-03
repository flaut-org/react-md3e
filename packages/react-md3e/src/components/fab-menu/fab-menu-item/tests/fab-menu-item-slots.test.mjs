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
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-fab-menu-item-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'fab-menu-item-slot-server-classnames',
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
    ssr: fileURLToPath(new URL('./fab-menu-item-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source-only FabMenuItem runtime must be available.');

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
  FabMenuItem,
  MenuItem,
  fabMenuItemSlots,
  indexFabMenuItems,
  registerSlotComponent,
  renderSlotElement,
  fabMenuItemClass,
} = await import(pathToFileURL(runtimePath));
const menuState = (extra = {}) => ({
  children: 'Document',
  leading: '+',
  disabled: false,
  disableRipple: false,
  closeOnClick: true,
  selected: false,
  ...extra,
});
const rootProps = (element, state = menuState()) => {
  const { root } = element.props.slotProps;

  return typeof root === 'function' ? root(state) : root;
};

test('FMIS-X01 static configuration stays serializable and retains the existing MenuItem boundary', () => {
  const icon = createElement('svg', { viewBox: '0 0 24 24' });
  const children = createElement('strong', undefined, 'Document');
  const element = FabMenuItem({ icon, children });
  const root = rootProps(element);

  assert.equal(element.type, MenuItem);
  assert.equal(element.props.children, children);
  assert.equal(element.props.leading, icon);
  assert.equal(typeof element.props.slotProps.root, 'object');
  assert.equal(root.className, fabMenuItemClass);
  assert.equal(root['data-md3-fab-menu-item'], '');
  assert.equal(element.props.slots.root, undefined);
  assert.equal(element.props.slotProps.content, undefined);
  assert.equal('className' in element.props, false);
  assert.equal('data-md3-fab-menu-item' in element.props, false);

  const html = renderToStaticMarkup(createElement('div', root, children));

  assert.match(html, /data-md3-fab-menu-item=""/);
  assert.match(html, /<strong>Document<\/strong>/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('FMIS-S01 callbacks resolve once with own icon/content and MenuItem effective disabled state', () => {
  const seen = [];
  const children = createElement('strong', undefined, 'Document');
  const part = (name, props) => (state) => {
    seen.push([name, state]);

    return props;
  };
  const element = FabMenuItem({
    icon: '+',
    children,
    disabled: false,
    disableRipple: true,
    href: '/documents',
    textValue: 'Document',
    slotProps: {
      fab: part('fab', { id: 'legacy-fab', className: 'fab-alias', style: { padding: 4 } }),
      root: part('root', {
        'id': 'document-action',
        'className': 'root-slot',
        'style': { padding: 8 },
        'data-md3-fab-menu-item': 'incorrect',
      }),
      content: part('content', { 'data-content': '' }),
      leadingIcon: part('leadingIcon', { 'data-icon': '' }),
      label: part('label', { id: 'document-label' }),
    },
  });
  const state = menuState({ disabled: true, disableRipple: true });
  const root = rootProps(element, state);

  assert.equal(element.props.slotProps.content(state)['data-content'], '');
  assert.equal(element.props.slotProps.leadingIcon(state)['data-icon'], '');
  assert.equal(element.props.slotProps.label(state).id, 'document-label');
  assert.equal(seen.length, 5);
  assert.equal(new Set(seen.map(([, owner]) => owner)).size, 1);
  assert.equal(seen[0][1].disabled, true);
  assert.equal(seen[0][1].disableRipple, true);
  assert.equal(seen[0][1].children, children);
  assert.equal(seen[0][1].icon, '+');
  assert.equal(seen[0][1].textValue, 'Document');
  assert.equal(seen[0][1].href, '/documents');
  assert.equal('selected' in seen[0][1], false);
  assert.equal('closeOnClick' in seen[0][1], false);
  assert.equal(root.id, 'document-action');
  assert.deepEqual(root.style, { padding: 8 });
  assert.deepEqual(root.className.split(/\s+/).sort(), [fabMenuItemClass, 'fab-alias', 'root-slot'].sort());
  assert.equal(root['data-md3-fab-menu-item'], '');
});

test('FMIS-I01 root and fab alias preserve native handlers, both React19 ref cleanups and static props', () => {
  const calls = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => calls.push([name, 'cleanup']);
  };
  const fab = Object.freeze({
    className: 'fab-slot',
    style: Object.freeze({ padding: 4, color: 'red' }),
    onClick: () => calls.push('fab'),
    ref: ref('fab-ref'),
  });
  const root = Object.freeze({
    id: 'document-action',
    className: 'root-slot',
    style: Object.freeze({ padding: 8 }),
    onClick: () => calls.push('root'),
    ref: ref('root-ref'),
  });
  const element = FabMenuItem({ children: 'Document', slotProps: { fab, root } });
  const native = rootProps(element);
  const same = rootProps(FabMenuItem({ children: 'Document', slotProps: { fab, root } }));
  const node = { nodeType: 1, id: 'native-action' };
  const cleanup = native.ref(node);

  native.onClick(new Event('click'));
  cleanup();
  assert.equal(typeof element.props.slotProps.root, 'object');
  assert.equal(same.ref, native.ref);
  assert.equal(native.id, 'document-action');
  assert.deepEqual(native.style, { padding: 8, color: 'red' });
  assert.deepEqual(
    calls.filter((value) => typeof value === 'string'),
    ['root', 'fab'],
  );
  assert.equal(calls.filter((value) => Array.isArray(value) && value[1] === node).length, 2);
  assert.equal(calls.filter((value) => Array.isArray(value) && value[1] === 'cleanup').length, 2);
  assert.equal(fab.style.padding, 4);
  assert.equal(root.style.padding, 8);
});

test('FMIS-L01 compatible root aliases replace the same native action and reject conflicting components', () => {
  function NativeRoot({ children, slotProps }) {
    return createElement('section', slotProps.root, children);
  }

  registerSlotComponent(NativeRoot);

  const selected = fabMenuItemSlots({ fab: NativeRoot, content: 'span', leadingIcon: 'i', label: 'strong' });
  const shared = fabMenuItemSlots({ root: NativeRoot, fab: NativeRoot });
  const label = { id: 'document-label' };
  const element = FabMenuItem({ children: 'Document', slots: { fab: NativeRoot }, slotProps: { label } });

  assert.equal(selected.root, NativeRoot);
  assert.equal(selected.content, 'span');
  assert.equal(selected.leadingIcon, 'i');
  assert.equal(selected.label, 'strong');
  assert.equal(shared.root, NativeRoot);
  assert.equal('fab' in selected, false);
  assert.equal(element.props.slots.root, NativeRoot);
  assert.equal(element.props.slotProps.label, label);
  assert.throws(() => fabMenuItemSlots({ root: 'div', fab: 'section' }), /share one action/);
});

test('FMIS-X02 parent native indices retain outer keys, callback state and action decoration', () => {
  const seen = [];
  const original = createElement(
    FabMenuItem,
    {
      key: 'document',
      icon: '+',
      slotProps: {
        root: (state) => {
          seen.push(state);

          return { 'id': 'document', 'data-fab-index': 99, 'title': 'Document action' };
        },
      },
    },
    'Document',
  );
  const indexed = indexFabMenuItems([original]);
  const element = FabMenuItem(indexed[0].props);
  const root = rootProps(element, menuState({ disabled: true }));

  assert.equal(indexed[0].key, 'document');
  assert.equal('data-fab-index' in indexed[0].props, false);
  assert.equal(root['data-fab-index'], 0);
  assert.equal(root.id, 'document');
  assert.equal(root.title, 'Document action');
  assert.equal(root['data-md3-fab-menu-item'], '');
  assert.equal(seen.length, 1);
  assert.equal(seen[0].icon, '+');
  assert.equal(seen[0].disabled, true);
});

test('FMIS-I02 registered primitive composition preserves semantic navigation and both native behaviors', () => {
  const calls = [];
  const click = (event) => {
    event.preventDefault();

    return false;
  };
  const original = createElement(
    FabMenuItem,
    {
      icon: '+',
      href: '/documents',
      target: '_blank',
      rel: 'noopener',
      download: 'document.txt',
      onClick: click,
      slotProps: { root: { onClick: () => calls.push('consumer'), ref: () => () => calls.push('consumer-cleanup') } },
    },
    'Document',
  );
  const composed = renderSlotElement(original, {
    id: 'primitive-id',
    onClick: () => calls.push('primitive'),
    ref: () => () => calls.push('primitive-cleanup'),
  });
  const element = FabMenuItem(composed.props);
  const native = rootProps(element);
  const cleanup = native.ref({ nodeType: 1 });

  native.onClick(new Event('click'));
  cleanup();
  assert.equal(element.props.href, '/documents');
  assert.equal(element.props.target, '_blank');
  assert.equal(element.props.rel, 'noopener');
  assert.equal(element.props.download, 'document.txt');
  assert.equal(element.props.onClick, click);
  assert.equal(element.props.closeOnClick, undefined);
  assert.equal(native.id, 'primitive-id');
  assert.deepEqual(calls, ['consumer', 'primitive', 'consumer-cleanup', 'primitive-cleanup']);
});
