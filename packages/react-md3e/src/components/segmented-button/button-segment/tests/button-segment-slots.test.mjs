import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-button-segment-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'button-segment-source-style-stubs',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0button-segment-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0button-segment-style:')) {
          const content = readFileSync(id.slice('\0button-segment-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)/g)]
            .map((match) => `export const ${match[1]} = 'source-${match[1]}';`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./button-segment-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source-only ButtonSegment runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  ButtonSegment,
  buttonSegmentClasses,
  buttonSegmentTokens,
  SegmentedButton,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const groupProps = {
  defaultValue: 'week',
  name: 'view',
  form: 'calendar',
  slotProps: { root: { 'aria-label': 'View' } },
};
const render = (props = {}, group = {}) =>
  renderToStaticMarkup(
    createElement(
      SegmentedButton,
      { ...groupProps, ...group },
      createElement(
        ButtonSegment,
        { value: 'week', ...props },
        Object.hasOwn(props, 'children') ? props.children : 'Week',
      ),
    ),
  );
const buttonTag = (html) => html.match(/<button\b[^>]*>/)?.[0];
const formInput = (html) => html.match(/<input\b[^>]*name="view"[^>]*>/)?.[0];
const nativePart = (html, key) =>
  html.match(/<[a-z][^>]*>/g)?.find((tag) =>
    tag
      .match(/\bclass="([^"]*)"/)?.[1]
      .split(/\s+/)
      .includes(buttonSegmentClasses[key]),
  );
const hasClass = (tag, key) =>
  tag
    .match(/\bclass="([^"]*)"/)?.[1]
    .split(/\s+/)
    .includes(buttonSegmentClasses[key]);

function captureToggle(props = {}, group = {}) {
  let toggle;

  function Probe() {
    toggle = ButtonSegment({ value: 'week', children: 'Week', ...props });

    return toggle;
  }

  renderToStaticMarkup(createElement(SegmentedButton, { ...groupProps, ...group }, createElement(Probe)));

  return toggle;
}

test('BS-G1/L1/S1 default anatomy retains native checked semantics and successful form values', () => {
  const html = render();
  const root = buttonTag(html);

  assert.match(root, /class="[^"]*source-buttonSegmentRoot\b/);
  assert.equal(nativePart(html, 'root'), root);
  assert.equal(hasClass(root, 'selected'), true);
  assert.equal(hasClass(root, 'disabled'), false);
  assert.match(root, /type="button"/);
  assert.match(root, /role="radio"/);
  assert.match(root, /aria-checked="true"/);
  assert.doesNotMatch(root, /aria-pressed|name=|form=|value=/);
  assert.match(
    html,
    /data-md3-button-segment=""[^>]*><span class="[^"]*source-buttonSegmentContainer\b[^"]*" data-md3-segment-container=""><span class="[^"]*source-rippleSurface\b[^"]*" aria-hidden="true"><\/span><span class="[^"]*source-buttonSegmentContent\b[^"]*" data-md3-segment-content="">/,
  );
  assert.match(nativePart(html, 'iconContainer'), /source-buttonSegmentIconSlot\b[^"]*" aria-hidden="true"/);
  assert.match(nativePart(html, 'selectedIcon'), /source-buttonSegmentSelectedIcon\b[^"]*" data-md3-segment-check=""/);
  assert.match(nativePart(html, 'label'), /source-buttonSegmentLabel\b/);
  assert.equal(nativePart(html, 'input'), formInput(html));
  assert.match(formInput(html), /type="hidden"/);
  assert.match(formInput(html), /value="week"/);
  assert.match(formInput(html), /form="calendar"/);
  assert.doesNotMatch(formInput(html), /disabled/);
  assert.match(formInput(render({}, { value: null })), /disabled=""/);
  assert.match(formInput(render({ disabled: true })), /disabled=""/);
  assert.equal(hasClass(buttonTag(render({}, { value: null })), 'selected'), false);
  assert.equal(hasClass(buttonTag(render({ disabled: true })), 'disabled'), true);
  assert.match(buttonTag(render({}, { selectionMode: 'multiple', value: ['week'] })), /role="checkbox"/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('BS-L1/V1/S1/X1 every actual part resolves once with primitive state and protects owned semantics', () => {
  const observed = [];
  const slotNames = [
    'root',
    'container',
    'ripple',
    'content',
    'iconContainer',
    'selectedIcon',
    'icon',
    'label',
    'input',
  ];
  const slotProps = Object.fromEntries(
    slotNames.map((name) => [
      name,
      (state) => {
        observed.push([name, state]);

        return {
          'id': `part-${name}`,
          'className': `consumer-${name}`,
          'style': { opacity: 0.9 },
          'data-native-copy': name,
          'role': 'link',
          'type': 'submit',
          'name': 'wrong',
          'form': 'wrong',
          'value': 'wrong',
          'defaultValue': 'wrong',
          'children': 'injected-native-child',
          'dangerouslySetInnerHTML': { __html: '<em>injected-raw-html</em>' },
          'disabled': false,
          'tabIndex': 9,
          'aria-hidden': false,
          'aria-checked': false,
          'aria-pressed': false,
          'aria-readonly': false,
          'data-md3-button-segment': 'wrong',
          'data-with-icon': 'wrong',
          'data-md3-segment-container': 'wrong',
          'data-md3-segment-content': 'wrong',
          'data-md3-segment-icon': 'wrong',
          'data-md3-segment-check': 'wrong',
        };
      },
    ]),
  );
  const html = render(
    { icon: '◇', slotProps, id: 'ignored-top-id', className: 'ignored-top-class' },
    { selectionMode: 'multiple', value: ['week'], disabled: true, readOnly: true },
  );
  const root = buttonTag(html);

  assert.deepEqual(observed.map(([name]) => name).sort(), [...slotNames].sort());

  for (const [, state] of observed) {
    assert.equal(state.selected, true);
    assert.equal(state.disabled, true);
    assert.equal(state.readOnly, true);
    assert.equal(state.selectionMode, 'multiple');
    assert.equal(state.value, 'week');
    assert.equal(state.iconOnly, false);
    assert.equal(state.leadingIcon, true);
    assert.equal(state.name, 'view');
    assert.equal(state.form, 'calendar');
  }

  for (const name of slotNames) {
    assert.match(html, new RegExp(`id="part-${name}"`));
    assert.match(html, new RegExp(`consumer-${name}`));
    assert.match(nativePart(html, name), new RegExp(`id="part-${name}"`));
    assert.match(nativePart(html, name), new RegExp(`consumer-${name}\\b`));
    assert.match(nativePart(html, name), /style="opacity:0.9"/);

    if (name !== 'root' && name !== 'input') {
      assert.match(html.match(new RegExp(`<span[^>]*id="part-${name}"[^>]*>`))[0], /tabindex="-1"/);
    }
  }

  assert.match(root, /type="button"/);
  assert.match(root, /role="checkbox"/);
  assert.match(root, /aria-checked="true"/);
  assert.match(root, /aria-readonly="true"/);
  assert.match(root, /disabled=""/);
  assert.equal(hasClass(root, 'selected'), true);
  assert.equal(hasClass(root, 'disabled'), true);
  assert.equal(hasClass(root, 'readOnly'), true);
  assert.equal(hasClass(root, 'leadingIcon'), true);
  assert.equal(hasClass(root, 'iconOnly'), false);
  assert.doesNotMatch(root, /name=|form=|value=|aria-pressed|tabindex="9"/);
  assert.match(root, /data-with-icon="true"/);
  assert.match(html, /id="part-ripple"[^>]*aria-hidden="true"/);
  assert.match(html, /id="part-iconContainer"[^>]*aria-hidden="true"/);
  assert.match(html, /id="part-container"[^>]*data-md3-segment-container=""/);
  assert.match(html, /id="part-content"[^>]*data-md3-segment-content=""/);
  assert.match(html, /id="part-selectedIcon"[^>]*data-md3-segment-check=""/);
  assert.match(html, /id="part-icon"[^>]*data-md3-segment-icon=""/);
  assert.match(formInput(html), /type="hidden"/);
  assert.match(formInput(html), /value="week"/);
  assert.match(formInput(html), /form="calendar"/);
  assert.match(formInput(html), /disabled=""/);
  assert.doesNotMatch(html, /ignored-top|injected-native-child|injected-raw-html|ownerState=|slotProps=|slots=/);
});

test('BS-L1/X1 optional parts and icon-only names retain their content contract', () => {
  const calls = [];
  const absent = Object.fromEntries(
    ['iconContainer', 'selectedIcon', 'icon', 'input'].map((name) => [
      name,
      () => {
        calls.push(name);

        return {};
      },
    ]),
  );
  const html = render({ slotProps: absent }, { hideSelectionIndicator: true, name: undefined });

  assert.deepEqual(calls, []);
  assert.doesNotMatch(html, /data-md3-segment-check|data-md3-segment-icon|type="hidden"[^>]*name=/);
  assert.equal(hasClass(buttonTag(html), 'hideSelectionIndicator'), true);

  for (const key of ['iconContainer', 'selectedIcon', 'icon', 'input']) {
    assert.equal(nativePart(html, key), undefined);
  }

  const icon = render({ children: null, icon: '◇', slotProps: { root: { 'aria-label': 'Weekly' } } });

  assert.match(buttonTag(icon), /aria-label="Weekly"/);
  assert.match(buttonTag(icon), /data-icon-only="true"/);
  assert.match(
    nativePart(icon, 'icon'),
    /source-buttonSegmentIcon\b[^"]*" aria-hidden="true" data-md3-segment-icon=""/,
  );
  assert.equal(hasClass(buttonTag(icon), 'iconOnly'), true);
  assert.equal(hasClass(buttonTag(icon), 'leadingIcon'), false);
  assert.equal(nativePart(icon, 'label'), undefined);
  assert.throws(() => render({ children: null, icon: '◇' }), /icon-only ButtonSegment requires/);
  assert.throws(() => render({ value: ' ' }), /non-empty, stable value/);
  assert.throws(
    () => renderToStaticMarkup(createElement(ButtonSegment, { value: 'week' }, 'Week')),
    /inside SegmentedButton/,
  );
});

test('BS-I1/X1 root handlers/refs and ripple ref retain consumer ordering, cleanup and cancellation transport', () => {
  const events = [];
  const refs = [];
  const toggle = captureToggle({
    slotProps: {
      root: {
        onClick: (event) => {
          events.push('consumer');
          event.preventDefault();
        },
        ref: (node) => {
          refs.push(['consumer', node]);

          return () => refs.push(['consumer-cleanup']);
        },
      },
      ripple: {
        ref: (node) => {
          refs.push(['ripple', node]);

          return () => refs.push(['ripple-cleanup']);
        },
      },
    },
  });
  const root = toggle.props.render(
    {
      onClick: (event) => events.push(['primitive', event.defaultPrevented]),
      ref: (node) => {
        refs.push(['primitive', node]);

        return () => refs.push(['primitive-cleanup']);
      },
      tabIndex: 0,
    },
    { disabled: false, pressed: true },
  );
  const event = {
    defaultPrevented: false,
    preventDefault() {
      this.defaultPrevented = true;
    },
  };

  root.props.onClick(event);
  assert.deepEqual(events, ['consumer', ['primitive', true]]);

  const node = {};
  const cleanup = root.props.ref(node);

  cleanup();
  assert.deepEqual(refs, [['primitive', node], ['consumer', node], ['primitive-cleanup'], ['consumer-cleanup']]);

  const ripple = root.props.children[0].props.children[0];
  const rippleCleanup = ripple.props.ref(node);

  rippleCleanup();
  assert.deepEqual(refs.slice(-2), [['ripple', node], ['ripple-cleanup']]);

  let cancelled = 0;

  toggle.props.onPressedChange(false, {
    event: { defaultPrevented: true },
    cancel: () => {
      cancelled += 1;
    },
  });
  toggle.props.onPressedChange(false, {
    event: { defaultPrevented: false },
    cancel: () => {
      cancelled += 1;
    },
  });
  assert.equal(cancelled, 1);
});

test('BS-G1/X1 native and registered own-only replacements receive each native part and actual state', () => {
  function OwnButton({ slotProps, children }) {
    return createElement('button', { ...slotProps.root, 'data-own-button': '' }, children);
  }

  function OwnSpan({ slotProps, children }) {
    return createElement('span', { ...slotProps.root, 'data-own-span': '' }, children);
  }

  registerSlotComponent(OwnButton);
  registerSlotComponent(OwnSpan);

  const html = render({
    icon: '◇',
    slots: { root: OwnButton, container: OwnSpan, label: 'strong', selectedIcon: 'i', input: 'input' },
    slotProps: {
      root: ({ selected }) => ({ 'aria-label': 'Week view', 'id': 'weekly', 'data-selected-copy': selected }),
      container: { id: 'surface' },
      label: { title: 'Week label' },
      selectedIcon: { id: 'check' },
      input: { id: 'hidden-value' },
    },
  });

  assert.match(buttonTag(html), /data-own-button=""/);
  assert.match(buttonTag(html), /id="weekly"/);
  assert.match(buttonTag(html), /data-selected-copy="true"/);
  assert.match(html, /<span[^>]*id="surface"[^>]*data-own-span=""/);
  assert.match(html, /<strong[^>]*title="Week label"[^>]*>Week<\/strong>/);
  assert.match(html, /<i[^>]*id="check"[^>]*data-md3-segment-check=""/);
  assert.match(formInput(html), /id="hidden-value"/);
  assert.match(nativePart(html, 'root'), /data-own-button=""/);
  assert.match(nativePart(html, 'container'), /data-own-span=""/);
  assert.match(nativePart(html, 'label'), /^<strong\b/);
  assert.match(nativePart(html, 'selectedIcon'), /^<i\b/);
  assert.equal(nativePart(html, 'input'), formInput(html));

  const composed = renderToStaticMarkup(
    createElement(
      SegmentedButton,
      groupProps,
      renderSlotElement(createElement(ButtonSegment, { value: 'week' }, 'Week'), {
        'id': 'bridge-id',
        'aria-describedby': 'view-help',
      }),
    ),
  );

  assert.match(buttonTag(composed), /id="bridge-id"/);
  assert.match(buttonTag(composed), /aria-describedby="view-help"/);
  assert.match(buttonTag(composed), /aria-checked="true"/);
  assert.doesNotMatch(html + composed, /ownerState=|slotProps=|slots=/);
});

test('BSC-01/04 all native classes and design controls survive every existing replacement path', () => {
  const slotNames = [
    'root',
    'container',
    'ripple',
    'content',
    'iconContainer',
    'selectedIcon',
    'icon',
    'label',
    'input',
  ];
  const nativeTags = { root: 'button', input: 'input', label: 'strong', selectedIcon: 'i' };
  const states = [
    { props: {}, group: {}, selected: true, disabled: false },
    { props: {}, group: { value: null }, selected: false, disabled: false },
    { props: { disabled: true }, group: {}, selected: true, disabled: true },
    { props: {}, group: { disabled: true, defaultValue: null }, selected: false, disabled: true },
  ];

  for (const path of ['native', 'custom', 'registered']) {
    const slots = Object.fromEntries(
      slotNames.map((name) => {
        const tag = nativeTags[name] ?? 'span';
        const NativePart =
          path === 'registered'
            ? ({ slotProps, children }) => createElement(tag, slotProps.root, children)
            : (props) => createElement(tag, props);

        if (path === 'registered') {
          registerSlotComponent(NativePart);
        }

        return [name, path === 'native' ? tag : NativePart];
      }),
    );

    for (const scenario of states) {
      const html = render(
        {
          ...scenario.props,
          icon: '◇',
          slots,
          slotProps: Object.fromEntries(
            slotNames.map((name) => [
              name,
              {
                id: `${path}-${name}`,
                className: `consumer-${name}`,
                style: { [buttonSegmentTokens.outlineWidth]: '2px', '--consumer-probe': 1 },
              },
            ]),
          ),
        },
        scenario.group,
      );

      for (const name of slotNames) {
        const tag = nativePart(html, name);

        assert.ok(tag, `${path}/${name} has its native class`);
        assert.match(tag, new RegExp(`id="${path}-${name}"`));
        assert.match(tag, new RegExp(`consumer-${name}\\b`));
        assert.match(tag, /--md-comp-button-segment-outline-width:2px;--consumer-probe:1/);
      }

      assert.equal(hasClass(buttonTag(html), 'selected'), scenario.selected);
      assert.equal(hasClass(buttonTag(html), 'disabled'), scenario.disabled);
      assert.match(buttonTag(html), new RegExp(`aria-checked="${scenario.selected}"`));
      assert.equal(/disabled=""/.test(formInput(html)), !scenario.selected || scenario.disabled);
    }
  }
});
