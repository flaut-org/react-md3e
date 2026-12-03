import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CardActionArea } from '@flaut-travel/react-md3e/card';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(CardActionArea, props, 'Open trip'));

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
