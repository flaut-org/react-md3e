import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../../internal/slots/slots.types';

interface DialogContentTextSlotElements {
  readonly root: 'p';
}

export interface DialogContentTextOwnerState {
  readonly children: ReactNode;
}

export type DialogContentTextSlots = Slots<DialogContentTextSlotElements>;
export type DialogContentTextSlotProps = SlotPropsMap<DialogContentTextSlotElements, DialogContentTextOwnerState>;

export interface DialogContentTextProps {
  readonly children?: ReactNode;
  readonly slots?: DialogContentTextSlots;
  readonly slotProps?: DialogContentTextSlotProps;
}
