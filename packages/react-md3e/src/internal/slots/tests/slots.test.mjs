import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';

const { mergeSlotProps } = await import(
  new URL('../../../../dist/node/internal/slots/merge-slot-props.js', import.meta.url)
);
const { mergeSlotRefs } = await import(
  new URL('../../../../dist/node/internal/slots/merge-slot-refs.js', import.meta.url)
);
const { resolveSlotProps } = await import(
  new URL('../../../../dist/node/internal/slots/resolve-slot-props.js', import.meta.url)
);
const {
  renderSlotElement,
  registerSlotComponent,
  slotComponent,
  createSlotElement,
  getSlotElementId,
  resolveSlotElement,
} = await import(new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url));

test('slot props preserve default styles/classes and accept native overrides without mutating inputs', () => {
  const defaults = Object.freeze({
    className: 'scope',
    style: Object.freeze({ 'color': 'red', '--theme-token': 'default' }),
    title: 'Default title',
  });
  const overrides = Object.freeze({
    'className': 'consumer',
    'style': Object.freeze({ color: 'blue', padding: 12 }),
    'title': 'Consumer title',
    'data-testid': 'scope',
  });
  const props = mergeSlotProps(defaults, overrides);

  assert.deepEqual(new Set(props.className.split(' ')), new Set(['scope', 'consumer']));
  assert.deepEqual(props.style, { 'color': 'blue', '--theme-token': 'default', 'padding': 12 });
  assert.equal(props.title, 'Consumer title');
  assert.equal(props['data-testid'], 'scope');
  assert.equal(defaults.style.color, 'red');
  assert.equal(overrides.style.padding, 12);
  assert.deepEqual(mergeSlotProps(defaults), defaults);
});

test('handlers compose consumer-first and a slot ref replaces the default ref without being invoked', () => {
  const calls = [];
  const firstRef = { current: null };
  const slotRef = { current: null };
  const props = mergeSlotProps(
    { onClick: () => calls.push('internal'), ref: firstRef },
    { onClick: () => calls.push('consumer'), ref: slotRef },
  );

  props.onClick({});
  assert.deepEqual(calls, ['consumer', 'internal']);
  assert.equal(props.ref, slotRef);
  assert.equal(firstRef.current, null);
  assert.equal(slotRef.current, null);
});

test('owner-state callbacks resolve with the exact supplied state and static objects retain identity', () => {
  const state = Object.freeze({ disabled: true, variant: 'filled' });
  const staticProps = Object.freeze({ title: 'Static slot' });
  const calls = [];
  const resolved = resolveSlotProps((ownerState) => {
    calls.push(ownerState);

    return { title: ownerState.disabled ? 'Unavailable' : 'Available' };
  }, state);

  assert.equal(resolveSlotProps(staticProps, state), staticProps);
  assert.equal(resolveSlotProps(undefined, state), undefined);
  assert.deepEqual(resolved, { title: 'Unavailable' });
  assert.deepEqual(calls, [state]);
});

test('composed slot refs preserve React 19 cleanup, object refs and stable pair identity', () => {
  const calls = [];
  const node = {};
  const objectRef = { current: null };
  const callbackRef = (value) => {
    calls.push(value);

    return () => calls.push('cleanup');
  };
  const ref = mergeSlotRefs(objectRef, callbackRef);

  assert.equal(mergeSlotRefs(objectRef, callbackRef), ref);
  assert.equal(mergeSlotRefs(objectRef, objectRef), objectRef);
  assert.equal(mergeSlotRefs(undefined, objectRef), objectRef);
  assert.equal(mergeSlotRefs(callbackRef, undefined), callbackRef);
  assert.equal(mergeSlotRefs(undefined, undefined), undefined);

  const cleanup = ref(node);

  assert.equal(objectRef.current, node);
  assert.deepEqual(calls, [node]);
  cleanup();
  assert.equal(objectRef.current, null);
  assert.deepEqual(calls, [node, 'cleanup']);
});

