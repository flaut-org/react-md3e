import { useCallback, useState } from 'react';

/** Read explicit HTML direction without computing theme styles. */
export function useInheritedDirection(dir?: string) {
  const [direction, setDirection] = useState(dir ?? 'ltr');
  const anchorRef = useCallback(
    (anchor: HTMLSpanElement | null) => {
      if (!anchor) {
        return undefined;
      }

      if (dir !== undefined) {
        setDirection(dir);

        return undefined;
      }

      const update = () => setDirection(anchor.matches(':dir(rtl)') ? 'rtl' : 'ltr');
      const observer = new MutationObserver(update);

      for (let ancestor = anchor.parentElement; ancestor; ancestor = ancestor.parentElement) {
        observer.observe(ancestor, { attributeFilter: ['dir'] });
      }

      update();

      return () => observer.disconnect();
    },
    [dir],
  );

  return { anchorRef, direction };
}
