import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BottomSheet, Button, IconButton } from '@flaut-travel/react-md3e';
import { bottomSheetClasses, bottomSheetTokens } from '@flaut-travel/react-md3e/bottom-sheet';

const { mergeSheetRootProps, resolveSheetSlotProps, sheetRootSlot } = await import(
  new URL('../../../../dist/node/components/sheet/sheet.helpers.js', import.meta.url)
);
const { SheetPanel } = await import(
  new URL('../../../../dist/node/components/sheet/sheet-panel/sheet-panel.component.js', import.meta.url)
);
const { renderSheetCloseButton } = await import(
  new URL('../../../../dist/node/components/sheet/sheet-panel/sheet-panel.helpers.js', import.meta.url)
);
const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const state = {
  open: false,
  variant: 'modal',
  edge: 'bottom',
  keepMounted: false,
  disableEscapeKeyDown: false,
  disableSwipe: false,
  showCloseButton: true,
  showDragHandle: true,
  closeText: 'Close sheet',
  header: 'Passengers',
  actions: 'Done passengers',
  children: 'Passenger controls',
};
const named = { paper: { 'aria-label': 'Passengers' } };
const { classNames } = BottomSheet({ slotProps: named }).props;
const render = (props = {}) => renderToStaticMarkup(createElement(BottomSheet, { slotProps: named, ...props }));

test('BS-S01/A01 real Drawer triggers receive nested native props through an own-only Button', () => {
  const html = render({
    defaultOpen: true,
    trigger: createElement(Button, { slotProps: { root: { className: 'consumer-trigger' } } }, 'Open passengers'),
    slotProps: { ...named, trigger: { 'id': 'passenger-toggle', 'data-trigger': 'native' } },
    header: 'Header only after hydration',
  });

  assert.match(html, /<button\b[^>]*id="passenger-toggle"/);
  assert.match(html, /data-trigger="native"/);
  assert.match(html, /class="[^"]*consumer-trigger[^"]*"/);
  assert.match(html, new RegExp(`class="[^"]*${bottomSheetClasses.trigger}[^"]*"`));
  assert.match(html, /aria-haspopup="dialog"/);
  assert.match(html, /Open passengers/);
  assert.doesNotMatch(html, /role="dialog"|Header only after hydration|ownerState=|slotProps=|slots=/);
});

test('BS-I01/I02 standard root and docked alias preserve native payload without exposing top-level DOM props', () => {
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
      root: { 'id': 'root-id', 'className': 'root-class', 'data-root': 'retained' },
      docked: { id: 'docked-id', className: 'docked-class', dir: 'rtl' },
    },
  });

  assert.match(html, /<section\b[^>]*id="docked-id"/);
  assert.match(html, /data-scope=""/);
  assert.match(html, /data-root="retained"/);

  const classes = html.match(/class="([^"]*)"/)[1].split(/\s+/);

  assert.equal(classes.filter((name) => name === 'root-class').length, 1);
  assert.equal(classes.filter((name) => name === 'docked-class').length, 1);
  assert.ok(classes.includes(bottomSheetClasses.root));
  assert.ok(classes.includes(bottomSheetClasses.docked));
  assert.ok(classes.includes(bottomSheetClasses.standard));
  assert.ok(!classes.includes(bottomSheetClasses.portal));
  assert.ok(!classes.includes(bottomSheetClasses.modal));
  assert.match(html, /dir="rtl"/);
  assert.doesNotMatch(html, /legacy-id|legacy-class|role="dialog"|ownerState=|slotProps=|slots=/);
  assert.throws(() => sheetRootSlot({ root: 'div', docked: 'section' }, false), /same component/);
  assert.throws(() => sheetRootSlot({ root: 'div', portal: 'section' }, true), /same component/);
  assert.equal(sheetRootSlot({ root: 'section', docked: 'section' }, false), 'section');
  assert.equal(sheetRootSlot({ root: 'section', portal: 'section' }, true), 'section');
});

test('BS-I02 slot callbacks resolve once per key with one exact owner state and named paper validation', () => {
  const seen = [];
  const keys = [
    'root',
    'docked',
    'portal',
    'backdrop',
    'viewport',
    'dragHandle',
    'dragHandleIndicator',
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

    return { 'aria-label': 'Passengers' };
  };

  const resolved = resolveSheetSlotProps(props, state);

  assert.equal(seen.length, keys.length + 1);
  assert.equal(new Set(seen.map(([key]) => key)).size, keys.length + 1);
  assert.ok(seen.every(([, ownerState]) => ownerState === state));
  assert.equal(resolved.content['data-part'], 'content');
  assert.equal(resolved.paper['aria-label'], 'Passengers');
  assert.throws(() => resolveSheetSlotProps({ paper: { 'aria-label': ' ' } }, state), /non-empty/);
  assert.throws(() => resolveSheetSlotProps({}, state), /slotProps.paper/);
});

