import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { build } from 'vite';

// Only extracted class strings are substituted. Real source slots and Base UI render normally;
// these checks cannot establish browser geometry, extracted CSS or modal accessibility naming.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-dialog-title-customization-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'dialog-title-customization-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0dialog-title-customization-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0dialog-title-customization-style:')) {
          const content = readFileSync(id.slice('\0dialog-title-customization-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./dialog-title-customization.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'The source DialogTitle runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { DialogTitle, dialogTitleClasses, dialogTitleTokens, registerSlotComponent, renderSlotElement } = await import(
  pathToFileURL(runtimePath)
);
const render = (props = {}) =>
  renderToStaticMarkup(createElement(BaseDialog.Root, { open: true }, createElement(DialogTitle, props)));
const classNames = (html) => [...html.matchAll(/class="([^"]*)"/g)].map(([, value]) => value.split(' '));

test('DT-CSS-01/05 default heading has stable/native identity without wrappers or public defaults', () => {
  const html = render({ children: 'Choose a journey' });
  const [root] = classNames(html);

  assert.match(html, /^<h2\b/);
  assert.equal((html.match(/<h2\b/g) ?? []).length, 1);
  assert.ok(root.includes(dialogTitleClasses.root));
  assert.ok(root.includes('source-dialogTitle'));
  assert.ok(!root.includes(dialogTitleClasses.hasIcon));
  assert.match(html, /id="[^"]+"/);
  assert.match(html, /data-md3-dialog-title=""/);
  assert.match(html, /data-has-icon="false"/);
  assert.match(html, />Choose a journey<\/h2>$/);
  assert.doesNotMatch(html, /<span|tabindex=|style=|--md-comp-|ownerState=|slotProps=|slots=/);
});

test('DT-CSS-01/05 native and forwarding replacements retain heading/icon classes, semantics and ID', () => {
  function Heading(props) {
    return createElement('h3', { ...props, 'data-forward-heading': '' });
  }

  function Icon(props) {
    return createElement('i', { ...props, 'data-forward-icon': '' });
  }

  for (const slots of [
    { root: 'h3', icon: 'i' },
    { root: Heading, icon: Icon },
  ]) {
    const states = [];
    const html = render({
      children: 'Choose a journey',
      icon: createElement('svg', { viewBox: '0 0 24 24' }),
      slots,
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'journey-heading',
            'className': 'consumer-heading',
            'dir': 'rtl',
            'data-md3-dialog-title': 'wrong',
          };
        },
        icon: (state) => {
          states.push(state);

          return { 'className': 'consumer-icon', 'aria-hidden': false };
        },
      },
    });
    const [root, icon] = classNames(html);

    assert.equal(states.length, 2);
    assert.equal(states[0], states[1]);
    assert.equal(states[0].hasIcon, true);
    assert.match(html, /^<h3\b/);
    assert.match(html, /id="journey-heading"/);
    assert.match(html, /dir="rtl"/);
    assert.match(html, /data-md3-dialog-title=""/);
    assert.match(html, /<i[^>]*aria-hidden="true"[^>]*><svg/);
    assert.ok(root.includes(dialogTitleClasses.root));
    assert.ok(root.includes(dialogTitleClasses.hasIcon));
    assert.ok(root.includes('source-dialogTitle'));
    assert.ok(root.includes('consumer-heading'));
    assert.ok(icon.includes(dialogTitleClasses.icon));
    assert.ok(icon.includes('source-dialogIcon'));
    assert.ok(icon.includes('consumer-icon'));
    assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
    assert.equal((html.match(/<h3\b/g) ?? []).length, 1);
    assert.equal((html.match(/<i\b/g) ?? []).length, 1);
  }
});

test('DT-CSS-01/05 registered own-only replacements receive stable classes on their actual native slots', () => {
  function OwnHeading({ children, slotProps }) {
    return createElement('h2', { ...slotProps.root, 'data-own-heading': '' }, children);
  }

  function OwnIcon({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-icon': '' }, children);
  }

  registerSlotComponent(OwnHeading);
  registerSlotComponent(OwnIcon);

  const html = render({
    children: 'Registered heading',
    icon: '◆',
    slots: { root: OwnHeading, icon: OwnIcon },
    slotProps: { root: { id: 'registered-heading', className: 'native-title' }, icon: { className: 'native-icon' } },
  });
  const [root, icon] = classNames(html);

  assert.match(html, /^<h2\b/);
  assert.match(html, /data-own-heading=""/);
  assert.match(html, /id="registered-heading"/);
  assert.match(html, /data-own-icon=""/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, />◆<\/span>Registered heading<\/h2>$/);
  assert.ok(root.includes(dialogTitleClasses.root));
  assert.ok(root.includes(dialogTitleClasses.hasIcon));
  assert.ok(root.includes('native-title'));
  assert.ok(icon.includes(dialogTitleClasses.icon));
  assert.ok(icon.includes('native-icon'));
  assert.equal((html.match(/<h2\b/g) ?? []).length, 1);
  assert.equal((html.match(/<span\b/g) ?? []).length, 1);
});

test('DT-CSS-03 root tokens forward as native style while ancestor tokens are never copied or defaulted', () => {
  const html = render({
    children: 'Customized heading',
    slotProps: {
      root: {
        style: {
          [dialogTitleTokens.fontSize]: '31px',
          [dialogTitleTokens.paddingBlock]: '10px 14px',
          [dialogTitleTokens.iconSize]: '32px',
          color: 'rebeccapurple',
        },
      },
    },
  });

  assert.match(html, /--md-comp-dialog-title-font-size:31px/);
  assert.match(html, /--md-comp-dialog-title-padding-block:10px 14px/);
  assert.match(html, /--md-comp-dialog-title-icon-size:32px/);
  assert.match(html, /color:rebeccapurple/);

  const nested = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [dialogTitleTokens.fontSize]: '31px' } },
      createElement(BaseDialog.Root, null, createElement(DialogTitle, { icon: '◆' }, 'Inherited heading')),
    ),
  );

  assert.equal((nested.match(/--md-comp-dialog-title-font-size:/g) ?? []).length, 1);
  assert.equal((nested.match(/style=/g) ?? []).length, 1);
});

test('DT-CSS-01/05 native ID registration, event composition and both React19 ref cleanups survive classes', () => {
  const calls = [];
  const cleanups = [];
  const element = renderSlotElement(
    createElement(DialogTitle, {
      children: 'Composed heading',
      slotProps: {
        root: () => ({
          id: 'consumer-heading',
          className: 'consumer-title',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'primitive-heading',
      className: 'primitive-title',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const primitive = DialogTitle(element.props);
  const cleanup = primitive.props.ref({ nodeType: 1 });

  primitive.props.onClick(new Event('click'));
  cleanup();
  assert.equal(primitive.props.id, 'primitive-heading');
  assert.ok(primitive.props.className.split(' ').includes(dialogTitleClasses.root));
  assert.match(primitive.props.className, /consumer-title/);
  assert.match(primitive.props.className, /primitive-title/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});
