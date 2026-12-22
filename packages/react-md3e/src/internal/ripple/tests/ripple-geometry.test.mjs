import assert from 'node:assert/strict';
import { test } from 'node:test';

const { measureRipple } = await import(
  new URL('../../../../dist/node/internal/ripple/ripple-geometry.js', import.meta.url)
);

function surface({ clientWidth = 80, clientHeight = 60, width = 160, height = 30 } = {}) {
  return {
    clientWidth,
    clientHeight,
    getBoundingClientRect: () => ({ left: 10.5, top: 20.25, width, height }),
  };
}

test('a pointer maps to the local surface and the disk just reaches the farthest corner', () => {
  const geometry = measureRipple(surface(), { x: 50.5, y: 42.75 });

  assert.deepEqual(geometry, { size: 150, startX: -55, startY: -30 });
});

test('out-of-bounds pointers clamp to the nearest point on the surface', () => {
  assert.deepEqual(measureRipple(surface(), { x: 0, y: 100 }), { size: 200, startX: -100, startY: -40 });
  assert.deepEqual(measureRipple(surface(), { x: 180, y: 0 }), { size: 200, startX: -20, startY: -100 });
});

test('keyboard activation centers the disk in layout coordinates', () => {
  assert.deepEqual(measureRipple(surface()), { size: 100, startX: -10, startY: -20 });
});

test('a zero layout or bounding rectangle dimension leaves the ripple unmeasurable', () => {
  for (const dimension of ['clientWidth', 'clientHeight', 'width', 'height']) {
    assert.equal(measureRipple(surface({ [dimension]: 0 })), undefined, dimension);
  }
});