test('BS-I02 native alias composition preserves classes, style precedence, both handlers and React19 cleanup', () => {
  const calls = [];
  const cleanups = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => cleanups.push(name);
  };
  const first = {
    className: 'root',
    style: { color: 'red', padding: 12 },
    onClick: () => calls.push('root'),
    ref: ref('root'),
  };
  const second = {
    className: 'portal',
    style: { color: 'blue' },
    onClick: () => calls.push('portal'),
    ref: ref('portal'),
  };
  const merged = mergeSheetRootProps(first, second);
  const node = { id: 'native-root' };
  const cleanup = merged.ref(node);

  merged.onClick(new Event('click'));
  cleanup();
  assert.ok(merged.className.includes('root'));
  assert.ok(merged.className.includes('portal'));
  assert.deepEqual(merged.style, { color: 'blue', padding: 12 });
  assert.deepEqual(calls, [['root', node], ['portal', node], 'portal', 'root']);
  assert.deepEqual(cleanups, ['root', 'portal']);
});

test('BS-A01/I03 paper adapter retains real primitive semantics, user naming and measured native render props', () => {
  function Paper({ children, slotProps }) {
    return createElement('div', { ...slotProps.root, 'data-paper': '' }, children);
  }

  registerSlotComponent(Paper);

  const resolved = resolveSheetSlotProps(
    {
      paper: {
        'aria-label': 'Passengers',
        'id': 'paper-id',
        'role': 'alertdialog',
        'aria-modal': false,
        'data-edge': 'left',
      },
      content: { 'data-content': 'native' },
    },
    state,
  );
  const panel = SheetPanel({
    ownerState: state,
    slots: { paper: Paper },
    slotProps: resolved,
    direction: 'rtl',
    classNames,
  });
  const native = panel.props.render({
    children: 'Native panel children',
    className: `${panel.props.className} primitive-popup`,
    style: { 'animationName': 'none', '--drawer-swipe-movement-y': '12px' },
    id: 'paper-id',
  });

  assert.equal(panel.props.role, 'dialog');
  assert.equal(panel.props['aria-modal'], true);
  assert.equal(panel.props.id, 'paper-id');
  assert.equal(panel.props['data-edge'], 'bottom');
  assert.equal(panel.props.dir, 'rtl');
  assert.equal(native.props.slotProps.root.id, 'paper-id');
  assert.equal(native.props.slotProps.root.style.animationName, 'none');
  assert.equal(native.props.slotProps.root.style['--drawer-swipe-movement-y'], '12px');
  assert.ok(native.props.slotProps.root.className.includes(bottomSheetClasses.paper));
  assert.ok(native.props.slotProps.root.className.includes(bottomSheetClasses.modal));
  assert.equal(native.props.children, 'Native panel children');

  const standard = SheetPanel({ ownerState: { ...state, variant: 'standard' }, slotProps: resolved, classNames });

  assert.equal(standard.props.role, 'complementary');
  assert.equal(standard.props['aria-modal'], undefined);
  assert.equal(standard.props.initialFocus, false);
  assert.equal(standard.props.finalFocus, false);
  assert.equal(standard.props['data-base-ui-swipe-ignore'], '');
  assert.ok(standard.props.className.includes(bottomSheetClasses.standard));
});

test('BS-A02/I02 native close events and both refs reach IconButton; standard preventDefault vetoes the primitive', () => {
  const calls = [];
  const cleanups = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => cleanups.push(name);
  };
  const slotProps = resolveSheetSlotProps(
    {
      ...named,
      closeButton: {
        ref: ref('consumer'),
        onClick: (event) => {
          calls.push('consumer');
          event.preventDefault();
        },
      },
      closeIcon: { 'className': 'custom-icon', 'aria-hidden': false, 'focusable': true, 'tabIndex': 0 },
    },
    state,
  );
  const element = renderSheetCloseButton(undefined, slotProps, 'Dismiss passengers', classNames);
  const adapted = element.props.render({
    ref: ref('primitive'),
    onClick: () => calls.push('primitive'),
    type: 'button',
  });
  const nativeProps = adapted.props.slotProps.root;
  const node = { id: 'native-close' };
  const cleanup = nativeProps.ref(node);

  nativeProps.onClick(new Event('click', { cancelable: true }));
  cleanup();
  assert.equal(adapted.type, IconButton);
  assert.equal(nativeProps['aria-label'], 'Dismiss passengers');
  assert.equal(nativeProps.type, 'button');
  assert.ok(nativeProps.className.includes(bottomSheetClasses.closeButton));
  assert.ok(adapted.props.children.props.className.includes(bottomSheetClasses.closeIcon));
  assert.deepEqual(calls, [['consumer', node], ['primitive', node], 'consumer']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
  assert.equal(adapted.props.children.props['aria-hidden'], true);
  assert.equal(adapted.props.children.props.focusable, false);
  assert.equal(adapted.props.children.props.tabIndex, -1);

  const normal = renderSheetCloseButton({ closeButton: 'button' }, resolveSheetSlotProps(named, state), 'Close');
  const normalButton = normal.props.render({ onClick: () => calls.push('closed') });

  assert.equal(normalButton.type, IconButton);
  assert.equal(normalButton.props.slots.root, 'button');
  normalButton.props.slotProps.root.onClick(new Event('click', { cancelable: true }));
  assert.equal(calls.at(-1), 'closed');
});

