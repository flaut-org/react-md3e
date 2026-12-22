import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Render current source without mutating dist. Replacing style exports with strings proves native
// slot/class/prop composition only; it is deliberately not CSS extraction or browser evidence.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-card-action-area-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'card-action-area-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0card-action-area-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0card-action-area-style:')) {
          const content = readFileSync(id.slice('\0card-action-area-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./card-action-area-slots.runtime.ts', import.meta.url)),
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

assert.ok(entry, 'The source CardActionArea runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  Card,
  CardActionArea,
  cardClasses,
  cardActionAreaClasses,
  cardActionAreaTokens,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const render = (props = {}) => renderToStaticMarkup(createElement(CardActionArea, props, 'Open trip'));
const classesOf = (markup) => markup.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('CAA-S01/05 default action remains one Base UI button with an owned decorative ripple and safe form type', () => {
  const html = render();

  assert.match(html, /^<button\b/);
  assert.match(html, /type="button"/);
  assert.match(html, /data-md3-card-action-area=""/);
  assert.match(html, /data-ripple="enabled"/);
  assert.match(html, /<span class="[^"]+" aria-hidden="true"><\/span>Open trip<\/button>$/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.equal((html.match(/<span\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('CAA-S02/04 button callbacks receive resolved configuration and decorate the actual native root and ripple', () => {
  const states = [];
  const html = render({
    disableRipple: true,
    slotProps: {
      root: (state) => {
        states.push(['root', state]);

        return {
          'id': 'trip-action',
          'aria-label': 'Open mountain trip',
          'className': 'consumer-root',
          'style': { paddingInline: 8 },
          'dir': 'rtl',
          'type': 'submit',
          'form': 'booking',
          'name': 'action',
          'value': 'open',
          'disabled': true,
          'data-md3-card-action-area': 'incorrect',
          'data-ripple': 'incorrect',
        };
      },
      ripple: (state) => {
        states.push(['ripple', state]);

        return { 'data-feedback': 'decorative', 'className': 'consumer-ripple', 'aria-hidden': false, 'tabIndex': 0 };
      },
    },
  });

  assert.equal(states.length, 2);
  assert.deepEqual(states.map(([slot]) => slot).sort(), ['ripple', 'root']);
  assert.equal(states[0][1], states[1][1]);
  assert.deepEqual(states[0][1], { disabled: false, disableRipple: true, href: undefined });
  assert.match(html, /id="trip-action"/);
  assert.match(html, /aria-label="Open mountain trip"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-root');
  assert.match(html, /style="padding-inline:8px"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /type="submit"/);
  assert.match(html, /form="booking"/);
  assert.match(html, /name="action"/);
  assert.match(html, /value="open"/);
  assert.match(html, /data-ripple="disabled"/);
  assert.match(html, /data-feedback="decorative"/);
  assert.match(html, /class="[^"]*consumer-ripple[^"]*"/);
  assert.match(html, /aria-hidden="true" tabindex="-1"/);
  assert.doesNotMatch(html, /incorrect|disabled=""|ownerState=|slotProps=|slots=/);
});

test('CAA-S05 enabled anchor slots retain navigation features and native handlers without Base UI button semantics', () => {
  let root;
  const calls = [];
  const states = [];
  const html = render({
    href: '/trips/one',
    slots: {
      root: (props) => {
        root = props;

        return createElement('a', { ...props, 'data-forwarded': '' });
      },
    },
    slotProps: {
      root: (state) => {
        states.push(state);

        return {
          href: '/incorrect',
          target: '_blank',
          rel: 'noopener',
          download: 'trip',
          onClick: () => calls.push('click'),
          onAuxClick: () => calls.push('auxclick'),
        };
      },
    },
  });

  assert.match(html, /^<a\b/);
  assert.match(html, /href="\/trips\/one"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener"/);
  assert.match(html, /download="trip"/);
  assert.match(html, /data-forwarded=""/);
  assert.doesNotMatch(html, /incorrect|role="button"|type="button"|aria-disabled=/);
  assert.deepEqual(states, [{ disabled: false, disableRipple: false, href: '/trips/one' }]);

  root.onClick(new Event('click'));
  root.onAuxClick(new Event('auxclick'));
  assert.deepEqual(calls, ['click', 'auxclick']);
});

test('CAA-S05 disabled link slots cannot restore href, tab order or native activation callbacks', () => {
  let root;
  const calls = [];
  const html = render({
    href: '/unavailable',
    disabled: true,
    slots: {
      root: (props) => {
        root = props;

        return createElement('a', props);
      },
    },
    slotProps: {
      root: {
        'href': '/incorrect',
        'role': 'button',
        'tabIndex': 0,
        'aria-disabled': false,
        'onClick': () => calls.push('click'),
        'onAuxClick': () => calls.push('auxclick'),
      },
    },
  });
  const click = new Event('click', { cancelable: true });
  const auxiliary = new Event('auxclick', { cancelable: true });

  root.onClick(click);
  root.onAuxClick(auxiliary);
  assert.match(html, /^<a\b/);
  assert.match(html, /role="link"/);
  assert.match(html, /aria-disabled="true"/);
  assert.match(html, /tabindex="-1"/);
  assert.doesNotMatch(html, /href=/);
  assert.equal(click.defaultPrevented, true);
  assert.equal(auxiliary.defaultPrevented, true);
  assert.deepEqual(calls, []);
  assert.match(render({ disabled: true, slotProps: { root: { disabled: false } } }), /disabled=""/);
});

test('CAA-S06 registered own-only roots and ripple replacements receive native decoration and owned children', () => {
  function OwnButton({ children, slotProps }) {
    return createElement('button', { ...slotProps.root, 'data-own-button': '' }, children);
  }

  function OwnRipple({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-ripple': '' }, children);
  }

  registerSlotComponent(OwnButton);
  registerSlotComponent(OwnRipple);

  const html = render({
    slots: { root: OwnButton, ripple: OwnRipple },
    slotProps: { root: { id: 'custom-action' }, ripple: { 'data-feedback': 'custom' } },
  });

  assert.match(html, /^<button\b/);
  assert.match(html, /id="custom-action"/);
  assert.match(html, /type="button"/);
  assert.match(html, /data-md3-card-action-area=""/);
  assert.match(html, /data-own-button=""/);
  assert.match(html, /data-own-ripple=""/);
  assert.match(html, /data-feedback="custom"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /tabindex="-1"/);
  assert.match(html, /Open trip<\/button>$/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('CAA-S06 native composition preserves consumer-first handlers and both React 19 root-ref cleanups', () => {
  let root;
  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(CardActionArea, {
      href: '/trip',
      children: 'Composed action',
      slots: {
        root: (props) => {
          root = props;

          return createElement('a', props);
        },
      },
      slotProps: {
        root: () => ({
          className: 'consumer-class',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-action',
      className: 'primitive-class',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const html = renderToStaticMarkup(composed);
  const cleanup = root.ref({ nodeType: 1 });

  root.onClick(new Event('click'));
  cleanup();
  assert.match(html, /id="composed-action"/);
  assert.match(html, /class="[^"]*consumer-class[^"]*primitive-class[^"]*"/);
  assert.match(html, /Composed action<\/a>$/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});

test('CAA-CSS-01/05: stable native root/ripple classes survive both branches, states and every replacement mode', () => {
  function ForwardingButton(props) {
    return createElement('button', props);
  }

  function ForwardingLink(props) {
    return createElement('a', props);
  }

  function ForwardingRipple(props) {
    return createElement('span', props);
  }

  function OwnButton({ children, slotProps }) {
    return createElement('button', slotProps.root, children);
  }

  function OwnLink({ children, slotProps }) {
    return createElement('a', slotProps.root, children);
  }

  function OwnRipple({ children, slotProps }) {
    return createElement('span', slotProps.root, children);
  }

  for (const component of [OwnButton, OwnLink, OwnRipple]) {
    registerSlotComponent(component, 'root');
  }

  for (const link of [false, true]) {
    const tagName = link ? 'a' : 'button';
    const replacements = [
      undefined,
      { root: tagName, ripple: 'span' },
      { root: link ? ForwardingLink : ForwardingButton, ripple: ForwardingRipple },
      { root: link ? OwnLink : OwnButton, ripple: OwnRipple },
    ];

    for (const slots of replacements) {
      for (const disabled of [false, true]) {
        for (const disableRipple of [false, true]) {
          const html = render({
            ...(link ? { href: '/trip' } : {}),
            disabled,
            disableRipple,
            slots,
            slotProps: { root: { className: 'local-action' }, ripple: { className: 'local-feedback' } },
          });
          const rootClasses = classesOf(html);
          const rippleMarkup = html.match(/<span\b[^>]*>/)?.[0] ?? '';
          const rippleClasses = classesOf(rippleMarkup);

          assert.ok(html.startsWith(`<${tagName} `));
          assert.ok(rootClasses.includes(cardActionAreaClasses.root));
          assert.ok(rootClasses.includes('local-action'));
          assert.ok(rootClasses.includes('source-cardActionArea'));
          assert.ok(rippleClasses.includes(cardActionAreaClasses.ripple));
          assert.ok(rippleClasses.includes('local-feedback'));
          assert.ok(rippleClasses.includes('source-rippleSurface'));
          assert.match(rippleMarkup, /aria-hidden="true"/);
          assert.equal((html.match(new RegExp(`<${tagName}\\b`, 'g')) ?? []).length, 1);
          assert.equal((html.match(/<span\b/g) ?? []).length, 1);
          assert.match(html, new RegExp(`data-ripple="${disableRipple ? 'disabled' : 'enabled'}"`));
          assert.ok(html.endsWith(`</span>Open trip</${tagName}>`));
          assert.doesNotMatch(html, /style=|ownerState=|slotProps=|slots=/);

          if (link) {
            assert.doesNotMatch(html, /role="button"|type="button"/);

            if (disabled) {
              assert.doesNotMatch(html, /href=/);
              assert.match(html, /aria-disabled="true"/);
            } else {
              assert.match(html, /href="\/trip"/);
            }
          } else {
            assert.match(html, /type="button"/);
            assert.equal(html.includes('disabled=""'), disabled);
          }
        }
      }
    }
  }
});

test('CAA-CSS-01/06: forwarding ripple keeps its merged React 19 ref and cleanup on both native branches', () => {
  for (const href of [undefined, '/trip']) {
    let ripple;
    const nodes = [];
    const cleanups = [];
    const html = render({
      href,
      slots: {
        ripple: (props) => {
          ripple = props;

          return createElement('span', props);
        },
      },
      slotProps: {
        ripple: {
          className: 'forwarded-ripple',
          ref: (node) => {
            nodes.push(node);

            return () => cleanups.push(node);
          },
        },
      },
    });
    const node = { nodeType: 1, tagName: 'SPAN' };
    const cleanup = ripple.ref(node);

    cleanup();
    assert.match(html, new RegExp(cardActionAreaClasses.ripple));
    assert.match(html, /forwarded-ripple/);
    assert.match(html, /aria-hidden="true" tabindex="-1"/);
    assert.deepEqual(nodes, [node]);
    assert.deepEqual(cleanups, [node]);
  }
});

test('CAA-CSS-07: ancestor/local token declarations forward once without library inline public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      {
        style: {
          [cardActionAreaTokens.minHeight]: '64px',
          [cardActionAreaTokens.stateLayerColor]: 'navy',
          [cardActionAreaTokens.hoverStateLayerOpacity]: 0.2,
          [cardActionAreaTokens.focusStateLayerOpacity]: 0.3,
          [cardActionAreaTokens.pressedStateLayerOpacity]: 0.4,
          [cardActionAreaTokens.focusOutlineColor]: 'purple',
          [cardActionAreaTokens.focusOutlineWidth]: '5px',
          [cardActionAreaTokens.disabledContainerColor]: 'beige',
          [cardActionAreaTokens.disabledColor]: 'gray',
          [cardActionAreaTokens.disabledMediaOpacity]: 0.6,
        },
      },
      createElement(CardActionArea, { slotProps: { root: { id: 'inherited-action' } } }, 'Inherited'),
      createElement(
        CardActionArea,
        {
          href: '/trip',
          slotProps: {
            root: { id: 'local-action', style: { [cardActionAreaTokens.minHeight]: '72px', paddingInline: 8 } },
            ripple: { style: { opacity: 0.7 } },
          },
        },
        'Local',
      ),
    ),
  );
  const inheritedRoot = html.match(/<button\b[^>]*id="inherited-action"[^>]*>/)?.[0] ?? '';

  assert.ok(classesOf(inheritedRoot).includes(cardActionAreaClasses.root));
  assert.doesNotMatch(inheritedRoot, /style=/);

  for (const declaration of [
    '--md-comp-card-action-area-min-height:64px',
    '--md-comp-card-action-area-state-layer-color:navy',
    '--md-comp-card-action-area-hover-state-layer-opacity:0.2',
    '--md-comp-card-action-area-focus-state-layer-opacity:0.3',
    '--md-comp-card-action-area-pressed-state-layer-opacity:0.4',
    '--md-comp-card-action-area-focus-outline-color:purple',
    '--md-comp-card-action-area-focus-outline-width:5px',
    '--md-comp-card-action-area-disabled-container-color:beige',
    '--md-comp-card-action-area-disabled-color:gray',
    '--md-comp-card-action-area-disabled-media-opacity:0.6',
    '--md-comp-card-action-area-min-height:72px',
  ]) {
    assert.equal(html.split(declaration).length - 1, 1);
  }

  assert.match(html, /padding-inline:8px/);
  assert.match(html, /style="opacity:0.7"/);
  assert.doesNotMatch(render(), /style=|--md-comp-/);
});

test('CAA-CSS-09: Card sees the stable action root as a direct native child in both branches and replacements', () => {
  for (const href of [undefined, '/trip']) {
    const tagName = href === undefined ? 'button' : 'a';
    const ForwardingRoot = (props) => createElement(tagName, props);

    function OwnRoot({ children, slotProps }) {
      return createElement(tagName, slotProps.root, children);
    }

    registerSlotComponent(OwnRoot, 'root');

    for (const root of [undefined, tagName, ForwardingRoot, OwnRoot]) {
      const html = renderToStaticMarkup(
        createElement(
          Card,
          { component: 'article', variant: 'outlined' },
          createElement(CardActionArea, { href, ...(root ? { slots: { root } } : {}) }, 'Open card'),
          createElement('button', { type: 'button' }, 'Save independently'),
        ),
      );
      const directAction = html.match(/^<article\b[^>]*>(<(?:button|a)\b[^>]*>)/)?.[1] ?? '';

      assert.ok(classesOf(html).includes(cardClasses.root));
      assert.ok(directAction.startsWith(`<${tagName} `));
      assert.ok(classesOf(directAction).includes(cardActionAreaClasses.root));
      assert.match(html, /data-md3-card-action-area=""/);
      assert.ok(html.endsWith(`Open card</${tagName}><button type="button">Save independently</button></article>`));
      assert.doesNotMatch(html, /style=|role="button"/);
    }
  }
});
