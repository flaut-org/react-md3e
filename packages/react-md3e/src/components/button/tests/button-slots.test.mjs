import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from '@flaut-travel/react-md3e/button';

const render = (props = {}) => renderToStaticMarkup(createElement(Button, props, 'Continue'));

test('Button text variant omits aria-pressed and rejects both toggle states', () => {
  assert.doesNotMatch(render({ variant: 'text' }), /aria-pressed=/);

  for (const selected of [true, false]) {
    assert.throws(() => render({ variant: 'text', selected }), {
      name: 'TypeError',
      message: /text buttons do not support toggle selection/,
    });
  }
});

test('Button native root and interior slot props preserve default classes and protected semantics', () => {
  const html = render({
    variant: 'tonal',
    selected: true,
    startIcon: '+',
    endIcon: '→',
    slotProps: {
      root: {
        'className': 'root-slot',
        'style': { color: 'blue', padding: 10 },
        'data-root-precedence': 'slot',
        'data-variant': 'incorrect',
        'aria-pressed': false,
      },
      startIcon: { 'className': 'start-slot', 'data-testid': 'start-slot', 'aria-hidden': false },
      endIcon: { className: 'end-slot', title: 'End icon' },
      label: { 'className': 'label-slot', 'data-testid': 'label-slot' },
    },
  });

  assert.match(html, /class="root-slot [^"]+"/);
  assert.match(html, /style="color:blue;padding:10px"/);
  assert.match(html, /data-root-precedence="slot"/);
  assert.match(html, /data-variant="tonal"/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /class="[^"]*start-slot[^" ]* [^"]+"[^>]*aria-hidden="true"/);
  assert.match(html, /data-testid="start-slot"/);
  assert.match(html, /title="End icon"/);
  assert.match(html, /data-testid="label-slot"[^>]*>Continue<\/span>/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('Button slot callbacks receive resolved state and native/custom roots preserve loading/link behavior', () => {
  const states = [];
  const html = render({
    loading: true,
    slots: { root: (props) => createElement('button', { ...props, 'data-custom-root': '' }) },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'data-owner-state': `${state.variant}:${state.size}:${state.shape}:${state.loading}` };
      },
      loadingIndicator: { 'className': 'loading-slot', 'data-testid': 'loading-slot', 'aria-hidden': false },
    },
  });

  assert.equal(states.length, 1);
  assert.equal(states[0].disabled, false);
  assert.match(html, /data-owner-state="filled:small:round:true"/);
  assert.match(html, /data-custom-root=""/);
  assert.match(html, /disabled=""/);
  assert.match(html, /aria-busy="true"/);
  assert.match(html, /data-testid="loading-slot"[^>]*aria-hidden="true"/);
  assert.match(html, /data-md3-button-loading=""/);

  const link = render({
    href: '/flights',
    disabled: true,
    slots: { root: 'a' },
    slotProps: { root: { title: 'Flights' } },
  });

  assert.match(link, /^<a /);
  assert.match(link, /title="Flights"/);
  assert.match(link, /aria-disabled="true"/);
  assert.match(link, /tabindex="-1"/);
  assert.doesNotMatch(link, /href=/);
});
