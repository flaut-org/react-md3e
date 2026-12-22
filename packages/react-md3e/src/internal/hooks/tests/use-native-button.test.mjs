import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const { useNativeButton } = await import(
  new URL('../../../../dist/node/internal/hooks/use-native-button.hook.js', import.meta.url)
);

function captureButtonRef() {
  let buttonRef;

  function ButtonHost(props) {
    return createElement('button', props);
  }

  function Probe() {
    buttonRef = useNativeButton(ButtonHost).buttonRef;

    return null;
  }

  renderToStaticMarkup(createElement(Probe));

  return buttonRef;
}

test('a custom button host reuses the same ref callback and clears the object ref on detach', () => {
  const buttonRef = captureButtonRef();
  const ref = createRef();
  const attach = buttonRef(ref);
  const node = { localName: 'button' };

  assert.equal(buttonRef(ref), attach);
  assert.equal(attach(node), undefined);
  assert.equal(ref.current, node);
  attach(null);
  assert.equal(ref.current, null);
});

test('a custom button host forwards the node and preserves React 19 ref cleanup', () => {
  const buttonRef = captureButtonRef();
  const node = { localName: 'button' };
  const calls = [];
  const attach = buttonRef((value) => {
    calls.push(value);

    return () => calls.push('cleanup');
  });

  const cleanup = attach(node);

  assert.deepEqual(calls, [node]);
  cleanup();
  assert.deepEqual(calls, [node, 'cleanup']);
});
