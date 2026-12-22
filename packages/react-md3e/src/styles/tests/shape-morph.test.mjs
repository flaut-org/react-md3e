import assert from 'node:assert/strict';
import { test } from 'node:test';

const { createShapePolygon } = await import(new URL('../shape-morph.ts', import.meta.url));
const square = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];

function straightEdges([start, ...corners]) {
  return `M${start}${corners.map((end) => `C${end},${end},${end}`).join('')}Z`;
}

function samples(path, fitCircle) {
  const polygon = createShapePolygon(path, fitCircle);
  const points = Array.from(polygon.matchAll(/([\d.-]+)%\s+([\d.-]+)%/g), ([, x, y]) => [Number(x), Number(y)]);

  assert.equal(points.length, 256);

  return points;
}

test('opposite windings and different starting corners produce the same evenly spaced perimeter', () => {
  const points = samples(straightEdges(square));
  const reversed = square.toReversed();

  assert.deepEqual(samples(straightEdges([...reversed, reversed[0]])), points);
  assert.deepEqual(points[0], [100, 50]);
  assert.deepEqual(points[64], [50, 100]);

  for (const [index, [x, y]] of points.entries()) {
    const [previousX, previousY] = points.at(index - 1);

    assert.equal(Math.hypot(x - previousX, y - previousY), 400 / points.length);
  }
});

test('samples follow the cubic extrema rather than the control polygon', () => {
  const points = samples('M0,0.5C0,0,1,0,1,0.5C1,1,0,1,0,0.5Z');

  assert.deepEqual(points[64], [50, 87.5]);
  assert.deepEqual(points[192], [50, 12.5]);
});

test('a concave contour starts at the outermost crossing and keeps both corners of an off-grid notch', () => {
  const path = straightEdges([
    [1, 1],
    [0.7, 1],
    [0.7, 0.3],
    [0.6, 0.3],
    [0.6, 1],
    [0, 1],
    [0, 0],
    [1, 0],
  ]);
  const points = samples(path);

  assert.deepEqual(points[0], [100, 50]);
  assert.ok(points.some(([x, y]) => x === 70 && y === 30));
  assert.ok(points.some(([x, y]) => x === 60 && y === 30));
});

test('circle fitting inscribes the square without distorting its sides', () => {
  const radii = samples(straightEdges(square), true).map(([x, y]) => Math.hypot(x - 50, y - 50));

  assert.ok(Math.abs(Math.max(...radii) - 50) < 0.0001);
  assert.ok(Math.abs(Math.min(...radii) - 50 / Math.SQRT2) < 0.0001);
});

test('empty, open, non-cubic and incomplete contours are rejected before sampling', () => {
  for (const path of ['', 'M0,0C0,0,1,0,1,1', 'M0,0L1,0L1,1L0,1Z', 'M0,0C0,0,1,0,1Z', 'M0,0C0,0,1,0,1,1,0Z']) {
    assert.throws(() => createShapePolygon(path), { name: 'TypeError', message: /closed.*cubic/ });
  }
});
