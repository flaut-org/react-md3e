'use client';

import type { ElementType, MouseEvent } from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { registerSlotComponent, renderSlotElement } from '../../../internal/slots/render-slot-element';
import { Button } from '../../button/button.component';
import type { PopoverCloseProps } from './popover-close.types';

export function PopoverClose<C extends ElementType = 'button'>(props: PopoverCloseProps<C>) {
  const { slots, component, href, disabled, loading } = props;
  const root = slots?.root ?? component;
  const link = href !== undefined || root === 'a';
  const nativeButton = !link && (!root || root === 'button' || typeof root !== 'string');

  return (
    <BasePopover.Close
      disabled={disabled || loading}
      nativeButton={nativeButton}
      render={(nativeProps) =>
        renderSlotElement(<Button {...props} />, {
          ...nativeProps,
          ...(link ? { role: 'link' } : {}),
          onClick: (event: MouseEvent<HTMLButtonElement>) => {
            if (!event.defaultPrevented) {
              nativeProps.onClick?.(event);
            }
          },
        })
      }
    />
  );
}

registerSlotComponent(PopoverClose, 'root', { selectedFromPressed: true });
