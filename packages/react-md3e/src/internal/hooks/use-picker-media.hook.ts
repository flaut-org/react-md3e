'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { defaultBreakpoints } from '../breakpoints';

// Behavioral capability queries, not theme layout observers. SSR always starts with modal behavior.
const desktopQuery = `(pointer: fine) and (hover: hover) and (min-width: ${defaultBreakpoints.sm}px) and (min-height: 480px)`;
const compactQuery = `(width < ${defaultBreakpoints.sm}px), (height < 480px)`;
const serverSnapshot = () => '0/0/1/1/1';

export function usePickerMedia(panels = 1, actions = false, calendarWidth = 360) {
  // Calendar's optional eighth column adds 48px. Dialog gutters follow its existing default-scale CSS.
  // These are behavioral fit checks, not theme/style observers.
  const media = useMemo(
    () => [
      desktopQuery,
      compactQuery,
      `(width >= ${panels * calendarWidth + 16}px) and (height >= ${416 + (actions ? 62 : 0) + 16}px)`,
      `(width >= ${calendarWidth}px) and (height >= 598px)`,
      `(width >= ${calendarWidth + 48}px) and (height >= calc(598px + 2 * clamp(24px, calc(24px + 100vi - ${defaultBreakpoints.sm}px), 56px)))`,
    ],
    [panels, actions, calendarWidth],
  );
  const subscribe = useCallback(
    (callback: () => void) => {
      const matches = media.map((query) => window.matchMedia(query));

      matches.forEach((query) => query.addEventListener('change', callback));

      return () => matches.forEach((query) => query.removeEventListener('change', callback));
    },
    [media],
  );
  const snapshot = useCallback(
    () => media.map((query) => (window.matchMedia(query).matches ? '1' : '0')).join('/'),
    [media],
  );
  const value = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [desktop, compact, dockFits, modalCalendar, modalGutters] = value.split('/').map((match) => match === '1');

  return { desktop, compact, dockFits, modalCalendar, modalGutters };
}
