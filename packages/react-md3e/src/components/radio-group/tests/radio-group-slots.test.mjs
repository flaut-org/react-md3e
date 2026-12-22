import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Render current source with real Base UI; style stubs cannot establish extracted CSS/browser correctness.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-radio-group-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'radio-group-slots-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0radio-group-slots-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0radio-group-slots-style:')) {
          const content = readFileSync(id.slice('\0radio-group-slots-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./radio-group-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source RadioGroup runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { RadioGroup, Radio, registerSlotComponent, radioGroupClasses, radioGroupTokens } = await import(
  pathToFileURL(runtimePath)
);
const choices = () => [
  createElement(Radio, { key: 'economy', value: 'economy', slotProps: { root: { 'aria-label': 'Economy' } } }),
  createElement(Radio, { key: 'business', value: 'business', slotProps: { root: { 'aria-label': 'Business' } } }),
];
const render = (props = {}) =>
  renderToStaticMarkup(createElement(RadioGroup, { defaultValue: 'economy', name: 'cabin', ...props }, choices()));
const groupTag = (html) => html.match(/<(?:div|section)\b[^>]*data-md3-radio-group=""[^>]*>/)?.[0];
const inputTags = (html) => html.match(/<input\b[^>]*>/g) ?? [];
const rootClasses = (html) =>
  groupTag(html)
    ?.match(/class="([^"]*)"/)?.[1]
    .split(/\s+/) ?? [];

test('RGS-01/02/05 defaults retain one group root, exclusive selection, child order and native form fields', () => {
  const html = render({ form: 'booking-form' });
  const inputs = inputTags(html);

  assert.match(html, /^<div /);
  assert.equal((html.match(/data-md3-radio-group=""/g) ?? []).length, 1);
  assert.match(groupTag(html), /role="radiogroup"/);
  assert.match(groupTag(html), /data-row="false"/);
  assert.ok(rootClasses(html).includes(radioGroupClasses.root));
  assert.ok(!rootClasses(html).includes(radioGroupClasses.row));
  assert.doesNotMatch(groupTag(html), /style=/);
  assert.equal(inputs.length, 2);
  assert.ok(inputs.every((input) => /name="cabin"/.test(input) && /form="booking-form"/.test(input)));
  assert.match(inputs[0], /value="economy"/);
  assert.match(inputs[0], /checked=""/);
  assert.match(inputs[1], /value="business"/);
  assert.doesNotMatch(inputs[1], /checked=""/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('RGS-04/05/06 callback configuration and nested native props preserve controlled null and group restrictions', () => {
  const seen = [];
  const html = render({
    value: null,
    row: true,
    disabled: true,
    readOnly: true,
    required: true,
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: (state) => {
        seen.push(state);

        return {
          'id': 'cabin-group',
          'className': 'consumer-group',
          'style': { color: 'red' },
          'dir': 'rtl',
          'aria-label': 'Cabin',
          'role': 'checkbox',
          'aria-disabled': false,
          'aria-readonly': false,
          'aria-required': false,
          'data-md3-radio-group': 'wrong',
          'data-row': false,
        };
      },
    },
  });
  const root = groupTag(html);

  assert.equal(seen.length, 1);
  assert.equal(seen[0].value, null);
  assert.equal(seen[0].defaultValue, 'economy');
  assert.equal(seen[0].name, 'cabin');
  assert.equal(seen[0].disabled, true);
  assert.equal(seen[0].readOnly, true);
  assert.equal(seen[0].required, true);
  assert.equal(seen[0].row, true);
  assert.match(root, /id="cabin-group"/);
  assert.match(root, /class="[^"]*consumer-group[^"]*"/);
  assert.ok(rootClasses(html).includes(radioGroupClasses.root));
  assert.ok(rootClasses(html).includes(radioGroupClasses.row));
  assert.ok(root.match(/class="([^"]+)"/)[1].split(/\s+/).length >= 2);
  assert.match(root, /style="color:red"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /aria-label="Cabin"/);
  assert.match(root, /role="radiogroup"/);
  assert.match(root, /aria-disabled="true"/);
  assert.match(root, /aria-readonly="true"/);
  assert.match(root, /aria-required="true"/);
  assert.match(root, /data-row="true"/);
  assert.ok(inputTags(html).every((input) => /disabled=""/.test(input) && /required=""/.test(input)));
  assert.ok(inputTags(html).every((input) => !/\schecked=""/.test(input)));
  assert.doesNotMatch(html, /ignored-top|wrong|role="checkbox"|ownerState=|slots=|slotProps=/);
});

test('RGS-01/06/07 forwarding and registered strict roots retain group decoration and both radio inputs', () => {
  const ForwardingRoot = (props) => createElement('section', { ...props, 'data-forwarding-group': '' });

  function OwnRoot({ children, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-own-group': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  for (const root of ['section', ForwardingRoot, OwnRoot]) {
    const html = render({
      row: true,
      slots: { root },
      slotProps: { root: { 'id': 'custom-group', 'aria-label': 'Custom cabin', 'data-root-decoration': 'kept' } },
    });

    assert.match(html, /^<section /);
    assert.match(groupTag(html), /id="custom-group"/);
    assert.match(groupTag(html), /aria-label="Custom cabin"/);
    assert.match(groupTag(html), /role="radiogroup"/);
    assert.match(groupTag(html), /data-root-decoration="kept"/);
    assert.ok(rootClasses(html).includes(radioGroupClasses.root));
    assert.ok(rootClasses(html).includes(radioGroupClasses.row));
    assert.equal(inputTags(html).length, 2);
    assert.equal((html.match(/role="radio"/g) ?? []).length, 2);
    assert.equal((html.match(/data-md3-radio-group=""/g) ?? []).length, 1);
    assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
  }
});

test('RGS-02/05/06 native refs and direction reach Base UI while change cancellation remains component-owned', () => {
  const calls = [];
  const rootRef = (node) => {
    calls.push(node);

    return () => calls.push('detached');
  };
  const keyDown = () => calls.push('native-keydown');
  const props = {
    defaultValue: 'economy',
    onChange: (event, value) => {
      calls.push(value);
      event.preventDefault();
    },
    slotProps: { root: { 'ref': rootRef, 'onKeyDown': keyDown, 'dir': 'rtl', 'aria-label': 'Cabin' } },
  };
  let component;

  // Inspect props at the primitive boundary, with React providing the hook dispatcher.
  function Capture() {
    component = RadioGroup(props);

    return null;
  }

  renderToStaticMarkup(createElement(Capture));

  const group = component.props.children;
  const event = new Event('change', { cancelable: true });
  let cancelled = 0;

  assert.equal(component.props.direction, 'rtl');
  assert.equal(group.props.dir, 'rtl');

  const root = { parentElement: null };
  const detach = group.props.ref(root);

  assert.equal(calls.shift(), root);
  detach();
  assert.equal(calls.shift(), 'detached');
  group.props.onKeyDown();
  group.props.onValueChange('business', {
    event,
    cancel: () => {
      cancelled += 1;
    },
  });
  assert.equal(event.defaultPrevented, true);
  assert.equal(cancelled, 1);
  assert.deepEqual(calls, ['native-keydown', 'business']);

  group.props.onValueChange(null, { event: new Event('change'), cancel: () => calls.push('unexpected-cancel') });
  assert.deepEqual(calls, ['native-keydown', 'business']);
});

test('RG-CSS-01/03 root token styles merge with stable classes and callback native decorations', () => {
  const seen = [];
  const html = render({
    row: true,
    slotProps: {
      root: (state) => {
        seen.push(state.row);

        return {
          'className': 'spaced-choices',
          'style': { [radioGroupTokens.gap]: '1.25rem', maxWidth: '24rem' },
          'aria-label': 'Spaced cabin',
        };
      },
    },
  });

  assert.deepEqual(seen, [true]);
  assert.ok(rootClasses(html).includes(radioGroupClasses.root));
  assert.ok(rootClasses(html).includes(radioGroupClasses.row));
  assert.ok(rootClasses(html).includes('spaced-choices'));
  assert.ok(rootClasses(html).includes('source-radioGroup'));
  assert.match(groupTag(html), /style="--md-comp-radio-group-gap:1.25rem;max-width:24rem"/);
  assert.match(groupTag(html), /aria-label="Spaced cabin"/);
  assert.equal(inputTags(html).length, 2);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('RG-CSS-03/08 ancestor custom properties survive without shadowing group defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [radioGroupTokens.gap]: '19px' } },
      createElement(RadioGroup, { name: 'inherited', defaultValue: 'economy' }, choices()),
      createElement(
        RadioGroup,
        { name: 'local', slotProps: { root: { style: { [radioGroupTokens.gap]: '11px' } } } },
        choices(),
      ),
    ),
  );
  const roots = html.match(/<div\b[^>]*data-md3-radio-group=""[^>]*>/g) ?? [];

  assert.match(html, /^<section style="--md-comp-radio-group-gap:19px">/);
  assert.equal(roots.length, 2);
  assert.doesNotMatch(roots[0], /style=/);
  assert.match(roots[1], /style="--md-comp-radio-group-gap:11px"/);
  assert.equal((html.match(/--md-comp-radio-group-gap:/g) ?? []).length, 2);
  assert.equal(inputTags(html).length, 4);
  assert.ok(roots.every((root) => root.includes(radioGroupClasses.root)));
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});
