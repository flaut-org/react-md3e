import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeProvider, themeProviderClasses, themeProviderTokens } from '@flaut-travel/react-md3e/theme-provider';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props) => renderToStaticMarkup(createElement(ThemeProvider, props, 'Scope content'));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

test('TP-CSS-01 native and forwarding scopes merge exactly the selected semantic scheme without wrappers', () => {
  const ForwardingRoot = (props) => createElement('article', { ...props, 'data-forwarded': '' });
  const schemeClasses = [
    themeProviderClasses.light,
    themeProviderClasses.dark,
    themeProviderClasses.system,
    themeProviderClasses.inherit,
  ];

  for (const [scheme, selected] of [
    [undefined, themeProviderClasses.system],
    ['light', themeProviderClasses.light],
    ['dark', themeProviderClasses.dark],
    ['system', themeProviderClasses.system],
    ['inherit', themeProviderClasses.inherit],
  ]) {
    for (const root of [undefined, 'section', ForwardingRoot]) {
      const html = render({
        colorScheme: scheme,
        slots: { root },
        slotProps: {
          root: {
            'className': 'consumer-scope',
            'aria-label': 'Scoped content',
            'data-md3-theme': 'incorrect',
            'data-color-scheme': 'incorrect',
          },
        },
      });
      const classes = classesOf(html);

      assert.ok(classes.includes(themeProviderClasses.root));
      assert.deepEqual(
        classes.filter((name) => schemeClasses.includes(name)),
        [selected],
      );
      assert.ok(classes.includes('consumer-scope'));
      assert.equal(
        classes.length,
        4,
        'Retain the private extracted class alongside the three public/consumer classes.',
      );
      assert.equal((html.match(/<(?:div|section|article)\b/g) ?? []).length, 1);
      assert.match(html, /aria-label="Scoped content"/);
      assert.match(html, /data-md3-theme=""/);
      assert.match(html, new RegExp(`data-color-scheme="${scheme ?? 'system'}"`));
      assert.doesNotMatch(html, /incorrect|ownerState=|slots=|slotProps=/);
    }
  }
});

