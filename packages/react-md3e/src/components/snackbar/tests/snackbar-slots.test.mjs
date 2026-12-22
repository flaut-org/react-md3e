import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Snackbar, snackbarClasses } from '@flaut-travel/react-md3e/snackbar';

const { resolveSnackbarSlotProps, snackbarContentProps, snackbarActionElement } = await import(
  new URL('../../../../dist/node/components/snackbar/snackbar-slots.js', import.meta.url)
);
const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const state = {
  message: 'Preferences saved',
  action: null,
  open: true,
  autoHideDuration: 6000,
  disableWindowBlurListener: false,
  priority: 'polite',
  anchorOrigin: { vertical: 'bottom', horizontal: 'center' },
  showCloseButton: false,
  closeText: 'Close notification',
  notificationsLabel: 'Notifications',
};

test('SN-S1/S4/S8 SSR resolves native callbacks once with accepted visibility and leaks no slot metadata', () => {
  const seen = [];
  const html = renderToStaticMarkup(
    createElement(Snackbar, {
      message: 'Preferences saved',
      defaultOpen: true,
      open: false,
      id: 'unsupported-top-id',
      className: 'unsupported-top-class',
      slotProps: {
        content: (ownerState) => {
          seen.push(ownerState);

          return { 'id': 'native-content', 'data-open': ownerState.open };
        },
      },
    }),
  );

  assert.equal(seen.length, 1);
  assert.equal(seen[0].open, false);
  assert.equal(seen[0].priority, 'polite');
  assert.deepEqual(seen[0].anchorOrigin, { vertical: 'bottom', horizontal: 'center' });
  assert.equal('transitionStatus' in seen[0], false);
  assert.match(html, /<span hidden=""/);
  assert.doesNotMatch(html, /unsupported-top-id|unsupported-top-class|Preferences saved|slotProps=|ownerState=|slots=/);
});

test('Snackbar accepts zero and null but rejects negative or non-finite autoHideDuration values', () => {
  const render = (autoHideDuration) =>
    renderToStaticMarkup(createElement(Snackbar, { open: true, message: 'Saved', autoHideDuration }));

  assert.doesNotThrow(() => render(0));
  assert.doesNotThrow(() => render(null));

  for (const duration of [-1, NaN, Infinity, -Infinity]) {
    assert.throws(() => render(duration), { name: 'TypeError', message: /autoHideDuration/ }, String(duration));
  }
});

test('SN-S1/S4 each actual slot accepts native props or one current owner callback', () => {
  const seen = [];
  const keys = ['portal', 'root', 'content', 'message', 'action', 'closeButton', 'closeIcon'];
  const resolved = resolveSnackbarSlotProps(
    Object.fromEntries(
      keys.map((key) => [
        key,
        (ownerState) => {
          seen.push([key, ownerState]);

          return { 'data-part': key };
        },
      ]),
    ),
    state,
  );

  assert.equal(seen.length, keys.length);
  assert.ok(seen.every(([, ownerState]) => ownerState === state));
  assert.deepEqual(Object.keys(resolved), keys);

  for (const key of keys) {
    assert.equal(resolved[key]['data-part'], key);
  }

  assert.deepEqual(resolveSnackbarSlotProps(undefined, state), Object.fromEntries(keys.map((key) => [key, undefined])));
});

test('SN-S3/S5/S6 content preserves native decoration/ref and composes timer/focus/Escape handlers', () => {
  const calls = [];
  const nativeRef = { current: null };
  const timer = {
    pause: (reason) => calls.push(`pause:${reason}`),
    resume: (reason) => calls.push(`resume:${reason}`),
  };
  const nativeEvent = new Event('keydown');
  const close = (event, reason) => {
    assert.equal(event, nativeEvent);
    calls.push(`close:${reason}`);
  };
  const props = snackbarContentProps(
    {
      'ref': nativeRef,
      'id': 'notice',
      'className': 'consumer-content',
      'style': { maxWidth: 400 },
      'role': 'alertdialog',
      'aria-modal': true,
      'data-md3-snackbar': 'wrong',
      'onPointerEnter': () => calls.push('consumer:pointerEnter'),
      'onPointerLeave': () => calls.push('consumer:pointerLeave'),
      'onFocus': () => calls.push('consumer:focus'),
      'onBlur': () => calls.push('consumer:blur'),
      'onKeyDown': () => calls.push('consumer:keyDown'),
    },
    'rtl',
    timer,
    close,
  );

  assert.equal(props.ref, nativeRef);
  assert.equal(props.id, 'notice');
  assert.match(props.className, /consumer-content/);
  assert.ok(props.className.split(' ').includes(snackbarClasses.content));
  assert.deepEqual(props.style, { maxWidth: 400 });
  assert.equal(props.role, 'group');
  assert.equal(props['aria-modal'], undefined);
  assert.equal(props['data-md3-snackbar'], '');
  assert.equal(props.dir, 'rtl');
  props.onPointerEnter({});
  props.onPointerLeave({});
  props.onFocus({});
  props.onBlur({ currentTarget: { contains: () => true }, relatedTarget: {} });
  props.onBlur({ currentTarget: { contains: () => false }, relatedTarget: {} });
  props.onKeyDown({
    key: 'Escape',
    defaultPrevented: false,
    nativeEvent,
    stopPropagation: () => calls.push('stopPropagation'),
    preventBaseUIHandler: () => calls.push('preventBaseUI'),
  });

  assert.deepEqual(calls, [
    'consumer:pointerEnter',
    'pause:pointer',
    'consumer:pointerLeave',
    'resume:pointer',
    'consumer:focus',
    'pause:focus',
    'consumer:blur',
    'consumer:blur',
    'resume:focus',
    'consumer:keyDown',
    'stopPropagation',
    'preventBaseUI',
    'close:escapeKeyDown',
  ]);

  const prevented = snackbarContentProps({ onKeyDown: (event) => event.preventDefault() }, undefined, timer, () =>
    assert.fail('Consumer prevention must suppress the close request'),
  );

  prevented.onKeyDown({
    key: 'Escape',
    defaultPrevented: false,
    preventDefault() {
      this.defaultPrevented = true;
    },
  });
});

