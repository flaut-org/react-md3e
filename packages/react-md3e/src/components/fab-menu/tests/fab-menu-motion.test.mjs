import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fabMenuClasses, fabMenuItemClasses } from '@flaut-travel/react-md3e/fab-menu';

const { loadBuildHelper } = await import(new URL('../../../../tests/load-build-helper.mjs', import.meta.url));
const { fabMenuStaggerStyles } = await loadBuildHelper(new URL('../fab-menu-motion.ts', import.meta.url));
const stagger = fabMenuStaggerStyles();

const counterDurationMs = 327;
const integerCrossingsMs = [
  [0, 60],
  [0, 43, 81],
  [0, 34, 60, 96],
  [0, 30, 49, 72, 106],
  [0, 26, 43, 60, 81, 115],
];

function delayFraction(delay) {
  const match = /--md-sys-motion-spring-slow-effects-duration[^)]*\)\s*\*\s*([\d.]+)/.exec(delay);

  assert.ok(match, `Expected a delay relative to the slow effects duration, got ${delay}`);

  return Number(match[1]);
}

for (const crossings of integerCrossingsMs) {
  const count = crossings.length;

  test(`FabMenu staggers ${count} actions at the visibility counter's integer crossings`, () => {
    const menu = stagger[`&.${fabMenuClasses[`itemCount${count}`]}`];
    const items = crossings.map((_, index) => menu[`& .${fabMenuItemClasses.root}[data-fab-index="${index}"]`]);
    const opening = items.map((item) => delayFraction(item['--_fab-menu-open-delay']));
    const closing = items.map((item) => delayFraction(item['--_fab-menu-close-delay']));
    const end = delayFraction(menu['--_fab-menu-stagger-end']);

    assert.deepEqual(
      closing,
      crossings.map((ms) => ms / counterDurationMs),
    );
    assert.deepEqual(opening.slice(1), closing.slice(1).toReversed());
    assert.equal(opening[0], end);
    assert.equal(end, closing.at(-1));
  });
}
