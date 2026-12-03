import type { ComponentPropsWithRef } from 'react';
import { renderSlotElement } from '../../../internal/slots/render-slot-element';
import { IconButton } from '../../icon-button/icon-button.component';

/** Keep the existing IconButton appearance while accepting the clear slot's native button contract. */
export function DateEntryClearButton({ children, ...props }: ComponentPropsWithRef<'button'>) {
  return renderSlotElement(
    <IconButton variant="standard" slotProps={{ root: { 'aria-label': props['aria-label'] ?? '' } }}>
      {children}
    </IconButton>,
    props,
  );
}
