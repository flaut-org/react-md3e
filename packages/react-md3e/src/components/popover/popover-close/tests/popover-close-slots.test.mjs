import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { PopoverClose, popoverCloseClasses } from '@flaut-travel/react-md3e/popover';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) =>
  renderToStaticMarkup(createElement(BasePopover.Root, null, createElement(PopoverClose, props)));
const ownerState = {
  variant: 'filled',
  size: 'small',
  shape: 'round',
  disabled: false,
  loading: false,
  fullWidth: false,
  disableRipple: false,
  selected: undefined,
};

test('PC-S01/02/06 default close preserves a native button and owned Button content', () => {
  const html = render({ children: 'Done' });

  assert.match(html, /^<button\b/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.match(html, /type="button"/);
  assert.match(html, /data-md3-button=""/);
  assert.match(html, /data-variant="filled"/);
  assert.match(html, /<span[^>]*>Done<\/span>/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(
    render({ children: 'Done', id: 'legacy-id', className: 'legacy-class' }),
    /legacy-id|legacy-class/,
  );
});

test('PC-S02/05 all Button content slots retain callbacks, native decorations and owned contents', () => {
  const calls = [];
  const html = render({
    children: 'Done',
    startIcon: '+',
    endIcon: '→',
    slots: {
      root: (props) => createElement('button', { ...props, 'data-forwarding-close': '' }),
      startIcon: 'i',
      endIcon: 'i',
      label: 'strong',
    },
    slotProps: {
      root: (state) => {
        calls.push(['root', state]);

        return {
          'id': 'done-control',
          'className': 'consumer-close',
          'style': { marginInline: 8 },
          'aria-label': 'Done options',
        };
      },
      label: (state) => {
        calls.push(['label', state]);

        return { 'data-content-slot': '', 'title': 'Commit options' };
      },
      startIcon: (state) => {
        calls.push(['startIcon', state]);

        return { 'data-leading-slot': '', 'aria-hidden': false };
      },
      endIcon: { 'data-trailing-slot': '' },
    },
  });

  assert.equal(calls.length, 3);
  assert.deepEqual(calls.map(([part]) => part).sort(), ['label', 'root', 'startIcon']);
  assert.deepEqual(calls[0][1], ownerState);
  assert.match(html, /data-forwarding-close=""/);
  assert.match(html, /id="done-control"/);
  assert.match(html, /class="[^"]*consumer-close[^"]*"/);
  assert.match(html, /style="margin-inline:8px"/);
  assert.match(html, /aria-label="Done options"/);
  assert.match(html, /<strong[^>]*data-content-slot=""[^>]*>Done<\/strong>/);
  assert.match(html, /<i[^>]*data-leading-slot=""[^>]*aria-hidden="true"/);
  assert.match(html, /<i[^>]*data-trailing-slot=""/);
  assert.doesNotMatch(html, /aria-hidden="false"|ownerState=|slotProps=|slots=/);
});

test('PC-S03 loading, disabled and link roots retain unavailable and native form semantics', () => {
  const disabled = render({ children: 'Done', disabled: true, slotProps: { root: { disabled: false } } });
  const states = [];
  const loading = render({
    children: 'Done',
    loading: true,
    loadingIndicator: 'Working',
    slots: { loadingIndicator: 'i' },
    slotProps: {
      loadingIndicator: (state) => {
        states.push(state);

        return { 'data-loading-slot': '', 'aria-hidden': false };
      },
    },
  });
  const link = render({ children: 'Done link', href: '/done' });
  const disabledLink = render({ children: 'Disabled link', href: '/done', disabled: true });
  const form = render({
    children: 'Apply',
    slotProps: { root: { type: 'submit', name: 'intent', value: 'done', form: 'options' } },
  });

  assert.match(disabled, /<button[^>]*disabled=""/);
  assert.match(loading, /<button[^>]*disabled=""/);
  assert.match(loading, /aria-busy="true"/);
  assert.match(loading, /<i[^>]*data-loading-slot=""[^>]*aria-hidden="true"/);
  assert.match(loading, /Working/);
  assert.equal(states.length, 1);
  assert.equal(states[0].loading, true);
  assert.equal(states[0].disabled, true);
  assert.match(link, /^<a\b[^>]*href="\/done"/);
  assert.match(link, /role="link"/);
  assert.doesNotMatch(disabledLink, /href=/);
  assert.match(disabledLink, /aria-disabled="true"/);
  assert.match(disabledLink, /tabindex="-1"/);
  assert.match(form, /type="submit"/);
  assert.match(form, /name="intent"/);
  assert.match(form, /value="done"/);
  assert.match(form, /form="options"/);
});

test('PC-S04/05 close render adapter runs consumer handlers first and default prevention cancels native closing', () => {
  const calls = [];
  let veto = false;
  const primitive = PopoverClose({
    children: 'Done',
    slotProps: {
      root: () => ({
        onClick: (event) => {
          calls.push('consumer');

          if (veto) {
            event.preventDefault();
          }
        },
      }),
    },
  });
  const button = primitive.props.render({ onClick: () => calls.push('native-close') });
  const native = button.props.slotProps.root(ownerState);

  native.onClick(new Event('click', { cancelable: true }));
  assert.deepEqual(calls, ['consumer', 'native-close']);
  calls.length = 0;
  veto = true;
  native.onClick(new Event('click', { cancelable: true }));
  assert.deepEqual(calls, ['consumer']);
  assert.equal(button.props.children, 'Done');
});

test('PC-S05/08 registered close composition retains native payload and both React 19 ref cleanups', () => {
  const calls = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => calls.push(`${name}-cleanup`);
  };
  const consumerRef = ref('consumer');
  const primitiveRef = ref('primitive');
  const close = renderSlotElement(
    createElement(PopoverClose, {
      children: 'Done',
      slotProps: { root: { ref: consumerRef, onClick: () => calls.push('consumer-click') } },
    }),
    {
      'id': 'composed-close',
      'aria-describedby': 'done-description',
      'onClick': () => calls.push('outer-click'),
    },
  );
  const primitive = PopoverClose(close.props);
  const button = primitive.props.render({ ref: primitiveRef, onClick: () => calls.push('native-close') });
  const native = button.props.slotProps.root;
  const node = { id: 'native-close' };
  const cleanup = native.ref(node);

  native.onClick(new Event('click'));
  cleanup();
  assert.equal(native.id, 'composed-close');
  assert.equal(native['aria-describedby'], 'done-description');
  assert.deepEqual(calls, [
    ['consumer', node],
    ['primitive', node],
    'consumer-click',
    'outer-click',
    'native-close',
    'consumer-cleanup',
    'primitive-cleanup',
  ]);

  function OwnButton({ children, slotProps }) {
    return createElement('button', slotProps.root, children);
  }

  registerSlotComponent(OwnButton);

  const html = render({
    children: 'Native root',
    slots: { root: OwnButton },
    slotProps: { root: { 'data-own-root': '' } },
  });

  assert.match(html, /^<button\b/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /Native root/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('PCSS-01/02/04/05 stable classes reach every actual replacement slot with one callback resolution', () => {
  const calls = [];
  const slotProps = Object.fromEntries(
    Object.keys(popoverCloseClasses).map((part) => [
      part,
      (state) => {
        calls.push([part, state]);

        return { id: `close-${part}`, className: `consumer-${part}` };
      },
    ]),
  );
  const html = render({
    children: 'Finish',
    href: '/done',
    loading: true,
    startIcon: '+',
    endIcon: '→',
    loadingIndicator: 'Wait',
    slots: { root: 'a', startIcon: 'i', endIcon: 'i', label: 'strong', loadingIndicator: 'em' },
    slotProps,
  });

  assert.match(html, /^<a\b/);
  assert.equal((html.match(/<a\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /<button\b|href=/);

  for (const [part, className] of Object.entries(popoverCloseClasses)) {
    const tag = html.match(new RegExp(`<[^>]*id="close-${part}"[^>]*>`))?.[0];

    assert.ok(tag, `${part} must be an actual rendered native slot`);
    assert.match(tag, new RegExp(`class="[^"]*\\b${className}\\b`));
    assert.match(tag, new RegExp(`class="[^"]*\\bmd3e-Button-${part}\\b`));
    assert.match(tag, new RegExp(`class="[^"]*\\bconsumer-${part}\\b`));
    assert.equal(calls.filter(([name]) => name === part).length, 1);
  }

  assert.ok(calls.every(([, state]) => state.disabled && state.loading));
  assert.match(html, /aria-disabled="true"/);
  assert.match(html, /<strong[^>]*>Finish<\/strong>/);
  assert.match(html, /<em[^>]*aria-hidden="true"[^>]*>Wait<\/em>/);
});

test('PCSS-01/06/07 primitive and consumer classes survive the close-to-Button native bridge', () => {
  const primitive = PopoverClose({
    children: 'Done',
    slotProps: { root: { className: 'consumer-close' } },
  });
  const button = primitive.props.render({ className: 'primitive-close' });
  const native = button.props.slotProps.root;
  const classes = native.className.split(/\s+/);

  assert.ok(classes.includes(popoverCloseClasses.root));
  assert.ok(classes.includes('consumer-close'));
  assert.ok(classes.includes('primitive-close'));
  assert.equal(primitive.props.nativeButton, true);
  assert.equal(PopoverClose({ component: 'a', href: '/done' }).props.nativeButton, false);
  assert.equal(button.props.className, undefined);
  assert.equal(button.props.children, 'Done');
});
