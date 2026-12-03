import type { FocusEvent, KeyboardEvent } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import type { SlotProps } from '../../../internal/slots/slots.types';
import type { ToolbarOrientation } from '../toolbar.types';
import { navigateToolbar } from './toolbar-focus';

interface ToolbarBehaviorOptions {
  readonly expanded: boolean;
  readonly isHidden: boolean;
  readonly keyboardNavigation: boolean;
  readonly orientation: ToolbarOrientation;
  readonly loopFocus: boolean;
  readonly onFocusCapture: (event: FocusEvent<HTMLDivElement>) => void;
}

/** Keep native handlers/refs composed before the interaction primitive attaches its own lifecycle. */
export function mergeToolbarBehaviorProps(nativeProps: SlotProps<'div'>, options: ToolbarBehaviorOptions) {
  const attributes = mergeSlotProps<'div'>(
    {
      onFocusCapture: options.onFocusCapture,
      ...(options.keyboardNavigation
        ? {
            onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
              const primitiveEvent = event as KeyboardEvent<HTMLDivElement> & {
                readonly preventBaseUIHandler?: () => void;
              };

              // Our DOM adapter supports arbitrary authored controls, including nested editing widgets.
              primitiveEvent.preventBaseUIHandler?.();

              if (!event.defaultPrevented) {
                navigateToolbar(event.currentTarget, event.nativeEvent, options.orientation, options.loopFocus);
              }
            },
          }
        : {}),
    },
    nativeProps,
  );

  return {
    ...attributes,
    'data-expanded': options.expanded,
    'data-hidden': options.isHidden,
    'tabIndex': -1,
  };
}