test('TP-CSS-02 scope tokens merge with generated variables and are never defaulted on nested roots', () => {
  const theme = createTheme();
  const html = render({
    theme,
    colorScheme: 'dark',
    slots: { root: 'section' },
    slotProps: {
      root: {
        style: {
          [themeProviderTokens.color]: '#102030',
          [themeProviderTokens.backgroundColor]: '#d0e0f0',
          [themeProviderTokens.fontFamily]: 'Georgia, serif',
          '--md-sys-color-surface': '#fafafa',
          'padding': 8,
        },
      },
    },
  });

  assert.match(html, /--md-comp-theme-provider-color:#102030/);
  assert.match(html, /--md-comp-theme-provider-background-color:#d0e0f0/);
  assert.match(html, /--md-comp-theme-provider-font-family:Georgia, serif/);
  assert.match(html, /--md-sys-color-surface:#fafafa/);
  assert.match(html, /--md-breakpoint-sm:600px/);
  assert.match(html, /padding:8px/);
  assert.doesNotMatch(render({}), /style=|--md-comp-theme-provider-/);

  const nested = renderToStaticMarkup(
    createElement(
      'main',
      { style: { [themeProviderTokens.color]: '#102030' } },
      createElement(ThemeProvider, { colorScheme: 'light' }, createElement(ThemeProvider, { colorScheme: 'system' })),
    ),
  );

  assert.equal((nested.match(/--md-comp-theme-provider-color:/g) ?? []).length, 1);
  assert.equal((nested.match(/md3e-ThemeProvider-root/g) ?? []).length, 2);
});

test('TPI-003 inheriting scopes are explicit and leave existing system defaults unchanged', () => {
  assert.match(render({ colorScheme: 'inherit' }), /data-color-scheme="inherit"/);
  assert.match(render({}), /data-color-scheme="system"/);
});

test('ThemeProvider renders its default scope and accepts native props only through the root slot', () => {
  const html = render({ slotProps: { root: { 'id': 'theme', 'dir': 'rtl', 'aria-label': 'Brand', 'data-value': 3 } } });

  assert.match(html, /^<div /);
  assert.match(html, /id="theme"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Brand"/);
  assert.match(html, /data-value="3"/);
  assert.match(html, /data-md3-theme="" data-color-scheme="system"/);
  assert.match(html, />Scope content<\/div>$/);
  assert.doesNotMatch(render({ id: 'old-native-prop', className: 'old-class' }), /old-native-prop|old-class/);
});
test('native and custom root replacements preserve scope classes, token styles and owned attributes', () => {
  const theme = createTheme();
  const props = {
    theme,
    colorScheme: 'light',
    slotProps: {
      root: {
        'className': 'consumer-theme',
        'style': { '--md-breakpoint-md': '777px', 'padding': 12 },
        'data-md3-theme': 'incorrect',
        'data-color-scheme': 'dark',
      },
    },
  };
  const html = render({ ...props, slots: { root: 'section' } });

  assert.match(html, /^<section /);
  assert.match(html, /class="[^"]*consumer-theme[^"]*"/);
  assert.match(html, /--md-breakpoint-md:777px/);
  assert.match(html, /--md-breakpoint-sm:600px/);
  assert.match(html, /padding:12px/);
  assert.match(html, /data-md3-theme="" data-color-scheme="light"/);
  assert.match(html, />Scope content<\/section>$/);

  const custom = render({
    ...props,
    slots: { root: (rootProps) => createElement('div', { ...rootProps, 'data-custom-root': '' }) },
  });
  const customClasses = classesOf(custom);

  assert.ok(customClasses.includes(themeProviderClasses.root));
  assert.ok(customClasses.includes(themeProviderClasses.light));
  assert.ok(!customClasses.includes(themeProviderClasses.system));
  assert.match(custom, /data-custom-root=""/);
  assert.match(custom, /--md-breakpoint-md:777px/);
  assert.match(custom, /Scope content/);
});
test('TP-SLOT-03 root callbacks receive the current theme and normalized scheme exactly once per render', () => {
  const states = [];
  const root = (state) => {
    states.push(state);

    return { 'data-scheme': state.colorScheme, 'data-has-theme': state.theme !== undefined };
  };
  const defaults = render({ slotProps: { root } });
  const theme = createTheme();
  const explicit = render({ theme, colorScheme: 'dark', slots: { root: 'section' }, slotProps: { root } });

  assert.equal(states.length, 2);
  assert.deepEqual(states[0], { theme: undefined, colorScheme: 'system' });
  assert.equal(states[1].theme, theme);
  assert.equal(states[1].colorScheme, 'dark');
  assert.match(defaults, /data-scheme="system" data-has-theme="false"/);
  assert.match(explicit, /data-scheme="dark" data-has-theme="true"/);
  assert.match(explicit, /data-color-scheme="dark"/);
  assert.doesNotMatch(defaults + explicit, /ownerState=|slotProps=|slots=/);
});
test('TP-SLOT-04 default and forwarding roots retain native handlers and React 19 ref cleanup', () => {
  const events = [];
  const nodes = [];
  const cleanups = [];
  const ref = (node) => {
    nodes.push(node);

    return () => cleanups.push(node);
  };
  const rootProps = { ref, onClick: (event) => events.push(event) };
  const root = ThemeProvider({ slotProps: { root: rootProps } });
  const ForwardingRoot = (props) => createElement('div', props);
  const custom = ThemeProvider({ slots: { root: ForwardingRoot }, slotProps: { root: () => rootProps } });
  const rootEvent = new Event('click');
  const customEvent = new Event('click');
  const rootNode = { nodeType: 1, id: 'default-root' };
  const customNode = { nodeType: 1, id: 'custom-root' };
  const rootCleanup = root.props.ref(rootNode);
  const customCleanup = custom.props.ref(customNode);

  root.props.onClick(rootEvent);
  custom.props.onClick(customEvent);
  rootCleanup();
  customCleanup();
  assert.equal(root.type, 'div');
  assert.equal(custom.type, ForwardingRoot);
  assert.equal(root.props.ref, ref);
  assert.equal(custom.props.ref, ref);
  assert.deepEqual(events, [rootEvent, customEvent]);
  assert.deepEqual(nodes, [rootNode, customNode]);
  assert.deepEqual(cleanups, [rootNode, customNode]);
});
test('TP-SLOT-01/02/05 registered own-prop-only root replacements retain the scope on one native node', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const theme = createTheme();
  const html = render({
    theme,
    colorScheme: 'light',
    slots: { root: OwnRoot },
    slotProps: {
      root: {
        'id': 'own-root',
        'aria-label': 'Theme scope',
        'className': 'consumer-class',
        'data-md3-theme': 'incorrect',
        'data-color-scheme': 'dark',
      },
    },
  });

  assert.match(html, /^<article /);
  assert.match(html, /id="own-root"/);
  assert.match(html, /aria-label="Theme scope"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /class="[^"]*consumer-class[^"]*"/);
  assert.ok(classesOf(html).includes(themeProviderClasses.root));
  assert.ok(classesOf(html).includes(themeProviderClasses.light));
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-class');
  assert.match(html, /--md-breakpoint-sm:600px/);
  assert.match(html, /data-md3-theme=""/);
  assert.match(html, /data-color-scheme="light"/);
  assert.match(html, />Scope content<\/article>$/);
  assert.equal((html.match(/<(?:div|article)\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|incorrect/);
});
test('TP-SLOT-04/05 ThemeProvider composition preserves primitive relationships, handlers and both ref cleanups', () => {
  const calls = [];
  const cleanups = [];
  const ownRef = (node) => {
    calls.push(['own-ref', node]);

    return () => cleanups.push('own-ref');
  };
  const primitiveRef = (node) => {
    calls.push(['primitive-ref', node]);

    return () => cleanups.push('primitive-ref');
  };
  const composed = renderSlotElement(
    createElement(
      ThemeProvider,
      {
        colorScheme: 'dark',
        slotProps: {
          root: (state) => ({
            'id': 'consumer-id',
            'className': `consumer-${state.colorScheme}`,
            'aria-describedby': 'consumer-description',
            'ref': ownRef,
            'onClick': () => calls.push('consumer-click'),
          }),
        },
      },
      'Composed scope',
    ),
    {
      'id': 'primitive-id',
      'role': 'region',
      'aria-describedby': 'primitive-description',
      'className': 'primitive-class',
      'ref': primitiveRef,
      'onClick': () => calls.push('primitive-click'),
    },
  );
  const root = ThemeProvider(composed.props);
  const html = renderToStaticMarkup(root);

  assert.match(html, /id="primitive-id"/);
  assert.match(html, /role="region"/);
  assert.match(html, /aria-describedby="consumer-description primitive-description"/);
  assert.match(html, /class="[^"]*consumer-dark[^"]*primitive-class[^"]*"/);
  assert.ok(classesOf(html).includes(themeProviderClasses.root));
  assert.ok(classesOf(html).includes(themeProviderClasses.dark));
  assert.match(html, /data-md3-theme=""/);
  assert.match(html, /data-color-scheme="dark"/);
  assert.match(html, />Composed scope<\/div>$/);

  const node = { nodeType: 1 };
  const cleanup = root.props.ref(node);

  root.props.onClick(new Event('click'));
  cleanup();
  assert.deepEqual(calls, [['own-ref', node], ['primitive-ref', node], 'consumer-click', 'primitive-click']);
  assert.deepEqual(cleanups, ['own-ref', 'primitive-ref']);

  const passive = renderToStaticMarkup(
    createSlotElement(ThemeProvider, { 'id': 'passive-scope', 'aria-label': 'Passive scope' }, 'Passive child'),
  );

  assert.match(passive, /id="passive-scope"/);
  assert.match(passive, /aria-label="Passive scope"/);
  assert.match(passive, /data-md3-theme=""/);
  assert.match(passive, />Passive child<\/div>$/);
});
