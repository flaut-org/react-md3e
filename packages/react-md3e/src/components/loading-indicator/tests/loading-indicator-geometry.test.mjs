import assert from 'node:assert/strict';
import { test } from 'node:test';

const { loadBuildHelper } = await import(new URL('../../../../tests/load-build-helper.mjs', import.meta.url));
const { createLoadingPolygons } = await loadBuildHelper(new URL('../loading-indicator-geometry.ts', import.meta.url));
const { createShapePolygon } = await import(new URL('../../../styles/shape-morph.ts', import.meta.url));
const { shapePaths } = await import(new URL('../../../tokens/shape-paths.generated.ts', import.meta.url));

function vertices(polygon) {
  return Array.from(polygon.matchAll(/([\d.-]+)%\s+([\d.-]+)%/g), ([, x, y]) => [Number(x), Number(y)]);
}

function bounds(points, axis) {
  const values = points.map((point) => point[axis]);
  const min = Math.min(...values);
  const max = Math.max(...values);

  return { center: (min + max) / 2, size: max - min };
}

test('normalization centers wide and tall silhouettes without stretching the shorter axis', () => {
  const polygons = createLoadingPolygons(['cookie9Sided', 'softBurst'], 'cookie4Sided');

  for (const name of ['cookie9Sided', 'softBurst']) {
    const original = vertices(createShapePolygon(shapePaths[name]));
    const points = vertices(polygons[name]);
    const x = bounds(points, 0);
    const y = bounds(points, 1);
    const aspectRatio = bounds(original, 0).size / bounds(original, 1).size;

    assert.equal(points.length, original.length);
    assert.equal(x.center, 50);
    assert.equal(y.center, 50);
    assert.equal(Math.max(x.size, y.size), 100);
    assert.ok(Math.abs(x.size / y.size - aspectRatio) < 0.00001);
  }
});

function shift(points, offset) {
  return [...points.slice(offset), ...points.slice(0, offset)];
}

test('phase alignment minimizes vertex travel without changing the contour or winding', () => {
  const polygons = createLoadingPolygons(['oval', 'pentagon', 'cookie4Sided'], 'cookie4Sided');
  const target = vertices(polygons.cookie4Sided);
  const travel = (points) => Math.hypot(...points.flatMap(([x, y], i) => [x - target[i][0], y - target[i][1]]));

  for (const name of ['oval', 'pentagon']) {
    const original = vertices(createLoadingPolygons([name], name)[name]);
    const aligned = vertices(polygons[name]);
    const offset = original.findIndex(([x, y]) => x === aligned[0][0] && y === aligned[0][1]);

    assert.ok(offset > 0);
    assert.deepEqual(aligned, shift(original, offset));

    const minimum = travel(aligned);

    for (let index = 1; index < aligned.length; index += 1) {
      assert.ok(minimum < travel(shift(aligned, index)), `${name} at offset ${index}`);
    }
  }
});
