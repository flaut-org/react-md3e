'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { HTMLAttributes, RefObject } from 'react';

interface DragGesture {
  readonly pointerId: number;
  readonly target: HTMLElement;
  readonly x: number;
  readonly y: number;
  readonly start: number;
  readonly direction: number;
  offset: number;
  phase: 'pressed' | 'dragging' | 'canceled';
}

function clearDragOffset(target: HTMLElement) {
  target.style.removeProperty('--_switch-drag-offset');
  target.removeAttribute('data-dragging');
}

/** Direct manipulation sets only a geometry variable; Base UI still owns checked state and events. */
export function useSwitchDrag(inputRef: RefObject<HTMLInputElement | null>, disabled: boolean) {
  const gesture = useRef<DragGesture | null>(null);
  const suppressClick = useRef(false);
  const reset = useCallback(() => {
    const { current } = gesture;

    gesture.current = null;

    if (current) {
      clearDragOffset(current.target);

      if (current.target.hasPointerCapture(current.pointerId)) {
        current.target.releasePointerCapture(current.pointerId);
      }
    }
  }, []);

  useEffect(() => {
    if (disabled) {
      reset();
      suppressClick.current = false;
    }

    return reset;
  }, [disabled, reset]);

  const handlers: HTMLAttributes<HTMLElement> = {
    onPointerDown(event) {
      if (!disabled && !event.defaultPrevented && event.isPrimary && event.button === 0) {
        reset();
        suppressClick.current = false;

        const start = inputRef.current?.checked ? 20 : 0;

        gesture.current = {
          pointerId: event.pointerId,
          target: event.currentTarget,
          x: event.clientX,
          y: event.clientY,
          start,
          direction: getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1,
          offset: start,
          phase: 'pressed',
        };
      }
    },
    onPointerMove(event) {
      const { current } = gesture;

      if (current?.pointerId === event.pointerId && current.phase !== 'canceled') {
        const dx = event.clientX - current.x;
        const dy = event.clientY - current.y;
        const blocked =
          disabled || current.target.hasAttribute('data-disabled') || current.target.hasAttribute('data-readonly');

        if (
          blocked ||
          event.defaultPrevented ||
          (current.phase === 'pressed' && Math.abs(dy) > Math.max(3, Math.abs(dx)))
        ) {
          reset();

          return;
        }

        if (current.phase === 'pressed' && Math.abs(dx) > 3) {
          current.phase = 'dragging';
          current.target.dataset.dragging = '';
          current.target.setPointerCapture(event.pointerId);
          current.target.focus({ preventScroll: true });
        }

        if (current.phase === 'dragging') {
          event.preventDefault();
          current.offset = Math.min(20, Math.max(0, current.start + dx * current.direction));
          current.target.style.setProperty('--_switch-drag-offset', `${current.offset}px`);
        }
      }
    },
    onPointerUp(event) {
      const { current } = gesture;

      if (current?.pointerId === event.pointerId) {
        const input = inputRef.current;
        const nextChecked = current.offset >= 10;
        const canCommit =
          current.phase === 'dragging' &&
          !disabled &&
          !event.defaultPrevented &&
          input &&
          !input.matches(':disabled') &&
          !current.target.hasAttribute('data-readonly');

        if (current.phase !== 'pressed') {
          suppressClick.current = true;

          if (canCommit && input.checked !== nextChecked) {
            input.click();
          }
        }

        reset();
      }
    },
    onClickCapture(event) {
      if (suppressClick.current) {
        suppressClick.current = false;

        if (event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
        }
      }
    },
    onPointerCancel(event) {
      if (gesture.current?.pointerId === event.pointerId) {
        suppressClick.current = false;
        reset();
      }
    },
    onPointerLeave() {
      if (gesture.current?.phase === 'pressed') {
        reset();
      }
    },
    onLostPointerCapture: reset,
    onBlur() {
      const { current } = gesture;

      if (current?.phase === 'pressed') {
        reset();
      } else if (current?.phase === 'dragging') {
        current.phase = 'canceled';
        clearDragOffset(current.target);
      }
    },
  };

  return handlers;
}
