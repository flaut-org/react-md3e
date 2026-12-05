import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ExtendedFab, extendedFabClasses, extendedFabTokens } from '@flaut-travel/react-md3e/extended-fab';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(ExtendedFab, { children: 'Compose', ...props }));

test('EF-S01/02/03 default ExtendedFab retains one control and its existing label transition target', () => {
  const html = render({ startIcon: '+' });

  assert.match(html, /^<button\b/);
  assert.match(html, /type="button"/);
  assert.match(html, /aria-label="Compose"/);
  assert.match(html, /data-md3-extended-fab=""/);
  assert.match(html, /data-fab-size="regular"/);
  assert.match(html, /data-extended="true"/);
  assert.match(html, /data-md3-icon="start" aria-hidden="true">\+<\/span>/);
  assert.match(html, /<span class="md3e-ExtendedFab-label" data-md3-extended-fab-label="">Compose<\/span>/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.equal((html.match(/data-md3-extended-fab-label=""/g) ?? []).length, 1);
  assert.doesNotMatch(html, /aria-pressed=|ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('EF-S03/04/06 collapsed labels retain root naming while hidden parts cannot become separate tab stops', () => {
  const html = render({
    extended: false,
    startIcon: '+',
    slots: { icon: 'span', label: 'span' },
    slotProps: { icon: { 'aria-hidden': false, 'tabIndex': 0 }, label: { 'aria-hidden': false, 'tabIndex': 0 } },
  });

  assert.match(html, /aria-label="Compose"/);
  assert.match(html, /data-extended="false"/);
  assert.match(html.match(/<span[^>]*data-md3-icon="start"[^>]*>/)?.[0] ?? '', /aria-hidden="true"/);
  assert.match(html, /data-md3-extended-fab-label=""/);
  assert.equal((html.match(/tabindex="-1"/g) ?? []).length, 2);
  assert.equal((html.match(/aria-hidden="true"/g) ?? []).length, 3);

  for (const hiddenPart of html.match(/<span[^>]*aria-hidden="true"[^>]*>/g) ?? []) {
    assert.doesNotMatch(hiddenPart, /tabindex="0"/);
  }

  assert.doesNotMatch(html, /aria-hidden="false"/);
  assert.throws(() => render({ extended: false, startIcon: undefined }), /needs an icon and an accessible name/);
  assert.throws(
    () => render({ extended: false, startIcon: '+', children: createElement('strong', null, 'Compose') }),
    /needs an icon and an accessible name/,
  );

  const complex = render({
    extended: false,
    startIcon: '+',
    children: createElement('strong', null, 'Compose'),
    slotProps: { root: { 'aria-labelledby': 'compose-label' } },
  });

  assert.match(complex, /aria-labelledby="compose-label"/);
  assert.doesNotMatch(complex, /aria-label=/);
});

test('EF-S04/05/07 slot callbacks share normalized configuration once and preserve owned family state', () => {
  const seen = [];
  const html = render({
    startIcon: '+',
    size: 'large',
    color: 'tertiary',
    lowered: true,
    disabled: true,
    disableRipple: true,
    slotProps: {
      root: (state) => {
        seen.push(['root', state]);

        return {
          'id': 'compose-action',
          'className': 'consumer-root',
          'style': { marginInlineEnd: 16 },
          'type': 'submit',
          'name': 'intent',
          'value': 'compose',
          'form': 'editor',
          'data-md3-extended-fab': 'incorrect',
          'data-fab-size': 'incorrect',
          'data-extended': 'incorrect',
          'aria-pressed': true,
          'disabled': false,
        };
      },
      icon: (state) => {
        seen.push(['icon', state]);

        return { className: 'consumer-icon' };
      },
      label: (state) => {
        seen.push(['label', state]);

        return { 'className': 'consumer-label', 'data-md3-extended-fab-label': 'incorrect' };
      },
    },
  });

  assert.deepEqual(
    seen.map(([part]) => part),
    ['root', 'icon', 'label'],
  );
  assert.equal(seen[0][1], seen[1][1]);
  assert.equal(seen[1][1], seen[2][1]);
  assert.deepEqual(seen[0][1], {
    children: 'Compose',
    startIcon: '+',
    size: 'large',
    color: 'tertiary',
    lowered: true,
    disabled: true,
    disableRipple: true,
    extended: true,
    href: undefined,
  });
  assert.match(html, /id="compose-action"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.match(html, /class="[^"]*consumer-icon[^"]*"/);
  assert.match(html, /class="md3e-ExtendedFab-label consumer-label"/);
  assert.match(html, /style="margin-inline-end:16px"/);
  assert.match(html, /type="submit"/);
  assert.match(html, /name="intent"/);
  assert.match(html, /form="editor"/);
  assert.match(html, /disabled=""/);
  assert.match(html, /data-fab-size="large"/);
  assert.match(html, /data-fab-color="tertiary"/);
  assert.match(html, /data-lowered="true"/);
  assert.match(html, /data-extended="true"/);
  assert.match(html, /data-ripple="disabled"/);
  assert.doesNotMatch(html, /incorrect|aria-pressed=|ownerState=|slotProps=|slots=/);
});

test('EF-S02/07 registered root icon and label replacements retain native decorations and owned content', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('button', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  function OwnPart({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-part': '' }, children);
  }

  registerSlotComponent(OwnRoot);
  registerSlotComponent(OwnPart);

  const html = render({
    startIcon: '+',
    slots: { root: OwnRoot, icon: OwnPart, label: OwnPart },
    slotProps: { root: { id: 'registered-fab' }, icon: { title: 'Decorative icon' }, label: { title: 'Label' } },
  });

  assert.match(html, /id="registered-fab"/);
  assert.match(html, /data-own-root=""/);
  assert.equal((html.match(/data-own-part=""/g) ?? []).length, 2);
  assert.match(html, /title="Decorative icon"/);
  assert.match(html, /title="Label"/);
  assert.match(html, /data-md3-icon="start"/);
  assert.match(html, /data-md3-extended-fab-label=""/);
  assert.match(html, /Compose/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('EF-S05/06 link navigation and disabled primary auxiliary veto remain native root behavior', () => {
  let root;
  const calls = [];
  const props = {
    href: '/compose',
    slots: {
      root: (native) => {
        root = native;

        return createElement('a', native);
      },
    },
    slotProps: {
      root: {
        href: '/incorrect',
        target: '_blank',
        rel: 'noopener',
        onClick: () => calls.push('click'),
        onAuxClick: () => calls.push('aux'),
      },
    },
  };
  const enabled = render(props);

  root.onClick(new Event('click'));
  root.onAuxClick(new Event('auxclick'));
  assert.deepEqual(calls, ['click', 'aux']);
  assert.match(enabled, /^<a\b/);
  assert.match(enabled, /href="\/compose"/);
  assert.match(enabled, /target="_blank"/);
  assert.match(enabled, /rel="noopener"/);
  assert.doesNotMatch(enabled, /incorrect/);
  calls.length = 0;

  const disabled = render({ ...props, disabled: true });
  const click = new Event('click', { cancelable: true });
  const auxiliary = new Event('auxclick', { cancelable: true });

  root.onClick(click);
  root.onAuxClick(auxiliary);
  assert.equal(click.defaultPrevented, true);
  assert.equal(auxiliary.defaultPrevented, true);
  assert.deepEqual(calls, []);
  assert.match(disabled, /aria-disabled="true"/);
  assert.match(disabled, /tabindex="-1"/);
  assert.doesNotMatch(disabled, /href=/);
});

test('EF-S06 registered root composition retains consumer-first handlers and both React19 ref cleanups', () => {
  let root;
  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(ExtendedFab, {
      href: '/compose',
      children: 'Compose',
      slots: {
        root: (props) => {
          root = props;

          return createElement('a', props);
        },
      },
      slotProps: {
        root: (state) => ({
          'aria-label': `Compose ${state.size}`,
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
  const html = renderToStaticMarkup(composed);
  const cleanup = root.ref({ nodeType: 1 });

  root.onClick(new Event('click'));
  cleanup();
  assert.match(html, /id="composed-fab"/);
  assert.match(html, /aria-label="Compose small"/);
  assert.match(html, /class="[^"]*primitive-root[^"]*"/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});

test('EF-CSS-05/07 native and replacement slots retain semantic state classes and root/label token input', () => {
  const sizes = {
    small: extendedFabClasses.sizeSmall,
    medium: extendedFabClasses.sizeMedium,
    large: extendedFabClasses.sizeLarge,
  };
  const colors = {
    primaryContainer: extendedFabClasses.colorPrimaryContainer,
    secondaryContainer: extendedFabClasses.colorSecondaryContainer,
    tertiaryContainer: extendedFabClasses.colorTertiaryContainer,
    primary: extendedFabClasses.colorPrimary,
    secondary: extendedFabClasses.colorSecondary,
    tertiary: extendedFabClasses.colorTertiary,
    surface: extendedFabClasses.colorSurface,
  };

  function OwnRoot({ children, slotProps }) {
    return createElement('button', slotProps.root, children);
  }

  function OwnPart({ children, slotProps }) {
    return createElement('span', slotProps.root, children);
  }

  function ForwardingRoot(props) {
    return createElement('button', props);
  }

  function ForwardingLink(props) {
    return createElement('a', props);
  }

  registerSlotComponent(OwnRoot);
  registerSlotComponent(OwnPart);

  for (const [size, sizeClass] of Object.entries(sizes)) {
    for (const [color, colorClass] of Object.entries(colors)) {
      for (const extended of [true, false]) {
        for (const configuration of [
          {},
          { slots: { root: ForwardingRoot, icon: 'i', label: 'em' } },
          { slots: { root: OwnRoot, icon: OwnPart, label: OwnPart } },
          { href: '/compose' },
          { href: '/compose', slots: { root: ForwardingLink, icon: 'i', label: 'em' } },
        ]) {
          const lowered = size === 'medium';
          const disabled = color === 'secondary';
          const html = render({
            ...configuration,
            size,
            color,
            extended,
            lowered,
            disabled,
            startIcon: '+',
            slotProps: {
              root: {
                className: 'consumer-root',
                style: { [extendedFabTokens.paddingInline]: '22px', [extendedFabTokens.contentGap]: '7px' },
              },
              icon: { className: 'consumer-icon' },
              label: { className: 'consumer-label', style: { [extendedFabTokens.labelFontSize]: '19px' } },
            },
          });
          const root = html.match(/^<(button|a)\b[^>]*>/)?.[0];
          const classes = root?.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];
          const icon = html.match(/<(span|i)\b[^>]*data-md3-icon="start"[^>]*>/)?.[0];
          const label = html.match(/<(span|em)\b[^>]*data-md3-extended-fab-label=""[^>]*>/)?.[0];

          assert.ok(root, 'The native control is the root, without a styling wrapper.');

          for (const expected of [extendedFabClasses.root, sizeClass, colorClass, 'consumer-root']) {
            assert.ok(classes.includes(expected), `Missing native root class ${expected}.`);
          }

          assert.equal(Object.values(sizes).filter((className) => classes.includes(className)).length, 1);
          assert.equal(Object.values(colors).filter((className) => classes.includes(className)).length, 1);
          assert.equal(classes.includes(extendedFabClasses.expanded), extended);
          assert.equal(classes.includes(extendedFabClasses.collapsed), !extended);
          assert.equal(classes.includes(extendedFabClasses.lowered), lowered);
          assert.equal(classes.includes(extendedFabClasses.disabled), disabled);
          assert.match(
            root,
            /style="--md-comp-extended-fab-padding-inline:22px;--md-comp-extended-fab-content-gap:7px"/,
          );
          assert.match(icon ?? '', /class="[^"]*md3e-ExtendedFab-icon[^"]*consumer-icon[^"]*"/);
          assert.match(icon ?? '', /aria-hidden="true"/);
          assert.match(label ?? '', /class="md3e-ExtendedFab-label consumer-label"/);
          assert.match(label ?? '', /style="--md-comp-extended-fab-label-font-size:19px"/);
          assert.equal(/aria-hidden="true"/.test(label ?? ''), !extended);
          assert.equal((html.match(/<(button|a)\b/g) ?? []).length, 1);
          assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|--_md3e-context-/);
        }
      }
    }
  }

  let iconCalls = 0;
  const textOnly = render({
    slotProps: {
      icon: () => {
        iconCalls += 1;

        return { className: 'absent-icon' };
      },
    },
  });

  assert.equal(iconCalls, 0);
  assert.doesNotMatch(textOnly, /md3e-ExtendedFab-icon|absent-icon|data-md3-icon=/);
  assert.doesNotMatch(textOnly, /style=/, 'No public or contextual defaults are written inline.');
});
