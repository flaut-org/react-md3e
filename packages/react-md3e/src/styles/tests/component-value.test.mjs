import assert from 'node:assert/strict';
import { test } from 'node:test';

const { componentValue } = await import(new URL('../component-value.ts', import.meta.url));

test('all application tokens precede their contextual defaults in the same order', () => {
  const names = Object.freeze(['--md-comp-active', '--md-comp-base']);

  assert.equal(
    componentValue(names, 'inherit'),
    'var(--md-comp-active, var(--md-comp-base, var(--_md3e-context-active, var(--_md3e-context-base, inherit))))',
  );
});

test('an explicit context list replaces or disables the defaults without changing the fallback', () => {
  const names = Object.freeze(['--md-comp-label']);
  const context = Object.freeze(['--md-comp-parent']);
  const fallback = 'var(--theme, currentColor)';

  assert.equal(
    componentValue(names, fallback, context),
    `var(--md-comp-label, var(--_md3e-context-parent, ${fallback}))`,
  );
  assert.equal(componentValue(names, fallback, []), `var(--md-comp-label, ${fallback})`);
  assert.equal(componentValue([], fallback), fallback);
});
