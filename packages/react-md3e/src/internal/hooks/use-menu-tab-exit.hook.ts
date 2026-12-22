'use client';

import { useCallback, useRef } from 'react';
import type { Menu as BaseMenu } from '@base-ui/react/menu';
import { requestMenuOpenChange } from '../../components/menu/menu.helpers';
import type { MenuOpenHandlers } from '../../components/menu/menu.helpers';

export function useMenuTabExit(closeParentOnTab?: (event: KeyboardEvent) => void) {
  const actionsRef = useRef<BaseMenu.Root.Actions>(null);
  const tabEvent = useRef<KeyboardEvent | null>(null);
  const closeOnTab = useCallback((event: KeyboardEvent) => {
    tabEvent.current = event;

    try {
      actionsRef.current?.close();
    } finally {
      tabEvent.current = null;
    }
  }, []);

  function changeMenuOpen(next: boolean, details: BaseMenu.Root.ChangeEventDetails, handlers: MenuOpenHandlers) {
    const inheritedEvent = details.reason === 'imperative-action' ? tabEvent.current : null;

    requestMenuOpenChange(next, details, handlers, inheritedEvent);

    const event = inheritedEvent ?? (details.reason === 'focus-out' ? details.event : null);

    if (!next && !details.isCanceled && event && 'key' in event && event.key === 'Tab' && event.shiftKey) {
      closeParentOnTab?.(event);
    }
  }

  return { actionsRef, closeOnTab, changeMenuOpen };
}
