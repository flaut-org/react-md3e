import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';

interface DialogContentElements {
  readonly root: 'div';
}

export interface DialogContentOwnerState {
  readonly children?: ReactNode;
  readonly dividers: boolean;
}

export type DialogContentSlots = Slots<DialogContentElements>;
export type DialogContentSlotProps = SlotPropsMap<DialogContentElements, DialogContentOwnerState>;

export interface DialogContentProps {
  readonly children?: ReactNode;
  readonly dividers?: boolean;
  readonly slots?: DialogContentSlots;
  readonly slotProps?: DialogContentSlotProps;
}
