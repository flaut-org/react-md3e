'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Resolve after hydration; reopening can refresh a custom host whose sibling ref attached later. */
export function usePortalContainer(
  container: HTMLElement | null | (() => HTMLElement | null) | undefined,
  open: boolean,
  keepMounted = false,
) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const previousHost = useRef<HTMLElement | null>(null);
  const [direction, setDirection] = useState<string | undefined>();
  const resolve = useCallback(() => {
    const node = anchorRef.current;

    if (node) {
      const supplied = typeof container === 'function' ? container() : container;
      const scope = node.closest<HTMLElement>('[data-md3-theme], [data-base-ui-portal]');
      const inheritedDirection = node.closest('[dir]')?.getAttribute('dir') ?? undefined;

      setHost(supplied ?? scope ?? node.ownerDocument.body);
      setDirection(inheritedDirection);
    }
  }, [container]);

  useLayoutEffect(() => {
    if (open || typeof container !== 'function') {
      resolve();
    }
  }, [container, open, resolve]);

  useEffect(() => {
    const hostChanged = previousHost.current !== host;

    previousHost.current = host;

    // A later sibling's ref can still be null in our layout effect. Moving retained items during opening
    // loses Base UI's initial focus.
    if (typeof container === 'function' && (!host || (keepMounted && !open && !hostChanged))) {
      resolve();
    }
  });

  return { anchorRef, host, direction };
}
