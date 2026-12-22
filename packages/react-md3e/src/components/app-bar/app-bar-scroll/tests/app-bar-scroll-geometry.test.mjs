import assert from 'node:assert/strict';
import { test } from 'node:test';

const { appBarScrollTop } = await import(
  new URL('../../../../../dist/node/components/app-bar/app-bar-scroll/app-bar-scroll-geometry.js', import.meta.url)
);

test('AppBar preserves fractional window offsets and ignores bounce at both document edges', () => {
  const view = { document: { documentElement: { scrollHeight: 1200 } }, innerHeight: 800 };

  assert.equal(appBarScrollTop({ ...view, scrollY: -12 }), 0);
  assert.equal(appBarScrollTop({ ...view, scrollY: 37.5 }), 37.5);
  assert.equal(appBarScrollTop({ ...view, scrollY: 425 }), 400);
});

test('AppBar clamps element offsets to the available scroll range', () => {
  const panel = { scrollHeight: 500, clientHeight: 320 };

  assert.equal(appBarScrollTop({ ...panel, scrollTop: -8 }), 0);
  assert.equal(appBarScrollTop({ ...panel, scrollTop: 12.25 }), 12.25);
  assert.equal(appBarScrollTop({ ...panel, scrollTop: 200 }), 180);
});

test('AppBar stays at the top when the content fits the viewport', () => {
  const document = { documentElement: { scrollHeight: 600 } };

  assert.equal(appBarScrollTop({ document, innerHeight: 800, scrollY: 20 }), 0);
  assert.equal(appBarScrollTop({ scrollHeight: 320, clientHeight: 320, scrollTop: 20 }), 0);
});
