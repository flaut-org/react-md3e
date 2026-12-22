import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Render current source without changing dist. Stub only extracted strings, not component behavior.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-badge-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'badge-slot-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0badge-slot-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0badge-slot-style:')) {
          const content = readFileSync(id.slice('\0badge-slot-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./badge-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source Badge runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Badge, badgeClasses, badgeTokens, createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  pathToFileURL(runtimePath)
);
const render = (props, children) => renderToStaticMarkup(createElement(Badge, props, children));
const tag = (html, marker) => html.match(new RegExp(`<[^>]*${marker}[^>]*>`))?.[0] ?? '';
const classesOf = (element) => element.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('BADGE-SLOT-G1/L1/V1 default anatomy preserves the anchor and Material indicator selectors', () => {
  const html = render({ badgeContent: 12 }, createElement('svg', { 'aria-hidden': true }));

  assert.match(html, /^<span class="[^"]+" data-md3-badge="" data-anchored="true">/);
  assert.match(html, /<svg aria-hidden="true"><\/svg><span class="[^"]+" aria-hidden="true"/);
  assert.match(html, /data-md3-badge-indicator="" data-variant="large" data-invisible="false">12<\/span><\/span>$/);
  assert.equal((html.match(/<span\b/g) ?? []).length, 2);
  assert.doesNotMatch(html, /tabindex=|ownerState=|slots=|slotProps=/);

  for (const children of [null, undefined, false, true]) {
    assert.match(render({}, children), /data-anchored="false"/);
  }

  assert.match(render({}, 0), /data-anchored="true">0<span /);
  assert.match(render({ invisible: true }, 'Inbox'), /data-anchored="true">Inbox<span /);
  assert.match(render({ invisible: true }, 'Inbox'), /data-invisible="true"/);
});

test('BADGE-SLOT-L1/I1/N2 slot decorations merge while content and indicator semantics remain owned', () => {
  const html = render(
    {
      'badgeContent': 7,
      'id': 'ignored-top-id',
      'className': 'ignored-top-class',
      'aria-label': 'ignored-top-aria',
      'slotProps': {
        root: {
          'id': 'inbox',
          'dir': 'rtl',
          'aria-label': 'Inbox, 7 unread messages',
          'className': 'consumer-root',
          'style': { marginInline: 8 },
          'data-md3-badge': 'wrong',
          'data-anchored': false,
          'children': 'Injected root',
          'dangerouslySetInnerHTML': { __html: '<b>Injected root</b>' },
        },
        badge: {
          'id': 'count',
          'title': '7 unread',
          'className': 'consumer-indicator',
          'style': { color: 'blue' },
          'data-custom': 'indicator',
          'aria-hidden': false,
          'tabIndex': 0,
          'data-md3-badge-indicator': 'wrong',
          'data-variant': 'small',
          'data-invisible': true,
          'children': 'Injected badge',
          'dangerouslySetInnerHTML': { __html: '<b>Injected badge</b>' },
        },
      },
    },
    'Inbox',
  );

  assert.match(html, /id="inbox"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Inbox, 7 unread messages"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-root');
  assert.match(html, /style="margin-inline:8px"/);
  assert.match(html, /data-anchored="true">Inbox<span /);
  assert.match(html, /id="count"/);
  assert.match(html, /title="7 unread"/);
  assert.match(html, /class="[^"]*consumer-indicator[^"]*"/);
  assert.notEqual([...html.matchAll(/class="([^"]*)"/g)][1]?.[1], 'consumer-indicator');
  assert.match(html, /style="color:blue"/);
  assert.match(html, /data-custom="indicator"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /data-variant="large" data-invisible="false">7<\/span><\/span>$/);
  assert.doesNotMatch(html, /wrong|ignored-top|Injected|tabindex=|ownerState=|slots=|slotProps=/);
});

test('BADGE-SLOT-S1 callbacks resolve once per part with current inferred, count and visibility state', () => {
  const rootStates = [];
  const badgeStates = [];
  const slotProps = {
    root: (state) => {
      rootStates.push(state);

      return { 'data-owner-variant': state.variant };
    },
    badge: (state) => {
      badgeStates.push(state);

      return { title: state.label };
    },
  };

  render({ slotProps });
  render({ badgeContent: 100, max: 99, showZero: true, invisible: true, slotProps }, 'Inbox');
  render({ badgeContent: 0, slotProps });

  assert.deepEqual(rootStates, [
    {
      badgeContent: undefined,
      variant: 'small',
      max: 999,
      showZero: false,
      invisible: false,
      label: '',
      hidden: false,
      anchored: false,
    },
    {
      badgeContent: 100,
      variant: 'large',
      max: 99,
      showZero: true,
      invisible: true,
      label: '99+',
      hidden: true,
      anchored: true,
    },
    {
      badgeContent: 0,
      variant: 'large',
      max: 999,
      showZero: false,
      invisible: false,
      label: '0',
      hidden: true,
      anchored: false,
    },
  ]);
  assert.deepEqual(badgeStates, rootStates);
  assert.ok(rootStates.every((state, index) => state === badgeStates[index]));
});

test('BADGE-SLOT-G1/I1/N1 native and forwarding replacements preserve both parts and decorative focus', () => {
  const ForwardedRoot = (props) => createElement('div', { ...props, 'data-forwarded-root': '' });
  const ForwardedBadge = (props) => createElement('mark', { ...props, 'data-forwarded-badge': '' });

  for (const slots of [
    { root: 'div', badge: 'mark' },
    { root: ForwardedRoot, badge: ForwardedBadge },
  ]) {
    const html = render(
      { badgeContent: 'Updated', slots, slotProps: { root: { id: 'root' }, badge: { id: 'indicator' } } },
      'Inbox',
    );

    assert.match(html, /^<div /);
    assert.match(html, /id="root"/);
    assert.match(html, /data-md3-badge="" data-anchored="true"/);
    assert.match(html, />Inbox<mark /);
    assert.match(html, /id="indicator"/);
    assert.match(html, /tabindex="-1" aria-hidden="true"/);
    assert.match(html, />Upd…<\/mark><\/div>$/);
    assert.equal((html.match(/<mark\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
  }
});

test('BADGE-SLOT-I1/N1 both slot event handlers and React 19 callback-ref cleanups are forwarded', () => {
  const calls = [];
  const slot = (name) => ({
    ref: (node) => {
      calls.push([name, node]);

      return () => calls.push(`${name}-cleanup`);
    },
    onClick: (event) => calls.push([name, event]),
  });
  const root = Badge({ badgeContent: 7, slotProps: { root: slot('root'), badge: slot('badge') } });
  const indicator = root.props.children[1];
  const rootNode = { id: 'root' };
  const indicatorNode = { id: 'badge' };
  const event = new Event('click');
  const rootCleanup = root.props.ref(rootNode);
  const indicatorCleanup = indicator.props.ref(indicatorNode);

  root.props.onClick(event);
  indicator.props.onClick(event);
  indicatorCleanup();
  rootCleanup();

  assert.deepEqual(calls, [
    ['root', rootNode],
    ['badge', indicatorNode],
    ['root', event],
    ['badge', event],
    'badge-cleanup',
    'root-cleanup',
  ]);
});

test('BADGE-SLOT-N1 registered own-prop replacements and Badge itself bridge native props without extra DOM', () => {
  function OwnPart({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-part': '' }, children);
  }

  registerSlotComponent(OwnPart, 'root');

  const html = render(
    {
      badgeContent: 8,
      slots: { root: OwnPart, badge: OwnPart },
      slotProps: { root: { id: 'own-root' }, badge: { id: 'own-badge' } },
    },
    'Inbox',
  );

  assert.match(html, /id="own-root"/);
  assert.match(html, /id="own-badge"/);
  assert.equal((html.match(/<span\b/g) ?? []).length, 2);
  assert.equal((html.match(/data-own-part=""/g) ?? []).length, 2);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, />8<\/span><\/span>$/);

  const composed = renderToStaticMarkup(createSlotElement(Badge, { id: 'parent-root' }, 'Parent anchor'));

  assert.match(composed, /id="parent-root"/);
  assert.match(composed, /data-anchored="true">Parent anchor<span /);
});

test('BADGE-SLOT-I1/N1 primitive composition preserves callback state, consumer-first events and both ref cleanups', () => {
  const calls = [];
  const cleanups = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => cleanups.push(name);
  };
  const composed = renderSlotElement(
    createElement(
      Badge,
      {
        badgeContent: 9,
        slotProps: {
          root: (state) => ({
            title: state.label,
            className: 'own-root',
            style: { color: 'blue' },
            ref: ref('consumer-ref'),
            onClick: () => calls.push('consumer-click'),
          }),
        },
      },
      'Inbox',
    ),
    {
      'id': 'primitive-root',
      'aria-label': 'Inbox, 9 unread messages',
      'className': 'primitive-root',
      'style': { padding: 4 },
      'ref': ref('primitive-ref'),
      'onClick': () => calls.push('primitive-click'),
    },
  );
  const root = Badge(composed.props);
  const html = renderToStaticMarkup(root);
  const node = { id: 'root' };
  const cleanup = root.props.ref(node);

  root.props.onClick(new Event('click'));
  cleanup();

  assert.equal(composed.props.ref, undefined);
  assert.equal(composed.props.onClick, undefined);
  assert.match(html, /id="primitive-root"/);
  assert.match(html, /aria-label="Inbox, 9 unread messages"/);
  assert.match(html, /title="9"/);
  assert.match(html, /class="[^"]*own-root[^"]*primitive-root[^"]*"/);
  assert.match(html, /style="padding:4px;color:blue"/);
  assert.match(html, /data-anchored="true">Inbox<span /);
  assert.deepEqual(calls, [['consumer-ref', node], ['primitive-ref', node], 'consumer-click', 'primitive-click']);
  assert.deepEqual(cleanups, ['consumer-ref', 'primitive-ref']);
});

test('BADGE-CSS-02/05 all native branches carry precise structural and effective state classes', () => {
  for (const [props, variant, hidden, label] of [
    [{}, 'small', false, ''],
    [{ badgeContent: 7 }, 'large', false, '7'],
    [{ badgeContent: 7, variant: 'small' }, 'small', false, ''],
    [{ badgeContent: 0 }, 'large', true, '0'],
    [{ badgeContent: 0.4 }, 'large', true, '0'],
    [{ badgeContent: 0, showZero: true }, 'large', false, '0'],
    [{ badgeContent: '0' }, 'large', false, '0'],
    [{ badgeContent: 1000 }, 'large', false, '999+'],
    [{ badgeContent: 100, max: 99 }, 'large', false, '99+'],
    [{ badgeContent: ' New ' }, 'large', false, 'New'],
    [{ badgeContent: '👩‍💻👩‍💻👩‍💻👩‍💻' }, 'large', false, '👩‍💻👩‍💻👩‍💻👩‍💻'],
    [{ badgeContent: 'ééééé' }, 'large', false, 'ééé…'],
    [{ badgeContent: '<&' }, 'large', false, '&lt;&amp;'],
    [{ badgeContent: NaN }, 'large', true, ''],
    [{ badgeContent: '   ' }, 'large', true, ''],
    [{ variant: 'large' }, 'large', true, ''],
    [{ badgeContent: 'New', invisible: true }, 'large', true, 'New'],
  ]) {
    for (const children of [undefined, false, 0, 'Inbox']) {
      const html = render(props, children);
      const root = tag(html, 'data-md3-badge=""');
      const indicator = tag(html, 'data-md3-badge-indicator=""');
      const rootClasses = classesOf(root);
      const indicatorClasses = classesOf(indicator);
      const anchored = children === 0 || children === 'Inbox';

      assert.ok(rootClasses.includes(badgeClasses.root));
      assert.equal(rootClasses.includes(badgeClasses.anchored), anchored);
      assert.ok(indicatorClasses.includes(badgeClasses.badge));
      assert.ok(indicatorClasses.includes(badgeClasses[variant]));
      assert.equal(
        indicatorClasses.filter((name) => [badgeClasses.small, badgeClasses.large].includes(name)).length,
        1,
      );
      assert.equal(indicatorClasses.includes(badgeClasses.invisible), hidden);
      assert.match(root, new RegExp(`data-anchored="${anchored}"`));
      assert.match(indicator, new RegExp(`data-variant="${variant}" data-invisible="${hidden}"`));
      assert.ok(html.endsWith(`>${label}</span></span>`));
      assert.equal((html.match(/<span\b/g) ?? []).length, 2);
      assert.doesNotMatch(html, /style=|--md-comp-badge-/);
    }
  }
});

test('BADGE-CSS-02/06 native, forwarding and registered replacements merge semantic classes without wrappers', () => {
  function ForwardingRoot(props) {
    return createElement('section', props);
  }

  function OwnPart({ children, slotProps }) {
    return createElement('mark', slotProps.root, children);
  }

  registerSlotComponent(OwnPart, 'root');

  for (const slots of [
    { root: 'section', badge: 'mark' },
    { root: ForwardingRoot, badge: OwnPart },
  ]) {
    const states = [];
    const html = render(
      {
        badgeContent: 0,
        slots,
        slotProps: {
          root: (state) => {
            states.push(state);

            return { 'className': 'consumer-root', 'aria-label': 'Inbox', 'data-anchored': false };
          },
          badge: {
            'className': 'consumer-indicator',
            'data-variant': 'small',
            'data-invisible': false,
            'aria-hidden': false,
            'tabIndex': 0,
          },
        },
      },
      createElement('svg', { 'className': 'consumer-icon', 'aria-hidden': true }),
    );
    const root = tag(html, 'data-md3-badge=""');
    const indicator = tag(html, 'data-md3-badge-indicator=""');

    for (const name of [badgeClasses.root, badgeClasses.anchored, 'consumer-root']) {
      assert.ok(classesOf(root).includes(name));
    }

    for (const name of [badgeClasses.badge, badgeClasses.large, badgeClasses.invisible, 'consumer-indicator']) {
      assert.ok(classesOf(indicator).includes(name));
    }

    assert.equal(states.length, 1);
    assert.equal(states[0].hidden, true);
    assert.match(root, /^<section\b/);
    assert.match(indicator, /^<mark\b/);
    assert.match(indicator, /tabindex="-1"/);
    assert.match(indicator, /aria-hidden="true"/);
    assert.match(html, /<svg class="consumer-icon" aria-hidden="true"><\/svg><mark /);
    assert.equal((html.match(/<(?:section|mark)\b/g) ?? []).length, 2);
    assert.doesNotMatch(tag(html, 'consumer-icon'), /md3e-Badge-/);
    assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
  }
});

test('BADGE-CSS-04/07 ancestor and root token declarations forward without descendant public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [badgeTokens.containerColor]: '#123456', [badgeTokens.smallSize]: '10px' } },
      createElement(
        Badge,
        {
          badgeContent: 7,
          slotProps: {
            root: {
              style: { [badgeTokens.largeMinSize]: '24px', [badgeTokens.labelFontWeight]: 700 },
            },
          },
        },
        'Inbox',
      ),
    ),
  );

  for (const declaration of [
    '--md-comp-badge-container-color:#123456',
    '--md-comp-badge-small-size:10px',
    '--md-comp-badge-large-min-size:24px',
    '--md-comp-badge-label-font-weight:700',
  ]) {
    assert.equal(html.split(declaration).length - 1, 1);
  }

  assert.doesNotMatch(tag(html, 'data-md3-badge-indicator=""'), /style=/);
  assert.doesNotMatch(render({}), /style=|--md-comp-badge-/);
});
