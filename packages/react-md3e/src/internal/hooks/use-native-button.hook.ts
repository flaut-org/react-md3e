'use client';

import { useMemo, useState } from 'react';
import type { ReactElement, Ref, RefCallback } from 'react';

type ButtonRef = Ref<HTMLElement> | undefined;

function createButtonRef(native: boolean, setNative: (next: boolean) => void) {
  // A stable primitive ref should not detach on every render.
  const refs = new WeakMap<object, RefCallback<HTMLElement>>();

  return (ref: ButtonRef): ButtonRef => {
    if (!ref) {
      return ref;
    }

    const cached = refs.get(ref);

    if (cached) {
      return cached;
    }

    const attach: RefCallback<HTMLElement> = (node) => {
      // Register with the primitive only when its keyboard mode matches the host.
      // Changing mode replaces this callback and attaches the same node again.
      if (node && (node.localName === 'button') !== native) {
        setNative(!native);

        return undefined;
      }

      if (typeof ref === 'function') {
        return ref(node);
      }

      const target = ref;

      target.current = node;

      return undefined;
    };

    refs.set(ref, attach);

    return attach;
  };
}

/**
 * Intrinsic tags are known during SSR. A forwarding component can change its host
 * without changing its identity, so resolve it each time the DOM ref attaches.
 */
export function useNativeButton(type: ReactElement['type'] | undefined) {
  const [customNative, setCustomNative] = useState(true);
  const custom = type !== undefined && typeof type !== 'string';
  const nativeButton = custom ? customNative : type === undefined || type === 'button';
  const buttonRef = useMemo(
    () => (custom ? createButtonRef(nativeButton, setCustomNative) : (ref: ButtonRef) => ref),
    [custom, nativeButton],
  );

  return { nativeButton, buttonRef };
}
