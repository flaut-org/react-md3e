import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Fab, fabClasses, fabTokens } from '@flaut-travel/react-md3e/fab';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) =>
  renderToStaticMarkup(
    createElement(Fab, { children: '+', slotProps: { root: { 'aria-label': 'Create' } }, ...props }),
  );

test('FAB-S01/02/07 default Fab retains one named Button control and its decorative icon', () => {
  const html = render();

  assert.match(html, /^<button\b/);
  assert.match(html, /type="button"/);
  assert.match(html, /aria-label="Create"/);
  assert.match(html, /data-md3-fab=""/);
  assert.match(html, /data-md3-fab-button=""/);
  assert.match(html, /data-fab-size="regular"/);
  assert.match(html, /data-fab-color="primaryContainer"/);
  assert.match(html, /data-lowered="false"/);
  assert.match(
    html,
    /<span[^>]*class="[^"]*md3e-Fab-icon[^"]*"[^>]*data-md3-fab-icon="" aria-hidden="true">\+<\/span>/,
  );
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-fab-icon=""/g) ?? []).length, 1);
  assert.doesNotMatch(html, /aria-pressed=|ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-root', className: 'legacy-class' }), /legacy-root|legacy-class/);
  assert.throws(() => render({ slotProps: { root: { 'aria-label': ' ' } } }), /requires a non-empty/);
});

