import assert from 'node:assert/strict';
import { test } from 'node:test';

const { requestMenuOpenChange } = await import(
  new URL('../../../../dist/node/components/menu/menu.helpers.js', import.meta.url)
);

function changeDetails(reason, type) {
  return {
    reason,
    event: new Event(type, { cancelable: true }),
    isCanceled: false,
    cancel() {
      this.isCanceled = true;
    },
  };
}

test('Menu reports the public close reason before notifying the open state change', () => {
  for (const [reason, type, expected] of [
    ['escape-key', 'keydown', 'escapeKeyDown'],
    ['outside-press', 'pointerdown', 'clickAway'],
    ['trigger-press', 'click', 'triggerClick'],
    ['focus-out', 'focusout', 'focusOut'],
    ['item-press', 'click', 'itemClick'],
    ['imperative-action', 'base-ui', 'programmatic'],
  ]) {
    const details = changeDetails(reason, type);
    const calls = [];
    const handlers = {
      onClose(event, closeReason) {
        assert.equal(event, details.event);
        calls.push(closeReason);
      },
      onOpenChange(open, event) {
        assert.equal(event, details.event);
        calls.push(open);
      },
    };

    requestMenuOpenChange(false, details, handlers, null);

    assert.deepEqual(calls, [expected, false], reason);
    assert.equal(details.isCanceled, false);
    assert.equal(details.event.defaultPrevented, false);
  }
});

test('Menu forwards an inherited Tab event to both callbacks even if it was already prevented', () => {
  const details = changeDetails('imperative-action', 'base-ui');
  const tab = Object.assign(new Event('keydown', { cancelable: true }), { key: 'Tab' });
  const events = [];
  const handlers = {
    onClose(event, reason) {
      assert.equal(reason, 'tabKeyDown');
      events.push(event);
    },
    onOpenChange(open, event) {
      assert.equal(open, false);
      events.push(event);
    },
  };

  tab.preventDefault();
  requestMenuOpenChange(false, details, handlers, tab);

  assert.equal(events.length, 2);
  assert.equal(events[0], tab);
  assert.equal(events[1], tab);
  assert.equal(details.isCanceled, false);
});

test('Menu skips onOpenChange when onClose newly prevents the event or explicitly vetoes a prevented event', () => {
  const item = changeDetails('item-press', 'click');
  const escape = changeDetails('escape-key', 'keydown');

  escape.event.preventDefault();
  requestMenuOpenChange(false, item, { onClose: (event) => event.preventDefault(), onOpenChange: assert.fail }, null);
  requestMenuOpenChange(false, escape, { onClose: () => false, onOpenChange: assert.fail }, null);

  assert.equal(item.isCanceled, true);
  assert.equal(escape.isCanceled, true);
});

test('Menu rejects disabled opens before notifying handlers and lets onOpenChange prevent an enabled open', () => {
  const disabled = changeDetails('trigger-press', 'click');
  const enabled = changeDetails('trigger-press', 'click');
  const onOpenChange = (open, event) => {
    assert.equal(open, true);
    event.preventDefault();
  };

  requestMenuOpenChange(true, disabled, { disabled: true, onOpenChange: assert.fail }, null);
  requestMenuOpenChange(true, enabled, { onClose: assert.fail, onOpenChange }, null);

  assert.equal(disabled.isCanceled, true);
  assert.equal(enabled.isCanceled, true);
  assert.equal(enabled.event.defaultPrevented, true);
});

test('Menu prevents focus transfer only for canceled outside pointer and mouse presses', () => {
  for (const [reason, type, preventFocus] of [
    ['outside-press', 'pointerdown', true],
    ['outside-press', 'mousedown', true],
    ['outside-press', 'click', false],
    ['trigger-press', 'pointerdown', false],
  ]) {
    const details = changeDetails(reason, type);

    requestMenuOpenChange(false, details, { onOpenChange: () => false }, null);

    assert.equal(details.isCanceled, true);
    assert.equal(details.event.defaultPrevented, preventFocus, `${reason}: ${type}`);
  }
});
