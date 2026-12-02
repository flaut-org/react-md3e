import assert from 'node:assert/strict';
import { test } from 'node:test';

const { mergeSlotProps } = await import(
  new URL('../../../../dist/node/internal/slots/merge-slot-props.js', import.meta.url)
);

test('slot props preserve default styles/classes and accept native overrides without mutating inputs', () => {
  const defaults = Object.freeze({
    className: 'scope',
    style: Object.freeze({ 'color': 'red', '--theme-token': 'default' }),
    title: 'Default title',
  });
  const overrides = Object.freeze({
    'className': 'consumer',
    'style': Object.freeze({ color: 'blue', padding: 12 }),
    'title': 'Consumer title',
    'data-testid': 'scope',
  });
  const props = mergeSlotProps(defaults, overrides);

  assert.deepEqual(new Set(props.className.split(' ')), new Set(['scope', 'consumer']));
  assert.deepEqual(props.style, { 'color': 'blue', '--theme-token': 'default', 'padding': 12 });
  assert.equal(props.title, 'Consumer title');
  assert.equal(props['data-testid'], 'scope');
  assert.equal(defaults.style.color, 'red');
  assert.equal(overrides.style.padding, 12);
  assert.deepEqual(mergeSlotProps(defaults), defaults);
});

test('handlers compose consumer-first and a slot ref replaces the default ref without being invoked', () => {
  const calls = [];
  const firstRef = { current: null };
  const slotRef = { current: null };
  const props = mergeSlotProps(
    { onClick: () => calls.push('internal'), ref: firstRef },
    { onClick: () => calls.push('consumer'), ref: slotRef },
  );

  props.onClick({});
  assert.deepEqual(calls, ['consumer', 'internal']);
  assert.equal(props.ref, slotRef);
  assert.equal(firstRef.current, null);
  assert.equal(slotRef.current, null);
});
