'use client';

import { useCallback, useRef } from 'react';
import type { Menu as BaseMenu } from '@base-ui/react/menu';
import { allowMenuChange, requestMenuOpenChange } from '../../components/menu/menu.helpers';
import type { MenuOpenHandlers } from '../../components/menu/menu.helpers';

export function useMenuTabExit(handlers: MenuOpenHandlers, closeParentOnTab?: (event: KeyboardEvent) => void) {
  const actionsRef = useRef<BaseMenu.Root.Actions>(null);
  const exitEvent = useRef<KeyboardEvent | FocusEvent | null>(null);
  const forwardTab = useRef<KeyboardEvent | null>(null);
  const approvedTab = useRef<KeyboardEvent | null>(null);
  const rememberTab = (event: KeyboardEvent) => {
    approvedTab.current = null;
    forwardTab.current = event.key === 'Tab' && !event.shiftKey ? event : null;
  };
  // Base UI closes the parent first on forward Tab. Ask the submenu before the focus guards run.
  const approveForwardTab = (event: KeyboardEvent) => {
    if (allowMenuChange(false, event, 'focus-out', handlers)) {
      approvedTab.current = event;
    } else {
      event.preventDefault();
    }
  };
  const closeOnExit = useCallback((event: KeyboardEvent | FocusEvent) => {
    exitEvent.current = event;

    try {
      actionsRef.current?.close();
    } finally {
      exitEvent.current = null;
    }
  }, []);

  function changeMenuOpen(next: boolean, details: BaseMenu.Root.ChangeEventDetails) {
    // Forward Tab reaches Base UI's portal focus guard as a focusin event, not the original keydown.
    const forward =
      details.reason === 'focus-out' && details.event.type !== 'focusout' && !forwardTab.current?.defaultPrevented
        ? forwardTab.current
        : null;

    forwardTab.current = null;

    if (forward && approvedTab.current === forward) {
      approvedTab.current = null;

      return;
    }

    const inheritedEvent = details.reason === 'imperative-action' ? exitEvent.current : forward;

    requestMenuOpenChange(next, details, handlers, inheritedEvent);

    if (details.isCanceled && forward && forward.target instanceof HTMLElement) {
      forward.target.focus({ preventScroll: true });
    }

    const event = inheritedEvent ?? (details.reason === 'focus-out' ? details.event : null);

    if (!next && !details.isCanceled && event && 'key' in event && event.key === 'Tab' && event.shiftKey) {
      closeParentOnTab?.(event);
    }
  }

  return { actionsRef, closeOnTab: closeOnExit, changeMenuOpen, rememberTab, approveForwardTab };
}