test('SHS-002 close root replacements retain actual IconButton anatomy and a non-submitting native type', () => {
  const CloseRoot = (props) => createElement('button', { ...props, 'data-forwarded-close': '' });

  for (const root of [undefined, 'button', CloseRoot]) {
    const slots = root ? { closeButton: root, closeIcon: 'svg' } : undefined;
    const resolved = resolveSheetSlotProps({ ...named, closeButton: { type: 'submit' } }, state);
    const close = renderSheetCloseButton(slots, resolved, 'Close', classNames);
    const button = close.props.render({});
    const html = renderToStaticMarkup(button);

    assert.equal(button.type, IconButton);
    assert.equal(button.props.slots.root, root);
    assert.equal(button.props.slotProps.root.type, 'button');
    assert.match(html, /<button\b[^>]*type="button"/);
    assert.match(html, /data-md3-icon-button=""/);
    assert.match(html, /data-md3-icon-button-container=""/);
    assert.match(html, /<svg\b[^>]*viewBox="0 0 24 24"/);
    assert.match(html, new RegExp(`<button\\b[^>]*class="[^"]*${bottomSheetClasses.closeButton}[^"]*"`));
    assert.match(html, new RegExp(`<svg\\b[^>]*class="[^"]*${bottomSheetClasses.closeIcon}[^"]*"`));
    assert.match(html, /m6 6 12 12M6 18 18 6/);
  }
});

test('BS-CSS-07 native replacement parts receive stable hooks without changing optional anatomy', () => {
  for (const variant of ['modal', 'standard']) {
    for (const decorated of [false, true]) {
      const ownerState = {
        ...state,
        variant,
        showDragHandle: decorated,
        showCloseButton: decorated,
        header: decorated ? 'Header' : null,
        actions: decorated ? 'Actions' : null,
      };
      const slots = decorated
        ? {
            dragHandle: 'section',
            dragHandleIndicator: 'i',
            header: 'header',
            headerContent: 'span',
            actions: 'footer',
            content: 'main',
          }
        : undefined;
      const resolved = resolveSheetSlotProps(
        { ...named, content: { className: 'consumer-body' }, dragHandleIndicator: { className: 'consumer-indicator' } },
        ownerState,
      );
      const panel = SheetPanel({ ownerState, slots, slotProps: resolved, classNames });
      const [handle, header, content, actions] = panel.props.children;

      assert.ok(panel.props.className.includes(bottomSheetClasses.paper));
      assert.ok(panel.props.className.includes(bottomSheetClasses[variant]));
      assert.ok(content.props.className.includes(bottomSheetClasses.content));
      assert.ok(content.props.className.includes('consumer-body'));
      assert.equal(Boolean(handle), decorated);
      assert.equal(Boolean(header), decorated);
      assert.equal(Boolean(actions), decorated);

      if (decorated) {
        assert.equal(handle.type, 'section');
        assert.equal(handle.props['aria-hidden'], true);
        assert.ok(handle.props.className.includes(bottomSheetClasses.dragHandle));
        assert.equal(handle.props.children.type, 'i');
        assert.ok(handle.props.children.props.className.includes(bottomSheetClasses.dragHandleIndicator));
        assert.ok(handle.props.children.props.className.includes('consumer-indicator'));
        assert.equal(header.type, 'header');
        assert.ok(header.props.className.includes(bottomSheetClasses.header));
        assert.equal(header.props.children[0].type, 'span');
        assert.ok(header.props.children[0].props.className.includes(bottomSheetClasses.headerContent));
        assert.equal(actions.type, 'footer');
        assert.ok(actions.props.className.includes(bottomSheetClasses.actions));

        const native = content.props.render({ className: content.props.className, children: 'Controls' });

        assert.equal(native.type, 'main');
        assert.ok(native.props.className.includes(bottomSheetClasses.content));
      }
    }
  }

  assert.equal(bottomSheetTokens.containerColor, '--md-comp-bottom-sheet-container-color');
  assert.equal(bottomSheetTokens.contentPadding, '--md-comp-bottom-sheet-content-padding');
});
