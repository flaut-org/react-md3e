'use client';

import type { ElementType, MouseEvent } from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { registerSlotComponent, renderSlotElement } from '../../../internal/slots/render-slot-element';
import type { SlotProps, SlotPropsValue } from '../../../internal/slots/slots.types';
import { Button } from '../../button/button.component';
import { popoverCloseClasses } from './popover-close.classes';
import type { PopoverCloseOwnerState, PopoverCloseProps } from './popover-close.types';

function withClassName<Element extends ElementType>(
  className: string,
  slotProps: SlotPropsValue<SlotProps<Element>, PopoverCloseOwnerState> | undefined,
): SlotPropsValue<SlotProps<Element>, PopoverCloseOwnerState> {
  const defaults = { className } as SlotProps<Element>;

  if (typeof slotProps === 'function') {
    return (state) => mergeSlotProps<Element>(defaults, slotProps(state));
  }

  return mergeSlotProps<Element>(defaults, slotProps);
}

export function PopoverClose<C extends ElementType = 'button'>(props: PopoverCloseProps<C>) {
  const { slots, slotProps, component, href, disabled, loading } = props;
  const root = slots?.root ?? component;
  const link = href !== undefined || root === 'a';
  const nativeButton = !link && (!root || root === 'button' || typeof root !== 'string');

  return (
    <BasePopover.Close
      disabled={disabled || loading}
      nativeButton={nativeButton}
      render={(nativeProps) =>
        renderSlotElement(
          <Button
            {...props}
            disabled={Boolean(disabled || loading)}
            slotProps={{
              root: withClassName<C>(popoverCloseClasses.root, slotProps?.root),
              startIcon: withClassName<'span'>(popoverCloseClasses.startIcon, slotProps?.startIcon),
              endIcon: withClassName<'span'>(popoverCloseClasses.endIcon, slotProps?.endIcon),
              label: withClassName<'span'>(popoverCloseClasses.label, slotProps?.label),
              loadingIndicator: withClassName<'span'>(
                popoverCloseClasses.loadingIndicator,
                slotProps?.loadingIndicator,
              ),
            }}
          />,
          {
            ...nativeProps,
            ...(link ? { role: 'link' } : {}),
            onClick: (event: MouseEvent<HTMLButtonElement>) => {
              if (!event.defaultPrevented) {
                nativeProps.onClick?.(event);
              }
            },
          },
        )
      }
    />
  );
}

registerSlotComponent(PopoverClose, 'root', { selectedFromPressed: true });