test('legacy callback refs receive null on cleanup and duplicate refs are not invoked twice', () => {
  const firstCalls = [];
  const secondCalls = [];
  const first = (node) => {
    firstCalls.push(node);
  };
  const second = (node) => {
    secondCalls.push(node);
  };
  const node = {};

  mergeSlotRefs(first, second)(node)();
  assert.deepEqual(firstCalls, [node, null]);
  assert.deepEqual(secondCalls, [node, null]);
  mergeSlotRefs(first, first)(node);
  assert.deepEqual(firstCalls, [node, null, node]);
});

test('explicit null detaches both a legacy callback and an object ref without returning another cleanup', () => {
  const calls = [];
  const node = {};
  const objectRef = { current: null };
  const ref = mergeSlotRefs((value) => {
    calls.push(value);
  }, objectRef);

  ref(node);
  assert.equal(objectRef.current, node);
  assert.equal(ref(null), undefined);
  assert.equal(objectRef.current, null);
  assert.deepEqual(calls, [node, null]);
});

test('cleaning up a previous slot ref pair leaves the replacement node attached', () => {
  const objectRef = { current: null };
  const detached = [];
  const previous = mergeSlotRefs(objectRef, () => () => detached.push('previous'));
  const replacement = mergeSlotRefs(objectRef, () => () => detached.push('replacement'));
  const replacementNode = {};
  const detachPrevious = previous({});
  const detachReplacement = replacement(replacementNode);

  detachPrevious();
  assert.equal(objectRef.current, replacementNode);
  assert.deepEqual(detached, ['previous']);
  detachReplacement();
  assert.equal(objectRef.current, null);
  assert.deepEqual(detached, ['previous', 'replacement']);
});

test('reversing a slot ref pair preserves the requested order for React 19 and legacy callbacks', () => {
  const calls = [];
  const node = {};
  const legacy = (value) => {
    calls.push(['legacy', value]);
  };
  const modern = (value) => {
    calls.push(['modern', value]);

    return () => calls.push(['cleanup', value]);
  };
  const forward = mergeSlotRefs(legacy, modern);
  const reversed = mergeSlotRefs(modern, legacy);

  assert.notEqual(forward, reversed);
  reversed(node)();
  assert.deepEqual(calls, [
    ['modern', node],
    ['legacy', node],
    ['cleanup', node],
    ['legacy', null],
  ]);
});

test('slot traversal preserves the original trigger element and its key', () => {
  const trigger = createElement('button', { key: 'open' });
  const resolved = resolveSlotElement([[trigger]]);

  assert.equal(resolved, trigger);
  assert.equal(resolved.key, 'open');
});

test('slot traversal rejects empty, non-element and multiple children', () => {
  assert.throws(() => resolveSlotElement([]), TypeError);
  assert.throws(() => resolveSlotElement('Open'), TypeError);
  assert.throws(() => resolveSlotElement([createElement('button'), createElement('button')]), TypeError);
});

