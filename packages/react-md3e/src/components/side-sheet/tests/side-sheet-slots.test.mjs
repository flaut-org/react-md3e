import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SideSheet, Button } from '@flaut-travel/react-md3e';

const { sideSheetSlotProps } = await import(
  new URL('../../../../dist/node/components/side-sheet/side-sheet.helpers.js', import.meta.url)
);
const { resolveSheetLayout, resolveSheetSlotProps, sheetRootSlot } = await import(
  new URL('../../../../dist/node/components/sheet/sheet.helpers.js', import.meta.url)
);
const { SheetPanel } = await import(
  new URL('../../../../dist/node/components/sheet/sheet-panel/sheet-panel.component.js', import.meta.url)
);
const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const state = {
  open: true,
  variant: 'modal',
  edge: 'right',
  keepMounted: false,
  disableEscapeKeyDown: false,
  disableSwipe: false,
  showCloseButton: true,
  showDragHandle: false,
  closeText: 'Close sheet',
  header: 'Options',
  actions: 'Done options',
  children: 'Option controls',
};
const named = { paper: { 'aria-label': 'Options' } };
const render = (props = {}) => renderToStaticMarkup(createElement(SideSheet, { slotProps: named, ...props }));

test('SS-I1/X2 real Drawer trigger routes native props to an own-only Button without leaking slot metadata', () => {
  const seen = [];
  const html = render({
    defaultOpen: true,
    anchor: 'start',
    trigger: createElement(Button, { slotProps: { root: { className: 'consumer-trigger' } } }, 'Open options'),
    header: 'Mounted after hydration',
    slotProps: {
      paper: (ownerState) => {
        seen.push(ownerState);

        return { 'aria-label': 'Options', 'dir': 'rtl' };
      },
      trigger: { 'id': 'options-toggle', 'data-trigger': 'native' },
    },
  });

  assert.match(html, /<button\b[^>]*id="options-toggle"/);
  assert.match(html, /class="[^"]*consumer-trigger[^"]*"/);
  assert.match(html, /data-trigger="native"/);
  assert.match(html, /aria-haspopup="dialog"/);
  assert.match(html, /Open options/);
  assert.doesNotMatch(html, /Mounted after hydration|role="dialog"|ownerState=|slotProps=|slots=|anchor=/);
  assert.equal(seen.length, 1);
  assert.equal(seen[0].open, true);
  assert.equal(seen[0].anchor, 'start');
  assert.equal('edge' in seen[0], false);
});

test('SS-L1/X1 standard root and docked aliases retain one native host and reject conflicting replacements', () => {
  function Scope({ children, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-scope': '' }, children);
  }

  registerSlotComponent(Scope);

  const html = render({
    variant: 'standard',
    id: 'legacy-id',
    className: 'legacy-class',
    slots: { root: Scope, docked: Scope },
    slotProps: {
      ...named,
      root: { 'id': 'root-id', 'className': 'root-class', 'data-root': 'native' },
      docked: { id: 'docked-id', className: 'docked-class', dir: 'rtl' },
    },
  });

  assert.equal((html.match(/<section\b/g) ?? []).length, 1);
  assert.match(html, /<section\b[^>]*id="docked-id"/);
  assert.match(html, /data-scope=""/);
  assert.match(html, /data-root="native"/);

  const classes = html.match(/class="([^"]*)"/)[1].split(/\s+/);

  assert.equal(classes.filter((name) => name === 'root-class').length, 1);
  assert.equal(classes.filter((name) => name === 'docked-class').length, 1);
  assert.match(html, /dir="rtl"/);
  assert.doesNotMatch(html, /legacy-id|legacy-class|role="dialog"|ownerState=|slotProps=|slots=/);
  assert.throws(() => sheetRootSlot({ root: 'div', docked: 'section' }, false), /same component/);
  assert.throws(() => sheetRootSlot({ root: 'div', portal: 'section' }, true), /same component/);
});

test('SS-S1/X1 each native callback resolves once with live SideSheet state and a stable logical anchor', () => {
  const seen = [];
  const keys = [
    'root',
    'docked',
    'portal',
    'backdrop',
    'viewport',
    'header',
    'headerContent',
    'closeButton',
    'closeIcon',
    'content',
    'actions',
    'trigger',
  ];
  const props = Object.fromEntries(
    keys.map((key) => [
      key,
      (ownerState) => {
        seen.push([key, ownerState]);

        return { 'data-part': key };
      },
    ]),
  );

  props.paper = (ownerState) => {
    seen.push(['paper', ownerState]);

    return { 'aria-labelledby': 'options-title' };
  };

  const adapted = sideSheetSlotProps(props, 'end');
  const resolved = resolveSheetSlotProps(adapted, state);
  const staticProps = { paper: { 'aria-label': 'Static options' }, content: { id: 'static-content' } };
  const staticAdapted = sideSheetSlotProps(staticProps, 'start');

  assert.equal(seen.length, keys.length + 1);
  assert.equal(new Set(seen.map(([key]) => key)).size, keys.length + 1);
  assert.ok(seen.every(([, ownerState]) => ownerState.open === true && ownerState.anchor === 'end'));
  assert.ok(seen.every(([, ownerState]) => !('edge' in ownerState) && !('showDragHandle' in ownerState)));
  assert.equal(resolved.paper['aria-labelledby'], 'options-title');
  assert.equal(resolved.content['data-part'], 'content');
  assert.equal(staticAdapted.paper, staticProps.paper);
  assert.equal(staticAdapted.content, staticProps.content);
  assert.equal('dragHandle' in adapted, false);
});

