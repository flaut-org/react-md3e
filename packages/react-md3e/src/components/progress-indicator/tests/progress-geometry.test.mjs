import assert from 'node:assert/strict';
import { test } from 'node:test';

const { circularWave, linearWaveMask, waveFrames } = await import(new URL('../progress-geometry.ts', import.meta.url));

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 0.0003, `Expected ${actual} to be near ${expected}`);
}

function smoothWaveKnots(path) {
  assert.match(path, /^M/);

  const [start, ...curves] = path
    .slice(1)
    .replace(/Z$/, '')
    .split('C')
    .map((command) =>
      command
        .trim()
        .split(/[\s,]+/)
        .map(Number),
    );
  const knots = [start];

  assert.equal(start.length, 2);
  assert.ok(curves.length > 0);

  for (const [index, curve] of curves.entries()) {
    assert.equal(curve.length, 6);
    assert.ok(curve.every(Number.isFinite));

    const [x, y] = knots[index];
    const [, , controlX, controlY, endX, endY] = curves.at(index - 1);

    near(curve[0] - x, endX - controlX);
    near(curve[1] - y, endY - controlY);
    knots.push(curve.slice(-2));
  }

  return knots;
}

test('linear masks tile seamlessly and fit one full wave and its stroke inside the tile', () => {
  for (const thickness of [4, 8]) {
    for (const wavelength of [20, 40]) {
      const mask = linearWaveMask(thickness, wavelength);
      const svg = decodeURIComponent(mask.match(/data:image\/svg\+xml,([^"]+)/)[1]);
      const knots = smoothWaveKnots(svg.match(/\bd="([^"]+)"/)[1]);
      const center = thickness / 2 + 3;

      assert.match(svg, new RegExp(`viewBox="0 0 ${wavelength} ${center * 2}"`));
      assert.match(svg, new RegExp(`stroke-width="${thickness}"`));
      assert.deepEqual(knots[0], [0, center]);
      assert.deepEqual(knots.at(-1), [wavelength, center]);
      assert.ok(knots.every(([x, y], index) => (!index || x > knots[index - 1][0]) && Math.abs(y - center) <= 3));
      assert.ok(knots.some(([x, y]) => x === wavelength / 4 && y === center + 3));
      assert.ok(knots.some(([x, y]) => x === (3 * wavelength) / 4 && y === center - 3));
    }
  }
});

test('circular waves run clockwise, close smoothly and leave room for the stroke at all eight crests', () => {
  for (const thickness of [4, 8]) {
    const path = circularWave(thickness, 0);
    const knots = smoothWaveKnots(path);
    const radii = knots.slice(1).map(([x, y]) => Math.hypot(x - 24, y - 24));
    const outer = 24 - thickness / 2;

    assert.match(path, /Z$/);
    assert.deepEqual(knots[0], knots.at(-1));
    assert.ok(knots[1][0] > knots[0][0]);
    near(Math.max(...radii), outer);
    near(Math.min(...radii), outer - 3.2);
    assert.equal(radii.filter((radius) => Math.abs(radius - outer) < 0.0001).length, 8);
  }
});

test('circular phases interpolate compatible curves and return to the initial contour after one cycle', () => {
  const frames = waveFrames((phase) => circularWave(4, phase));
  const paths = Array.from({ length: 9 }, (_, index) => frames[`${index * 12.5}%`].d.match(/^path\("(.+)"\)$/)[1]);
  const knots = paths.map(smoothWaveKnots);

  assert.equal(new Set(paths).size, 8);
  assert.equal(paths[0], paths.at(-1));
  assert.ok(knots.every((points) => points.length === knots[0].length));
  near(knots[2][0][1], 2);
  near(knots[4][0][1], 3.6);
  near(knots[6][0][1], 5.2);
});
