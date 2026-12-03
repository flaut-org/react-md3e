import type { Ref, RefCallback } from 'react';

const refPairs = new WeakMap<object, WeakMap<object, RefCallback<unknown>>>();

function clearRef<Value>(ref: Ref<Value>) {
  if (typeof ref === 'function') {
    ref(null);
  } else if (ref) {
    const target = ref;

    target.current = null;
  }
}

function attachRef<Value>(ref: Ref<Value>, node: Value) {
  if (typeof ref === 'function') {
    const cleanup = ref(node);

    return typeof cleanup === 'function' ? cleanup : () => ref(null);
  }

  if (ref) {
    const target = ref;

    target.current = node;

    return () => {
      if (target.current === node) {
        target.current = null;
      }
    };
  }

  return () => {};
}

/** Compose external refs without hooks, preserving React 19 cleanup and stable ref-pair identity. */
export function mergeSlotRefs<Value>(
  first: Ref<Value> | undefined,
  second: Ref<Value> | undefined,
): Ref<Value> | undefined {
  if (!first) {
    return second;
  }

  if (!second || first === second) {
    return first;
  }

  let secondRefs = refPairs.get(first);

  if (!secondRefs) {
    secondRefs = new WeakMap();
    refPairs.set(first, secondRefs);
  }

  const existing = secondRefs.get(second);

  if (existing) {
    return existing;
  }

  const merged: RefCallback<Value> = (node) => {
    if (node === null) {
      clearRef(first);
      clearRef(second);

      return undefined;
    }

    const detachFirst = attachRef(first, node);
    const detachSecond = attachRef(second, node);

    return () => {
      detachFirst();
      detachSecond();
    };
  };

  secondRefs.set(second, merged);

  return merged;
}