test('SS-G1 nested paper direction resolves logical placement after callbacks in modal and standard variants', () => {
  const cases = [
    ['end', 'rtl', 'left'],
    ['end', 'ltr', 'right'],
    ['start', 'rtl', 'right'],
    ['start', 'ltr', 'left'],
  ];

  for (const variant of ['modal', 'standard']) {
    for (const [anchor, dir, edge] of cases) {
      let calls = 0;
      const original = { ...state, variant };
      const resolved = resolveSheetSlotProps(
        sideSheetSlotProps(
          {
            paper: (ownerState) => {
              calls += 1;
              assert.equal(ownerState.anchor, anchor);

              return { 'aria-label': 'Options', dir };
            },
          },
          anchor,
        ),
        original,
      );
      const layout = resolveSheetLayout(resolved, original, { logicalAnchor: anchor, inheritedDirection: 'ltr' });
      const panel = SheetPanel({ ownerState: layout.ownerState, slotProps: resolved, direction: layout.direction });

      assert.equal(calls, 1);
      assert.equal(layout.direction, dir);
      assert.equal(layout.ownerState.edge, edge);
      assert.equal(panel.props['data-edge'], edge);
      assert.equal(panel.props.dir, dir);
      assert.equal(panel.props.role, variant === 'modal' ? 'dialog' : 'complementary');
      assert.equal(panel.props['aria-modal'], variant === 'modal' ? true : undefined);
    }
  }
});

test('SS-G1 native direction priority includes viewport, effective root alias, trigger and inherited scope', () => {
  const cases = [
    [{ paper: { 'aria-label': 'Options', 'dir': 'rtl' }, viewport: { dir: 'ltr' } }, 'modal', 'rtl'],
    [{ ...named, viewport: { dir: 'rtl' }, root: { dir: 'ltr' } }, 'modal', 'rtl'],
    [{ ...named, portal: { dir: 'rtl' }, root: { dir: 'ltr' } }, 'modal', 'rtl'],
    [{ ...named, docked: { dir: 'rtl' }, root: { dir: 'ltr' } }, 'standard', 'rtl'],
    [{ ...named, portal: { dir: 'rtl' }, root: { dir: 'ltr' }, trigger: { dir: 'ltr' } }, 'standard', 'rtl'],
    [{ ...named, trigger: { dir: 'rtl' } }, 'modal', 'rtl'],
    [named, 'modal', 'rtl'],
  ];

  for (const [slotProps, variant, expectedDirection] of cases) {
    const original = { ...state, variant };
    const resolved = resolveSheetSlotProps(sideSheetSlotProps(slotProps, 'end'), original);
    const layout = resolveSheetLayout(resolved, original, {
      logicalAnchor: 'end',
      inheritedDirection: 'rtl',
    });

    assert.equal(layout.direction, expectedDirection);
    assert.equal(layout.ownerState.edge, 'left');
  }

  const bottom = { ...state, edge: 'bottom' };
  const resolved = resolveSheetSlotProps(named, bottom);
  const layout = resolveSheetLayout(resolved, bottom, { inheritedDirection: 'rtl' });

  assert.equal(layout.ownerState, bottom);
  assert.equal(layout.ownerState.edge, 'bottom');
});

test('SS-X1/X2 named paper protects primitive semantics and preserves measured custom render payloads', () => {
  function Paper({ children, slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-paper': '' }, children);
  }

  registerSlotComponent(Paper);

  const resolved = resolveSheetSlotProps(
    sideSheetSlotProps(
      {
        paper: {
          'aria-label': 'Options',
          'role': 'alertdialog',
          'aria-modal': false,
          'id': 'options-paper',
          'data-edge': 'bottom',
        },
      },
      'end',
    ),
    state,
  );
  const panel = SheetPanel({ ownerState: state, slots: { paper: Paper }, slotProps: resolved });
  const native = panel.props.render({
    children: 'Native panel children',
    style: { 'animationName': 'none', '--drawer-swipe-movement-x': '12px' },
    id: 'options-paper',
  });

  assert.equal(panel.props.role, 'dialog');
  assert.equal(panel.props['aria-modal'], true);
  assert.equal(panel.props['data-edge'], 'right');
  assert.equal(native.props.slotProps.root.id, 'options-paper');
  assert.equal(native.props.slotProps.root.style.animationName, 'none');
  assert.equal(native.props.slotProps.root.style['--drawer-swipe-movement-x'], '12px');
  assert.equal(native.props.children, 'Native panel children');
  assert.throws(() => render({ slotProps: {} }), /slotProps.paper/);
  assert.throws(() => render({ slotProps: { paper: { 'aria-label': ' ' } } }), /non-empty/);
  assert.throws(() => render({ slotProps: undefined }), /slotProps.paper/);
});
