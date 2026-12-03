import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { IconButton } from '@flaut-travel/react-md3e/icon-button';

const { renderSlotElement, registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const render = (props = {}) =>
  renderToStaticMarkup(createElement(IconButton, { slotProps: { root: { 'aria-label': 'Save' } }, ...props }, '★'));

test('IB-SLOT-01/02/06 root props merge without replacing owned state or decorative anatomy', () => {
  const html = render({
    variant: 'tonal',
    size: 'medium',
    shape: 'square',
    width: 'wide',
    selected: true,
    disabled: true,
    slotProps: {
      root: {
        'aria-label': 'Save',
        'id': 'save-action',
        'dir': 'rtl',
        'className': 'custom-root',
        'style': { color: 'blue', marginInlineStart: 8 },
        'data-custom': 'root',
        'role': 'checkbox',
        'disabled': false,
        'aria-disabled': false,
        'aria-pressed': false,
        'data-md3-icon-button': 'wrong',
        'data-variant': 'wrong',
        'data-size': 'wrong',
        'data-shape': 'wrong',
        'data-width': 'wrong',
      },
    },
  });

  assert.match(html, /^<button /);
  assert.match(html, /id="save-action"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*custom-root [^"]+"/);
  assert.match(html, /style="color:blue;margin-inline-start:8px"/);
  assert.match(html, /data-custom="root"/);
  assert.match(html, /role="button"/);
  assert.match(html, /disabled=""/);
  assert.match(html, /aria-disabled="true"/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /data-md3-icon-button=""/);
  assert.match(html, /data-variant="tonal"/);
  assert.match(html, /data-size="medium"/);
  assert.match(html, /data-shape="square"/);
  assert.match(html, /data-width="wide"/);
  assert.match(html, /<span[^>]*data-md3-icon-button-container=""[^>]*aria-hidden="true"/);
  assert.equal((html.match(/<span\b/g) ?? []).length, 3);
  assert.match(html, />★<\/span><\/span><\/button>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|wrong/);
});

test('IB-SLOT-01/02/08 callback names and custom roots retain resolved defaults and native type', () => {
  const states = [];
  const html = render({
    slots: { root: (props) => createElement('button', { ...props, 'data-custom-root': '' }) },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'aria-labelledby': 'save-name', 'type': 'submit', 'data-state': `${state.variant}:${state.size}` };
      },
    },
  });

  assert.deepEqual(states, [
    {
      variant: 'filled',
      size: 'small',
      shape: 'round',
      width: 'default',
      selected: undefined,
      disabled: false,
      disableRipple: false,
    },
  ]);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /aria-labelledby="save-name"/);
  assert.match(html, /type="submit"/);
  assert.match(html, /data-state="filled:small"/);
  assert.doesNotMatch(html, /aria-pressed=|aria-disabled=/);
  assert.match(render(), /type="button"/);
});

test('IB-SLOT-08 missing or whitespace names are rejected in static and callback root props', () => {
  for (const root of [undefined, {}, { 'aria-label': '  ' }, { 'aria-labelledby': '\t' }, () => ({ title: 'Save' })]) {
    assert.throws(() => render({ slotProps: { root } }), /non-empty aria-label or aria-labelledby in slotProps.root/);
  }

  assert.throws(() => render({ slotProps: undefined }), /non-empty aria-label or aria-labelledby in slotProps.root/);
  assert.doesNotThrow(() => render({ slotProps: { root: { 'aria-label': ' ', 'aria-labelledby': 'save-name' } } }));
});

test('IB-SLOT-01 primitive decorations preserve IconButton own appearance, callbacks and toggle state', () => {
  const states = [];
  const element = renderSlotElement(
    createElement(
      IconButton,
      {
        size: 'extraSmall',
        variant: 'standard',
        slotProps: {
          root: (state) => {
            states.push(state);

            return { 'aria-label': 'Next month', 'className': 'own-root' };
          },
        },
      },
      '→',
    ),
    { 'id': 'calendar-next', 'aria-pressed': true, 'aria-controls': 'calendar-grid', 'className': 'primitive-root' },
  );
  const html = renderToStaticMarkup(element);

  assert.equal(states.length, 1);
  assert.equal(states[0].selected, true);
  assert.match(html, /aria-label="Next month"/);
  assert.match(html, /id="calendar-next"/);
  assert.match(html, /aria-controls="calendar-grid"/);
  assert.match(html, /data-size="extraSmall"/);
  assert.match(html, /data-variant="standard"/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /class="[^"]*own-root[^"]*primitive-root[^"]*"/);
  assert.match(html, />→<\/span>/);
});

test('IB-SLOT-01 own-only registered replacements receive native root decorations through slotRender', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('button', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({
    slots: { root: OwnRoot },
    slotProps: { root: { 'aria-label': 'Compose', 'id': 'composed-root', 'className': 'consumer-root' } },
  });

  assert.match(html, /^<button /);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /id="composed-root"/);
  assert.match(html, /aria-label="Compose"/);
  assert.match(html, /data-md3-icon-button=""/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.match(html, />★<\/span><\/span><\/button>$/);
});
