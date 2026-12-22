import assert from 'node:assert/strict';
import { test } from 'node:test';

const { createSpringEasing } = await import(new URL('../create-spring-easing.ts', import.meta.url));

function overdampedSpring(duration) {
  return createSpringEasing(1.25, 400, duration)
    .slice(7, -1)
    .split(',')
    .map((part, index) => {
      const [value, percent = index === 0 ? 0 : 100] = part.trim().split(/\s+/).map(parseFloat);

      return { time: (percent * duration) / 100, value };
    });
}

function displacement(stops, time) {
  const index = stops.findIndex((stop) => stop.time >= time);
  const start = stops[index - 1];
  const end = stops[index];

  return start.value + ((end.value - start.value) * (time - start.time)) / (end.time - start.time);
}

test('an overdamped spring approaches the target without overshooting or reversing', () => {
  const stops = overdampedSpring(500);

  assert.equal(stops[0].value, 0);
  assert.equal(stops.at(-1).value, 1);

  for (let i = 1; i < stops.length; i += 1) {
    assert.ok(stops[i].time > stops[i - 1].time);
    assert.ok(stops[i].value >= stops[i - 1].value);
  }

  assert.ok(Math.abs(displacement(stops, 50) - 0.2364) < 0.003);
  assert.ok(Math.abs(displacement(stops, 100) - 0.5156) < 0.003);
  assert.ok(Math.abs(displacement(stops, 250) - 0.89057) < 0.003);
});

test('a short cutoff preserves the spring response until the final jump to the target', () => {
  const stops = overdampedSpring(5);

  assert.ok(Math.abs(displacement(stops, 4.95) - 0.00452) < 0.0001);
  assert.equal(displacement(stops, 5), 1);
});
