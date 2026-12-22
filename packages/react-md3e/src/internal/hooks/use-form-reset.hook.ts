'use client';

import { useLayoutEffect, useRef } from 'react';

/** Follow native form ownership, including controls associated through the form attribute. */
export function useFormReset(
  getInput: () => HTMLInputElement | HTMLTextAreaElement | null | undefined,
  reset: () => void,
) {
  const resetRef = useRef(reset);

  useLayoutEffect(() => {
    resetRef.current = reset;

    const owner = getInput()?.form;

    if (!owner) {
      return undefined;
    }

    const handleReset = (event: Event) => {
      // Browser-dispatched events can flush microtasks between listeners. Wait for cancellation
      // and native default restoration, then use the latest committed controlled props.
      setTimeout(() => {
        if (!event.defaultPrevented && getInput()?.form === owner) {
          resetRef.current();
        }
      }, 0);
    };

    owner.addEventListener('reset', handleReset);

    return () => owner.removeEventListener('reset', handleReset);
  });
}
