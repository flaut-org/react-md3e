import type { ComponentPropsWithRef, MouseEvent } from 'react';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { IconButton } from '../../icon-button/icon-button.component';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, renderSlotElement } from '../../../internal/slots/render-slot-element';
import type { SheetClassNames, SheetResolvedSlotProps, SheetSlots } from '../sheet.types';
import { sheetClose } from '../sheet.styles';

/** Keep the consumer click and standard preventDefault contract outside Base UI's private event API. */
export function renderSheetCloseButton(
  slots: SheetSlots | undefined,
  slotProps: SheetResolvedSlotProps,
  closeText: string,
  classNames?: Pick<SheetClassNames, 'closeButton' | 'closeIcon'>,
) {
  const closeProps = mergeSlotProps<'button'>(
    { className: `${sheetClose} ${classNames?.closeButton ?? ''}`, type: 'button' },
    slotProps.closeButton,
  );
  const { 'aria-labelledby': labelledBy, ...unlabelledProps } = closeProps;
  const namedProps = {
    ...unlabelledProps,
    'type': 'button' as const,
    'aria-label': closeProps['aria-label'] ?? closeText,
    ...(labelledBy === undefined ? {} : { 'aria-labelledby': labelledBy }),
  };
  const icon = createSlotElement(
    slots?.closeIcon ?? 'svg',
    {
      ...mergeSlotProps<'svg'>({ className: classNames?.closeIcon }, slotProps.closeIcon),
      'viewBox': '0 0 24 24',
      'focusable': false,
      'aria-hidden': true,
      'tabIndex': slotProps.closeIcon?.tabIndex === undefined && !slots?.closeIcon ? undefined : -1,
    },
    <path d="m6 6 12 12M6 18 18 6" fill="none" stroke="currentColor" strokeWidth="2" />,
  );
  const button = (
    <IconButton
      variant="standard"
      disabled={closeProps.disabled ?? false}
      slots={slots?.closeButton ? { root: slots.closeButton } : {}}
      slotProps={{ root: namedProps }}
    >
      {icon}
    </IconButton>
  );

  return (
    <BaseDrawer.Close
      disabled={closeProps.disabled}
      render={(primitiveProps: ComponentPropsWithRef<'button'>) =>
        renderSlotElement(button, {
          ...primitiveProps,
          onClick: (event: MouseEvent<HTMLButtonElement>) => {
            if (!event.defaultPrevented) {
              primitiveProps.onClick?.(event);
            }
          },
        })
      }
    />
  );
}
