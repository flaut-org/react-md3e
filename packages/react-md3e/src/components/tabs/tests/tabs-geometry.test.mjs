import assert from 'node:assert/strict';
import { test } from 'node:test';

const { revealTab } = await import(new URL('../../../../dist/node/components/tabs/tabs-geometry.js', import.meta.url));

function scrollsForTab(left, right, scrollable = true) {
  const scrolls = [];
  const list = {
    dataset: { scrollable: String(scrollable) },
    getBoundingClientRect: () => ({ left: 100, right: 300 }),
    scrollBy: (options) => scrolls.push(options),
  };

  revealTab({
    closest: (selector) => (selector === '[data-md3-tab-list]' ? list : null),
    getBoundingClientRect: () => ({ left, right }),
  });

  return scrolls;
}

test('revealTab scrolls the owning list by just the distance clipped at either edge', () => {
  assert.deepEqual(scrollsForTab(91.75, 171.75), [{ left: -8.25, behavior: 'instant' }]);
  assert.deepEqual(scrollsForTab(220.5, 300.5), [{ left: 0.5, behavior: 'instant' }]);
});

test('revealTab leaves fully visible tabs and fixed lists in place', () => {
  assert.deepEqual(scrollsForTab(140, 220), []);
  assert.deepEqual(scrollsForTab(100, 300), []);
  assert.deepEqual(scrollsForTab(250, 330, false), []);
});