test('FAB-S04/05/07 callbacks share normalized state and native attributes reach their actual root/icon nodes', () => {
  const seen = [];
  const html = render({
    size: 'medium',
    color: 'tertiaryContainer',
    lowered: true,
    disableRipple: true,
    slotProps: {
      root: (state) => {
        seen.push(['root', state]);

        return {
          'aria-label': `Create ${state.size}`,
          'id': 'create-action',
          'className': 'consumer-fab',
          'style': { marginInlineStart: 12 },
          'type': 'submit',
          'name': 'intent',
          'value': 'create',
          'form': 'compose-form',
          'data-md3-fab': 'incorrect',
          'data-fab-size': 'incorrect',
          'aria-pressed': true,
        };
      },
      icon: (state) => {
        seen.push(['icon', state]);

        return { 'className': 'consumer-icon', 'data-icon-owner': state.color, 'aria-hidden': false, 'tabIndex': 0 };
      },
    },
  });

  assert.equal(seen.length, 2);
  assert.deepEqual(
    seen.map(([part]) => part),
    ['root', 'icon'],
  );
  assert.equal(seen[0][1], seen[1][1]);
  assert.deepEqual(seen[0][1], {
    children: '+',
    size: 'medium',
    color: 'tertiaryContainer',
    lowered: true,
    disabled: false,
    disableRipple: true,
    href: undefined,
  });
  assert.match(html, /id="create-action"/);
  assert.match(html, /aria-label="Create medium"/);
  assert.match(html, /class="[^"]*consumer-fab[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-fab');
  assert.match(html, /style="margin-inline-start:12px"/);
  assert.match(html, /type="submit"/);
  assert.match(html, /name="intent"/);
  assert.match(html, /value="create"/);
  assert.match(html, /form="compose-form"/);
  assert.match(html, /data-fab-size="medium"/);
  assert.match(html, /data-fab-color="tertiaryContainer"/);
  assert.match(html, /data-ripple="disabled"/);
  assert.match(html, /class="[^"]*md3e-Fab-icon[^"]*consumer-icon[^"]*"/);
  assert.match(html, /data-icon-owner="tertiaryContainer"/);
  assert.match(html, /aria-hidden="true" tabindex="-1"/);
  assert.doesNotMatch(html, /incorrect|aria-pressed=|ownerState=|slotProps=|slots=/);
});

test('FAB-S05/06 enabled and disabled link roots preserve navigation attributes and native veto behavior', () => {
  let root;
  const calls = [];
  const Root = (props) => {
    root = props;

    return createElement('a', props);
  };
  const props = {
    href: '/create',
    slots: { root: Root },
    slotProps: {
      root: {
        'aria-label': 'Create',
        'href': '/incorrect',
        'target': '_blank',
        'rel': 'noopener',
        'download': 'document',
        'aria-disabled': false,
        'tabIndex': 0,
        'onClick': () => calls.push('click'),
        'onAuxClick': () => calls.push('auxclick'),
      },
    },
  };
  const enabled = render(props);

  root.onClick(new Event('click'));
  root.onAuxClick(new Event('auxclick'));
  assert.deepEqual(calls, ['click', 'auxclick']);
  assert.match(enabled, /^<a\b/);
  assert.match(enabled, /href="\/create"/);
  assert.match(enabled, /target="_blank"/);
  assert.match(enabled, /rel="noopener"/);
  assert.match(enabled, /download="document"/);
  assert.doesNotMatch(enabled, /incorrect|aria-disabled=/);
  calls.length = 0;

  const disabled = render({ ...props, disabled: true });
  const click = new Event('click', { cancelable: true });
  const auxiliary = new Event('auxclick', { cancelable: true });

  root.onClick(click);
  root.onAuxClick(auxiliary);
  assert.equal(click.defaultPrevented, true);
  assert.equal(auxiliary.defaultPrevented, true);
  assert.deepEqual(calls, []);
  assert.match(disabled, /role="link"/);
  assert.match(disabled, /aria-disabled="true"/);
  assert.match(disabled, /tabindex="-1"/);
  assert.doesNotMatch(disabled, /href=/);
  assert.match(
    render({ disabled: true, slotProps: { root: { 'aria-label': 'Unavailable', 'disabled': false } } }),
    /disabled=""/,
  );
});

test('FAB-S02/04/07 registered own-only replacements receive native root/icon decorations and owned children', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('button', { ...slotProps.root, 'data-own-fab': '' }, children);
  }

  function OwnIcon({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-icon': '' }, children);
  }

  registerSlotComponent(OwnRoot);
  registerSlotComponent(OwnIcon);

  const html = render({
    slots: { root: OwnRoot, icon: OwnIcon },
    slotProps: { root: { 'aria-label': 'Create', 'id': 'own-fab' }, icon: { 'data-feedback': 'icon' } },
  });

  assert.match(html, /^<button\b/);
  assert.match(html, /id="own-fab"/);
  assert.match(html, /aria-label="Create"/);
  assert.match(html, /type="button"/);
  assert.match(html, /data-own-fab=""/);
  assert.match(html, /data-own-icon=""/);
  assert.match(html, /data-feedback="icon"/);
  assert.match(html, /data-md3-fab-icon=""/);
  assert.match(html, /aria-hidden="true"/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('FAB-S06 root composition preserves consumer-first activation and both React 19 ref cleanups', () => {
  let root;
  const calls = [];
  const cleanups = [];
  const element = renderSlotElement(
    createElement(Fab, {
      href: '/compose',
      children: '+',
      slots: {
        root: (props) => {
          root = props;

          return createElement('a', props);
        },
      },
      slotProps: {
        root: (state) => ({
          'aria-label': `Create ${state.size}`,
          'className': 'consumer-root',
          'ref': () => () => cleanups.push('consumer'),
          'onClick': () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-fab',
      className: 'primitive-root',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const html = renderToStaticMarkup(element);
  const cleanup = root.ref({ nodeType: 1 });

  root.onClick(new Event('click'));
  cleanup();
  assert.match(html, /id="composed-fab"/);
  assert.match(html, /aria-label="Create regular"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*primitive-root[^"]*"/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});

test('FAB-CSS-05 actual button/link/replacement slots retain semantic state classes and root token input', () => {
  const sizes = {
    small: fabClasses.sizeSmall,
    regular: fabClasses.sizeRegular,
    medium: fabClasses.sizeMedium,
    large: fabClasses.sizeLarge,
  };
  const colors = {
    primaryContainer: fabClasses.colorPrimaryContainer,
    secondaryContainer: fabClasses.colorSecondaryContainer,
    tertiaryContainer: fabClasses.colorTertiaryContainer,
    primary: fabClasses.colorPrimary,
    secondary: fabClasses.colorSecondary,
    tertiary: fabClasses.colorTertiary,
    surface: fabClasses.colorSurface,
  };

  function OwnRoot({ children, slotProps }) {
    return createElement('button', slotProps.root, children);
  }

  function ForwardingLink(props) {
    return createElement('a', props);
  }

  registerSlotComponent(OwnRoot);

  for (const [size, sizeClass] of Object.entries(sizes)) {
    for (const [color, colorClass] of Object.entries(colors)) {
      for (const configuration of [
        {},
        { slots: { root: 'button', icon: 'i' } },
        { slots: { root: OwnRoot, icon: 'i' } },
        { href: '/create' },
        { href: '/create', slots: { root: ForwardingLink, icon: 'i' } },
      ]) {
        const lowered = size === 'medium';
        const disabled = color === 'secondary';
        const html = render({
          ...configuration,
          size,
          color,
          lowered,
          disabled,
          slotProps: {
            root: {
              'aria-label': 'Create',
              'className': 'consumer-root',
              'style': { [fabTokens.containerSize]: '68px', [fabTokens.elevation]: 'none' },
            },
            icon: { className: 'consumer-icon' },
          },
        });
        const root = html.match(/^<(button|a)\b[^>]*>/)?.[0];
        const classes = root?.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];
        const icon = html.match(/<(span|i)\b[^>]*data-md3-fab-icon=""[^>]*>/)?.[0];

        assert.ok(root, 'The native control is the root, without a styling wrapper.');

        for (const expected of [fabClasses.root, sizeClass, colorClass, 'consumer-root']) {
          assert.ok(classes.includes(expected), `Missing native root class ${expected}.`);
        }

        assert.equal(Object.values(sizes).filter((className) => classes.includes(className)).length, 1);
        assert.equal(Object.values(colors).filter((className) => classes.includes(className)).length, 1);
        assert.equal(classes.includes(fabClasses.lowered), lowered);
        assert.equal(classes.includes(fabClasses.disabled), disabled);
        assert.match(root, /style="--md-comp-fab-container-size:68px;--md-comp-fab-elevation:none"/);
        assert.match(icon ?? '', /class="[^"]*md3e-Fab-icon[^"]*consumer-icon[^"]*"/);
        assert.match(icon ?? '', /aria-hidden="true"/);
        assert.equal((html.match(/<(button|a)\b/g) ?? []).length, 1);
        assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|--_md3e-context-/);
      }
    }
  }

  assert.doesNotMatch(render(), /style=/, 'No public or contextual defaults are written inline.');
});