test('SN-S2/S3/S6/S8 actual action parts render once and default IconButton receives nested native props', () => {
  const resolved = resolveSnackbarSlotProps(
    {
      action: { className: 'consumer-actions' },
      closeButton: { 'id': 'dismiss-notice', 'className': 'consumer-close', 'aria-label': 'wrong', 'type': 'submit' },
      closeIcon: { 'id': 'dismiss-icon', 'className': 'consumer-icon', 'aria-hidden': false, 'tabIndex': 0 },
    },
    state,
  );
  const element = snackbarActionElement({ ...state, showCloseButton: true }, undefined, resolved, () => {});
  const html = renderToStaticMarkup(element);

  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.match(html, /class="[^"]*consumer-actions[^"]*"/);
  assert.match(html, new RegExp(`class="[^"]*${snackbarClasses.action}[^"]*"`));
  assert.match(html, /id="dismiss-notice"/);
  assert.match(html, /class="[^"]*consumer-close[^"]*"/);
  assert.match(html, new RegExp(`<button[^>]*class="[^"]*${snackbarClasses.closeButton}[^"]*"`));
  assert.match(html, new RegExp(`<svg[^>]*class="[^"]*${snackbarClasses.closeIcon}[^"]*"`));
  assert.match(html, /type="button"/);
  assert.match(html, /aria-label="Close notification"/);
  assert.match(html, /data-variant="standard"/);
  assert.match(html, /<svg[^>]*id="dismiss-icon"[^>]*aria-hidden="true"[^>]*tabindex="-1"/);
  assert.doesNotMatch(html, /type="submit"|aria-label="wrong"|slotProps=|ownerState=|slots=/);
  assert.equal(
    snackbarActionElement(state, undefined, resolved, () => {}),
    null,
  );
});

test('SN-S2/S5/S8 action/close replacements keep native refs, owned children and cancelable closure', () => {
  function NativeButton({ children, slotProps }) {
    return createElement('button', { ...slotProps.root, 'data-close-replacement': '' }, children);
  }

  registerSlotComponent(NativeButton);

  const events = [];
  const ref = { current: null };
  const currentState = { ...state, showCloseButton: true, action: createElement('a', { href: '/undo' }, 'Undo') };
  const resolved = resolveSnackbarSlotProps(
    {
      action: { 'data-actions': 'native' },
      closeButton: {
        ref,
        onClick(event) {
          events.push('consumer');
          event.preventDefault();
        },
      },
      closeIcon: { 'data-icon': 'native' },
    },
    currentState,
  );
  const element = snackbarActionElement(currentState, { action: 'section', closeButton: NativeButton }, resolved, () =>
    events.push('close'),
  );
  const closeButton = element.props.children[1];
  const rootProps = closeButton.props.slotProps.root;

  assert.equal(rootProps.ref, ref);
  assert.equal(rootProps['aria-label'], 'Close notification');
  assert.equal(rootProps.type, 'button');
  assert.ok(rootProps.className.split(' ').includes(snackbarClasses.closeButton));
  assert.equal(closeButton.props.children.type, 'svg');
  rootProps.onClick({
    defaultPrevented: false,
    preventDefault() {
      this.defaultPrevented = true;
    },
  });
  assert.deepEqual(events, ['consumer']);

  const html = renderToStaticMarkup(element);

  assert.match(html, /^<section /);
  assert.match(html, /<a href="\/undo">Undo<\/a>/);
  assert.match(html, /data-close-replacement=""/);
  assert.match(html, /data-actions="native"/);
  assert.match(html, /data-icon="native"/);
  assert.match(html, new RegExp(`<section[^>]*class="[^"]*${snackbarClasses.action}[^"]*"`));
  assert.match(html, new RegExp(`<button[^>]*class="[^"]*${snackbarClasses.closeButton}[^"]*"`));
  assert.match(html, new RegExp(`<svg[^>]*class="[^"]*${snackbarClasses.closeIcon}[^"]*"`));

  const nativeEvent = new Event('click');
  const activeElement = snackbarActionElement(
    currentState,
    { closeButton: 'button' },
    resolveSnackbarSlotProps({}, currentState),
    (event, reason) => events.push([event, reason]),
  );

  activeElement.props.children[1].props.slotProps.root.onClick({ nativeEvent, defaultPrevented: false });
  assert.deepEqual(events[1], [nativeEvent, 'closeButtonClick']);
});
