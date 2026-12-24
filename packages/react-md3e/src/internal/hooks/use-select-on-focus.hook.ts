import { useRef } from 'react';
import type { FocusEvent, MouseEvent } from 'react';

type TextInput = HTMLInputElement | HTMLTextAreaElement;

const clickTolerance = 6;

export function useSelectOnFocus(enabled: boolean) {
  const press = useRef<{ x: number; y: number } | null>(null);

  function cancelClickOnDrag(event: MouseEvent<TextInput>) {
    const start = press.current;

    if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > clickTolerance) {
      press.current = null;
    }
  }

  return {
    onMouseDown(event: MouseEvent<TextInput>) {
      press.current =
        enabled && event.button === 0 && !event.defaultPrevented && !event.currentTarget.matches(':focus')
          ? { x: event.clientX, y: event.clientY }
          : null;
    },
    onFocus(event: FocusEvent<TextInput>) {
      // Selecting during mouse focus moves the browser's drag anchor to the start of the text.
      if (enabled && !press.current) {
        event.currentTarget.select();
      }
    },
    onMouseMove: cancelClickOnDrag,
    onMouseUp(event: MouseEvent<TextInput>) {
      cancelClickOnDrag(event);

      const select = enabled && press.current && event.button === 0 && event.currentTarget.matches(':focus');

      press.current = null;

      if (select) {
        event.preventDefault();
        event.currentTarget.select();
      }
    },
    onBlur() {
      press.current = null;
    },
  };
}
