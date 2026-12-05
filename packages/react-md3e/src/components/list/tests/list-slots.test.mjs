import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const { List, listClasses, listTokens } = await import('@flaut-travel/react-md3e/list');
const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const row = createElement('li', undefined, 'Trip');
const render = (props = {}) => renderToStaticMarkup(createElement(List, props, row));
const rootClasses = (html) => html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('LS-SLOT-01/02/04 static roots preserve direct children, classes and protected selectors', () => {
  const html = render({
    variant: 'standard',
    disablePadding: true,
    slotProps: {
      root: {
        'id': 'travel-list',
        'dir': 'rtl',
        'aria-label': 'Trips',
        'className': 'consumer-list',
        'style': { maxWidth: 320 },
        'data-md3-list': 'wrong',
        'data-variant': 'wrong',
        'data-selection-mode': 'wrong',
        'data-disable-padding': false,
      },
    },
  });

  assert.match(html, /^<ul /);
  assert.match(html, /id="travel-list"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Trips"/);
  assert.match(html, /class="[^"]*consumer-list[^"]*"/);
  assert.ok(rootClasses(html).includes(listClasses.root));
  assert.ok(rootClasses(html).includes(listClasses.standard));
  assert.ok(rootClasses(html).includes(listClasses.disablePadding));
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-list');
  assert.match(html, /style="max-width:320px"/);
  assert.match(html, /data-md3-list=""/);
  assert.match(html, /data-variant="standard"/);
  assert.match(html, /data-selection-mode="none"/);
  assert.match(html, /data-disable-padding="true"/);
  assert.match(html, /><li>Trip<\/li><\/ul>$/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});

test('LS-SLOT-04/07 replacement callbacks receive resolved static config once and retain child order', () => {
  const states = [];
  const Root = (props) => createElement('ol', { ...props, 'data-custom-list': '' });
  const html = render({
    slots: { root: Root },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { title: 'Custom root' };
      },
    },
  });

  assert.deepEqual(states, [
    {
      variant: 'segmented',
      disablePadding: false,
      selectionMode: 'none',
      disabled: false,
      readOnly: false,
      controlPosition: 'end',
      selectionIndicator: undefined,
    },
  ]);
  assert.match(html, /^<ol /);
  assert.match(html, /title="Custom root"/);
  assert.match(html, /data-custom-list=""/);
  assert.match(html, /><li>Trip<\/li><\/ol>$/);
});

test('LS-SLOT-05/07 selectable SSR protects listbox semantics and resolves its root accessible name', () => {
  const states = [];
  const html = render({
    selectionMode: 'multiple',
    disabled: true,
    readOnly: true,
    controlPosition: 'start',
    slots: { root: 'ol' },
    slotProps: {
      root: (state) => {
        states.push(state);

        return {
          'aria-label': 'Trips',
          'role': 'menu',
          'aria-disabled': false,
          'aria-readonly': false,
          'aria-multiselectable': false,
          'aria-orientation': 'horizontal',
          'data-selection-mode': 'wrong',
        };
      },
    },
  });

  assert.deepEqual(states, [
    {
      variant: 'segmented',
      disablePadding: false,
      selectionMode: 'multiple',
      disabled: true,
      readOnly: true,
      controlPosition: 'start',
      selectionIndicator: 'checkbox',
    },
  ]);
  assert.match(html, /^<ol /);
  assert.match(html, /role="listbox"/);
  assert.match(html, /aria-label="Trips"/);
  assert.match(html, /aria-disabled="true"/);
  assert.match(html, /aria-readonly="true"/);
  assert.match(html, /aria-multiselectable="true"/);
  assert.match(html, /aria-orientation="vertical"/);
  assert.match(html, /data-selection-mode="multiple"/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});

test('LS-SLOT-07 selectable root names reject empty values after callback resolution', () => {
  for (const root of [{}, { 'aria-label': ' ' }, () => ({ 'aria-labelledby': '\t' })]) {
    assert.throws(
      () => render({ selectionMode: 'single', slotProps: { root } }),
      /requires a non-empty aria-label or aria-labelledby in slotProps.root/,
    );
  }
});

test('L-CSS-01/03 native and replacement roots expose only resolved finite configuration classes', () => {
  const ForwardingRoot = (props) => createElement('ol', { ...props, 'data-forwarding-list': '' });
  const RegisteredRoot = ({ children, slotProps }) => createElement('ol', slotProps.root, children);
  const selectionClasses = {
    none: listClasses.selectionNone,
    single: listClasses.selectionSingle,
    multiple: listClasses.selectionMultiple,
  };

  registerSlotComponent(RegisteredRoot, 'root');

  for (const root of ['ul', 'ol', ForwardingRoot, RegisteredRoot]) {
    for (const variant of ['standard', 'segmented']) {
      for (const disablePadding of [false, true]) {
        for (const selectionMode of ['none', 'single', 'multiple']) {
          const selectable = selectionMode !== 'none';
          const html = render({
            variant,
            disablePadding,
            selectionMode,
            ...(selectable ? { disabled: true, readOnly: true, controlPosition: 'start' } : {}),
            slots: { root },
            slotProps: { root: { 'aria-label': 'Contract list', 'className': 'consumer-contract-list' } },
          });
          const classes = rootClasses(html);
          const expected = [
            listClasses.root,
            listClasses[variant],
            selectionClasses[selectionMode],
            ...(disablePadding ? [listClasses.disablePadding] : []),
            ...(selectable
              ? [
                  listClasses.disabled,
                  listClasses.readOnly,
                  listClasses.controlStart,
                  selectionMode === 'single' ? listClasses.indicatorRadio : listClasses.indicatorCheckbox,
                ]
              : []),
          ];

          assert.deepEqual(classes.filter((value) => value.startsWith('md3e-List-')).sort(), expected.sort());
          assert.ok(classes.includes('consumer-contract-list'));
          assert.equal((html.match(/data-md3-list=""/g) ?? []).length, 1);
          assert.match(html, /><li>Trip<\/li><\/(?:ul|ol)>$/);
          assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|<input/);

          if (selectable) {
            assert.match(html, /role="listbox"/);
            assert.match(html, /aria-disabled="true"/);
            assert.match(html, /aria-readonly="true"/);
          }
        }
      }
    }
  }
});

test('L-CSS-03/04 default selectable classes and root custom properties preserve caller ownership', () => {
  const html = render({
    selectionMode: 'single',
    selectionIndicator: 'checkmark',
    slotProps: {
      root: {
        'aria-label': 'Custom list',
        'style': { [listTokens.gap]: '17px', [listTokens.paddingBlock]: '3px' },
      },
    },
  });
  const classes = rootClasses(html);

  assert.ok(classes.includes(listClasses.controlEnd));
  assert.ok(classes.includes(listClasses.indicatorCheckmark));
  assert.ok(!classes.includes(listClasses.disabled));
  assert.ok(!classes.includes(listClasses.readOnly));
  assert.match(html, /style="--md-comp-list-gap:17px;--md-comp-list-padding-block:3px"/);
  assert.doesNotMatch(render(), /style=/);
  assert.equal(new Set(Object.values(listTokens)).size, 6);
});
