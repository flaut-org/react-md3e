import assert from 'node:assert/strict';
import { test } from 'node:test';

const { observeToolbarScroll, resolveToolbarScrollTarget } = await import(
  new URL('../../../../../dist/node/components/toolbar/toolbar-behavior/toolbar-scroll.js', import.meta.url)
);

function watchScroll(initial = 0, offset = 'scrollTop') {
  const target = Object.assign(new EventTarget(), { [offset]: initial });
  const control = {};
  const state = { activeElement: null, openPopup: null };
  const root = {
    ownerDocument: state,
    contains: (element) => element === control,
    querySelector: () => state.openPopup,
  };
  const directions = [];
  const events = [];
  const dispose = observeToolbarScroll(root, target, 40, (down, event) => {
    directions.push(down);
    events.push(event);
  });

  function scrollTo(position) {
    const event = new Event('scroll');

    target[offset] = position;
    target.dispatchEvent(event);

    return event;
  }

  return { control, directions, dispose, events, scrollTo, state };
}

test('explicit scroll targets override the owning window unless the resolver returns null', () => {
  const view = new EventTarget();
  const root = { parentElement: null, ownerDocument: { defaultView: view } };
  const element = new EventTarget();

  assert.equal(resolveToolbarScrollTarget(root, element), element);
  assert.equal(
    resolveToolbarScrollTarget(root, () => element),
    element,
  );
  assert.equal(
    resolveToolbarScrollTarget(root, () => null),
    view,
  );
});

test('reversing direction restarts the threshold and stationary events preserve progress', () => {
  const { directions, events, scrollTo } = watchScroll(100);

  scrollTo(130);
  scrollTo(110);
  scrollTo(149);
  scrollTo(149);
  assert.deepEqual(directions, []);

  const downEvent = scrollTo(150);

  assert.equal(events[0], downEvent);
  scrollTo(165);
  scrollTo(126);
  assert.deepEqual(directions, [true]);

  const upEvent = scrollTo(125);

  assert.deepEqual(directions, [true, false]);
  assert.equal(events[1], upEvent);
});

test('window overscroll reveals at the top without counting the bounce as downward travel', () => {
  const { directions, scrollTo } = watchScroll(-30, 'scrollY');

  scrollTo(15);
  assert.deepEqual(directions, []);
  scrollTo(-15);
  scrollTo(-40);
  scrollTo(0);
  scrollTo(39);
  assert.deepEqual(directions, [false]);
  scrollTo(40);
  assert.deepEqual(directions, [false, true]);
});

for (const [label, key] of [
  ['focus inside the toolbar', 'activeElement'],
  ['an open popup', 'openPopup'],
]) {
  test(`${label} pauses scroll changes and discards earlier progress`, () => {
    const { control, directions, scrollTo, state } = watchScroll();

    scrollTo(30);
    state[key] = control;
    scrollTo(100);
    state[key] = null;
    scrollTo(139);
    assert.deepEqual(directions, []);
    scrollTo(140);
    assert.deepEqual(directions, [true]);
  });
}

test('disposing the scroll observer stops further changes', () => {
  const { directions, dispose, scrollTo } = watchScroll();

  scrollTo(40);
  dispose();
  scrollTo(0);
  assert.deepEqual(directions, [true]);
});
