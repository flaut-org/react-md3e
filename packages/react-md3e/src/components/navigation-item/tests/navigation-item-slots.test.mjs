import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-navigation-item-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const stylePrefix = '\0navigation-item-source-classnames:';
const previousNodeEnv = process.env.NODE_ENV;
// Stable source class strings isolate native composition; compiled CSS and browser geometry remain unverified.
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'navigation-item-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer?.startsWith(sourceDirectory) && source.endsWith('.styles')) {
          return `${stylePrefix}${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith(stylePrefix)) {
          return [...readFileSync(id.slice(stylePrefix.length), 'utf8').matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./navigation-item-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'A source NavigationItem runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  NavigationItem,
  navigationItemClasses,
  navigationItemTokens,
  navigationAnatomyClasses,
  NavigationSelectionContext,
  Button,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const render = (props = {}, context = null) =>
  renderToStaticMarkup(
    createElement(
      NavigationSelectionContext,
      { value: context },
      createElement(NavigationItem, { label: 'Home', ...props }),
    ),
  );
const rootTag = (html) => html.match(/^<[^>]+>/)?.[0] ?? '';
const nativeEvent = (props = {}) => {
  const event = {
    button: 0,
    detail: 1,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    defaultPrevented: false,
    nativeEvent: new Event('click', { cancelable: true }),
    currentTarget: {
      getAttribute: () => null,
      hasAttribute: () => false,
    },
    preventDefault() {
      this.defaultPrevented = true;
      this.nativeEvent.preventDefault();
    },
    ...props,
  };

  return event;
};

function captureRoot(tagName = 'a') {
  let nativeProps;

  function Root(props) {
    nativeProps = props;

    return createElement(tagName, props);
  }

  return { Root, props: () => nativeProps };
}

test('NI-S02/04/05 initial value and router state preserve native button anatomy and single announced label', () => {
  const html = render(
    { value: 0, icon: 'Outline', selectedIcon: 'Filled', badge: '8', children: 'Ignored' },
    { value: 0, select: () => true },
  );

  assert.match(rootTag(html), /^<button /);
  assert.match(rootTag(html), /type="button"/);
  assert.match(rootTag(html), /data-selected="true"/);
  assert.match(rootTag(html), /aria-current="page"/);
  assert.equal((html.match(/>Home</g) ?? []).length, 2);
  assert.equal((html.match(/<span\b/g) ?? []).length, 11);
  assert.match(
    html,
    new RegExp(`data-md3-navigation-inline-label=""><span class="${navigationAnatomyClasses.itemLabelContent}">Home`),
  );
  assert.match(html, /data-md3-navigation-bottom-label="" aria-hidden="true"><span[^>]*>Home<\/span><\/span>/);
  assert.match(html, /data-md3-navigation-icon="" aria-hidden="true">Filled<\/span>/);
  assert.match(html, /data-md3-navigation-badge="">8<\/span>/);
  assert.doesNotMatch(html, /Ignored|Outline|role="(?:tab|option|menuitem)"|aria-pressed|slotProps|ownerState/);
  assert.match(rootTag(render({ selected: true })), /aria-current="page"/);
  assert.doesNotMatch(rootTag(render({ selected: false })), /aria-current/);
  assert.doesNotMatch(rootTag(render({ value: 'saved' }, { value: 'home', select: () => true })), /aria-current/);
});

test('NI-S01/04/08 every rendered part resolves once and retains native props, classes and protected semantics', () => {
  const parts = [
    'root',
    'surface',
    'indicator',
    'icon',
    'label',
    'bottomLabel',
    'badge',
    'ripple',
    'focusRing',
    'inlineFocusRing',
  ];
  const calls = [];
  const slotProps = Object.fromEntries(
    parts.map((part) => [
      part,
      (state) => {
        calls.push([part, state]);

        return {
          'id': `part-${part}`,
          'className': `consumer-${part}`,
          'data-copy': state.selected,
          ...(part === 'root'
            ? {
                'dir': 'rtl',
                'style': { marginInline: 4 },
                'role': 'presentation',
                'type': 'submit',
                'aria-current': 'step',
                'aria-pressed': true,
                'data-selected': 'wrong',
              }
            : { 'aria-hidden': false, 'tabIndex': 5 }),
        };
      },
    ]),
  );
  const html = render(
    {
      value: 0,
      icon: 'Icon',
      badge: 'Status',
      slots: { label: 'strong', bottomLabel: 'em', indicator: 'i', icon: 'i', badge: 'em' },
      slotProps,
    },
    { value: 0, select: () => true },
  );

  assert.equal(calls.length, parts.length);
  assert.deepEqual(calls.map(([name]) => name).sort(), [...parts].sort());

  for (const [part, state] of calls) {
    assert.equal(state.value, 0);
    assert.equal(state.selected, true);
    assert.equal(state.disabled, false);
    assert.equal(state.label, 'Home');

    const nativeTag = html.match(new RegExp(`<[^>]+id="part-${part}"[^>]*>`))?.[0];

    assert.ok(nativeTag, part);
    assert.match(nativeTag, new RegExp(`consumer-${part}`));
    assert.match(nativeTag, new RegExp(navigationItemClasses[part]));
  }

  assert.deepEqual(
    rootTag(html)
      .match(/class="([^"]+)"/)?.[1]
      .split(' ')
      .sort(),
    [
      'consumer-root',
      'source-navigationItem',
      navigationItemClasses.root,
      navigationItemClasses.selected,
      navigationItemClasses.withIcon,
      navigationItemClasses.withLabel,
    ].sort(),
  );
  assert.match(rootTag(html), /style="margin-inline:4px"/);
  assert.match(rootTag(html), /dir="rtl"/);
  assert.match(rootTag(html), /aria-current="page"/);
  assert.match(rootTag(html), /type="button"/);
  assert.doesNotMatch(rootTag(html), /presentation|submit|wrong|aria-pressed/);

  for (const part of ['indicator', 'icon', 'bottomLabel', 'ripple', 'focusRing', 'inlineFocusRing']) {
    const tag = html.match(new RegExp(`<[^>]+id="part-${part}"[^>]*>`))?.[0];

    assert.ok(tag, part);
    assert.match(tag, /aria-hidden="true"/);
    assert.match(tag, /tabindex="-1"/);
  }
});

test('NI-S01/04/08 absent parts do not evaluate callbacks and icon-only names come from root', () => {
  const absent = () => {
    throw new Error('An absent slot must not resolve.');
  };
  const html = render({
    label: null,
    icon: null,
    badge: null,
    slots: { root: 'button' },
    slotProps: {
      root: (state) => ({ 'aria-labelledby': 'destination-name', 'data-link': state.link }),
      icon: absent,
      label: absent,
      bottomLabel: absent,
      badge: absent,
    },
  });

  assert.match(html, /aria-labelledby="destination-name"/);
  assert.doesNotMatch(html, /data-md3-navigation-(?:inline-label|bottom-label|icon|badge)/);
  assert.throws(() => render({ label: ' ' }), /slotProps.root/);
  assert.throws(() => render({ 'label': null, 'aria-label': 'Legacy ignored' }), /slotProps.root/);
  assert.doesNotMatch(render({ id: 'ignored', className: 'ignored', style: { color: 'red' } }), /ignored|color:red/);
});

test('NI-S02/03 native link handlers retain cancellation and modified/external navigation rules', () => {
  const calls = [];
  const { Root, props } = captureRoot();
  const context = {
    value: 'home',
    select: (event, value) => {
      calls.push(['select', event, value]);

      return false;
    },
  };
  const callback = (event) => calls.push(['native', event]);

  render({ component: Root, href: '/saved', value: 'saved', slotProps: { root: { onClick: callback } } }, context);

  const click = nativeEvent();

  props().onClick(click);
  assert.equal(calls[0][0], 'native');
  assert.equal(calls[1][0], 'select');
  assert.equal(calls[1][1], click.nativeEvent);
  assert.equal(calls[1][2], 'saved');
  assert.equal(click.defaultPrevented, true);

  for (const modifiers of [{ ctrlKey: true }, { button: 1 }, { metaKey: true }, { shiftKey: true }, { altKey: true }]) {
    calls.length = 0;
    props().onClick(nativeEvent(modifiers));
    assert.deepEqual(
      calls.map(([name]) => name),
      ['native'],
    );
  }

  for (const target of [
    { getAttribute: () => '_blank', hasAttribute: () => false },
    { getAttribute: () => null, hasAttribute: () => true },
  ]) {
    calls.length = 0;
    props().onClick(nativeEvent({ currentTarget: target }));
    assert.deepEqual(
      calls.map(([name]) => name),
      ['native'],
    );
  }

  calls.length = 0;
  render(
    {
      component: Root,
      href: '/saved',
      value: 'saved',
      slotProps: {
        root: {
          onClick: (event) => {
            callback(event);
            event.preventDefault();
          },
        },
      },
    },
    context,
  );
  props().onClick(nativeEvent());
  assert.deepEqual(
    calls.map(([name]) => name),
    ['native'],
  );

  calls.length = 0;

  const disabled = render(
    {
      component: Root,
      href: '/saved',
      disabled: true,
      value: 'saved',
      slotProps: { root: { disabled: false, tabIndex: 0, href: '/wrong', onClick: callback } },
    },
    context,
  );
  const disabledClick = nativeEvent();

  assert.doesNotMatch(rootTag(disabled), /href=/);
  assert.match(rootTag(disabled), /aria-disabled="true"/);
  assert.match(rootTag(disabled), /tabindex="-1"/);
  assert.match(rootTag(disabled), new RegExp(navigationItemClasses.disabled));
  assert.match(rootTag(disabled), new RegExp(navigationItemClasses.link));
  assert.doesNotMatch(rootTag(disabled), new RegExp(navigationItemClasses.selected));
  props().onClick(disabledClick);
  assert.equal(disabledClick.defaultPrevented, true);
  assert.deepEqual(calls, []);
});

test('NI-S02/03 middle-click reaches only enabled links and never selects a destination', () => {
  const { Root, props } = captureRoot();
  const context = { value: 'home', select: () => assert.fail('Middle-click must not change selection.') };

  for (const disabled of [false, true]) {
    const calls = [];
    const slotProps = { root: { onAuxClick: (event) => calls.push(event) } };
    const click = nativeEvent({ button: 1, nativeEvent: new Event('auxclick', { cancelable: true }) });

    render({ slots: { root: Root }, href: '/saved', value: 'saved', disabled, slotProps }, context);
    props().onAuxClick(click);

    assert.deepEqual(calls, disabled ? [] : [click]);
    assert.equal(click.defaultPrevented, disabled);
  }
});

test('NI-S03/08 native button handlers and anchor-root/ripple cleanup refs retain native composition', () => {
  const events = [];
  const refs = [];
  const { Root, props } = captureRoot('button');
  let rippleProps;

  function Ripple(part) {
    rippleProps = part;

    return createElement('span', part);
  }

  render(
    {
      value: 'saved',
      slots: { root: Root, ripple: Ripple },
      slotProps: {
        root: {
          onClick: (event) => {
            events.push('native');
            event.preventDefault();
          },
          ref: (node) => {
            refs.push(['root', node]);

            return () => refs.push(['root-cleanup']);
          },
        },
        ripple: {
          ref: (node) => {
            refs.push(['ripple', node]);

            return () => refs.push(['ripple-cleanup']);
          },
        },
      },
    },
    {
      value: 'home',
      select: () => {
        events.push('selection');

        return true;
      },
    },
  );

  props().onClick(nativeEvent());
  assert.deepEqual(events, ['native']);
  assert.equal(props().type, 'button');

  const rippleNode = { tagName: 'SPAN' };
  const rippleCleanup = rippleProps.ref(rippleNode);

  // Base UI omits forwarded refs in SSR. Exercise root transport on the direct native link branch.
  render({
    component: Root,
    href: '/saved',
    slotProps: {
      root: {
        ref: (node) => {
          refs.push(['root', node]);

          return () => refs.push(['root-cleanup']);
        },
      },
    },
  });

  const node = { tagName: 'A' };
  const cleanup = props().ref(node);

  assert.ok(refs.some(([name, value]) => name === 'root' && value === node));
  assert.ok(refs.some(([name, value]) => name === 'ripple' && value === rippleNode));
  cleanup?.();
  rippleCleanup?.();
  assert.equal(refs.filter(([name]) => name === 'root-cleanup').length, 1);
  assert.equal(refs.filter(([name]) => name === 'ripple-cleanup').length, 1);
});

test('NI-S04/08 registered own-prop roots and native injection retain root identities and children', () => {
  function StrictRoot({ children, slotProps }) {
    return createElement('button', { ...slotProps?.root, 'data-strict-root': '' }, children);
  }

  function StrictSpan({ children, slotProps }) {
    return createElement('span', { ...slotProps?.root, 'data-strict-surface': '' }, children);
  }

  registerSlotComponent(StrictRoot);
  registerSlotComponent(StrictSpan);

  const html = render({
    label: 'Home',
    value: 'home',
    icon: 'Icon',
    badge: '8',
    slots: {
      root: StrictRoot,
      surface: StrictSpan,
      label: StrictSpan,
      bottomLabel: StrictSpan,
      indicator: StrictSpan,
      icon: StrictSpan,
      badge: StrictSpan,
      ripple: StrictSpan,
      focusRing: StrictSpan,
      inlineFocusRing: StrictSpan,
    },
    slotProps: { root: { id: 'home-action', className: 'consumer-home' } },
  });

  assert.match(rootTag(html), /data-strict-root=""/);
  assert.match(rootTag(html), /id="home-action"/);
  assert.match(rootTag(html), /type="button"/);
  assert.match(rootTag(html), /consumer-home/);
  assert.match(
    html,
    new RegExp(
      `data-md3-navigation-inline-label=""[^>]*><span class="${navigationAnatomyClasses.itemLabelContent}">Home`,
    ),
  );
  assert.match(rootTag(html), new RegExp(navigationItemClasses.root));
  assert.match(html, new RegExp(`<span[^>]+${navigationItemClasses.surface}[^>]+data-strict-surface`));

  for (const part of [
    'surface',
    'label',
    'bottomLabel',
    'indicator',
    'icon',
    'badge',
    'ripple',
    'focusRing',
    'inlineFocusRing',
  ]) {
    const nativeTag = html.match(new RegExp(`<span[^>]*class="[^"]*${navigationItemClasses[part]}[^>]*>`))?.[0];

    assert.ok(nativeTag, part);
    assert.match(nativeTag, /data-strict-surface=""/);
  }

  const composed = renderToStaticMarkup(
    renderSlotElement(createElement(NavigationItem, { label: 'Home' }), {
      'id': 'composed-action',
      'aria-describedby': 'description',
      'aria-expanded': true,
      'className': 'native-injected',
    }),
  );

  assert.match(rootTag(composed), /id="composed-action"/);
  assert.match(rootTag(composed), /aria-describedby="description"/);
  assert.match(rootTag(composed), /aria-expanded="true"/);
  assert.match(rootTag(composed), /native-injected/);
  assert.match(rootTag(composed), new RegExp(navigationItemClasses.root));

  const button = render({
    slots: { root: Button },
    slotProps: { root: { 'id': 'library-button', 'aria-describedby': 'help' } },
  });

  assert.match(button, /^<button[^>]*id="library-button"/);
  assert.match(button, /aria-describedby="help"/);
  assert.match(button, /data-md3-navigation-inline-label/);
  assert.match(rootTag(button), new RegExp(navigationItemClasses.root));
});

test('NI-C01/03 stable configuration classes and custom properties survive actual native replacement slots', () => {
  const html = render({
    href: '/home',
    selected: true,
    disabled: true,
    disableRipple: true,
    icon: 'Icon',
    badge: '2',
    slots: { root: 'a', label: 'strong', surface: 'span' },
    slotProps: {
      root: { style: { [navigationItemTokens.labelFontSize]: '19px', [navigationItemTokens.disabledColor]: 'red' } },
      badge: { style: { [navigationItemTokens.badgeGap]: '14px' } },
    },
  });

  for (const key of ['root', 'selected', 'disabled', 'withIcon', 'withLabel', 'link', 'rippleDisabled']) {
    assert.match(rootTag(html), new RegExp(navigationItemClasses[key]));
  }

  assert.match(rootTag(html), /aria-current="page"/);
  assert.match(rootTag(html), /aria-disabled="true"/);
  assert.doesNotMatch(rootTag(html), /href=/);
  assert.match(rootTag(html), /--md-comp-navigation-item-label-font-size:19px/);
  assert.match(rootTag(html), /--md-comp-navigation-item-disabled-color:red/);
  assert.match(html, /--md-comp-navigation-item-badge-gap:14px/);
  assert.match(html, new RegExp(`<strong[^>]*${navigationItemClasses.label}`));
});