test('primitive render props reach own-prop components through their native slot and preserve both behaviors', () => {
  const OwnComponent = () => null;
  const calls = [];
  const userRef = { current: null };
  const primitiveRef = { current: null };

  registerSlotComponent(OwnComponent, 'root', { selectedFromPressed: true });
  assert.equal(slotComponent(OwnComponent), slotComponent(OwnComponent));
  assert.equal(slotComponent('button'), 'button');

  const element = createElement(
    OwnComponent,
    {
      slotProps: {
        root: {
          'className': 'consumer',
          'aria-describedby': 'existing-id',
          'tabIndex': -1,
          'aria-current': false,
          'onClick': () => calls.push('consumer'),
          'ref': userRef,
        },
      },
    },
    'Original content',
  );
  const rendered = renderSlotElement(element, {
    'id': 'registered-id',
    'aria-expanded': true,
    'tabIndex': 0,
    'aria-current': 'date',
    'aria-describedby': 'existing-id popup-id',
    'className': 'primitive',
    'onClick': () => calls.push('primitive'),
    'ref': primitiveRef,
    'disabled': true,
    'aria-pressed': true,
  });
  const rootProps = rendered.props.slotProps.root;

  assert.equal(rendered.props.children, 'Original content');
  assert.equal(rendered.props.disabled, true);
  assert.equal(rendered.props.selected, true);
  assert.equal(rendered.props.onClick, undefined);
  assert.equal(rootProps.id, 'registered-id');
  assert.equal(rootProps['aria-expanded'], true);
  assert.equal(rootProps.tabIndex, 0);
  assert.equal(rootProps['aria-current'], 'date');
  assert.equal(rootProps['aria-describedby'], 'existing-id popup-id');
  assert.deepEqual(new Set(rootProps.className.split(' ')), new Set(['consumer', 'primitive']));
  rootProps.onClick({});
  assert.deepEqual(calls, ['consumer', 'primitive']);

  const node = {};
  const cleanup = rootProps.ref(node);

  assert.equal(userRef.current, node);
  assert.equal(primitiveRef.current, node);
  cleanup();
  assert.equal(userRef.current, null);
  assert.equal(primitiveRef.current, null);
});

test('registered slot creation preserves outer keys and statically supplied children', () => {
  const OwnComponent = () => null;
  const first = createElement('span', null, 'First');
  const second = createElement('span', null, 'Second');

  registerSlotComponent(OwnComponent);

  const element = createSlotElement(OwnComponent, { key: 'panel', title: 'Root' }, first, second);

  assert.equal(element.key, 'panel');
  assert.deepEqual(element.props.children, [first, second]);
  assert.equal(Object.hasOwn(element.props.slotProps.root, 'key'), false);
  assert.equal(Object.hasOwn(element.props.slotProps.root, 'children'), false);
  assert.equal(element.props.slotProps.root.title, 'Root');
});

test('cached JSX slot adapters preserve native content without reading React reserved key props', () => {
  function OwnRoot(props) {
    return createElement('span', props.slotProps.root, props.children);
  }

  registerSlotComponent(OwnRoot);

  const Adapter = slotComponent(OwnRoot);
  const element = createElement(Adapter, { key: 'outer-key', id: 'native-id' }, 'Native content');
  const errors = [];
  const runtimeConsole = globalThis.console;
  const originalError = runtimeConsole.error;
  let rendered;

  try {
    runtimeConsole.error = (...args) => errors.push(args);
    rendered = Adapter(element.props);
  } finally {
    runtimeConsole.error = originalError;
  }

  assert.deepEqual(errors, []);
  assert.equal(element.key, 'outer-key');
  assert.equal(rendered.props.slotProps.root.id, 'native-id');
  assert.equal(rendered.props.children, 'Native content');
  assert.equal('key' in rendered.props.slotProps.root, false);
});

test('TIS-001 static native trigger IDs are inspected without invoking owner-state callbacks', () => {
  const OwnComponent = () => null;
  let calls = 0;

  registerSlotComponent(OwnComponent, 'action');

  assert.equal(getSlotElementId(undefined), undefined);
  assert.equal(getSlotElementId(createElement('button', { id: 'native' })), 'native');
  assert.equal(getSlotElementId(createElement(OwnComponent, { slotProps: { action: { id: 'nested' } } })), 'nested');
  assert.equal(getSlotElementId(createElement(OwnComponent, { id: 'undeclared-top-level' })), undefined);
  assert.equal(
    getSlotElementId(
      createElement(OwnComponent, {
        slotProps: {
          action: () => {
            calls += 1;

            return { id: 'dynamic' };
          },
        },
      }),
    ),
    undefined,
  );
  assert.equal(calls, 0);
});
