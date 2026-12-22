'use client';

import { useEffect, useRef } from 'react';

/** Controlled dismissal timing, independent of Toast's animation and announcement lifecycle. */
export function useSnackbarTimer(
  open: boolean,
  duration: number | null,
  ignoreWindowBlur: boolean,
  onTimeout: () => void,
) {
  const callback = useRef(onTimeout);
  const pauseReasons = useRef(new Set<string>());
  const controls = useRef<{ pause: (reason: string) => void; resume: (reason: string) => void }>({
    pause: () => {},
    resume: () => {},
  });

  useEffect(() => {
    callback.current = onTimeout;
  }, [onTimeout]);
  useEffect(() => {
    const paused = pauseReasons.current;

    if (open) {
      let remaining = duration;
      let started = 0;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const start = () => {
        if (remaining !== null && paused.size === 0 && timer === undefined) {
          started = performance.now();
          timer = setTimeout(
            () => {
              timer = undefined;
              remaining = null;
              callback.current();
            },
            Math.max(0, remaining),
          );
        }
      };
      const pause = (reason: string) => {
        paused.add(reason);

        if (timer !== undefined && remaining !== null) {
          clearTimeout(timer);
          timer = undefined;
          remaining = Math.max(0, remaining - (performance.now() - started));
        }
      };
      const resume = (reason: string) => {
        paused.delete(reason);
        start();
      };

      controls.current = { pause, resume };
      start();

      return () => {
        clearTimeout(timer);
        controls.current = { pause: () => {}, resume: () => {} };
      };
    }

    paused.clear();

    return undefined;
  }, [open, duration]);
  useEffect(() => {
    if (!open || ignoreWindowBlur) {
      controls.current.resume('window');

      return undefined;
    }

    const blur = () => controls.current.pause('window');
    const focus = () => controls.current.resume('window');

    if (!document.hasFocus()) {
      blur();
    }

    window.addEventListener('blur', blur);
    window.addEventListener('focus', focus);

    return () => {
      window.removeEventListener('blur', blur);
      window.removeEventListener('focus', focus);
    };
  }, [open, ignoreWindowBlur]);

  return {
    pause: (reason: string) => controls.current.pause(reason),
    resume: (reason: string) => controls.current.resume(reason),
  };
}
