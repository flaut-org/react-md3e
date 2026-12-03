import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';

interface DialogActionsElements {
  readonly root: 'div';
}

export interface DialogActionsOwnerState {
  readonly children?: ReactNode;
  readonly stacked: boolean;
}

export type DialogActionsSlots = Slots<DialogActionsElements>;
export type DialogActionsSlotProps = SlotPropsMap<DialogActionsElements, DialogActionsOwnerState>;

export interface DialogActionsProps {
  readonly children?: ReactNode;
  /** Visually place the last (confirming) action above dismissive actions. */
  readonly stacked?: boolean;
  readonly slots?: DialogActionsSlots;
  readonly slotProps?: DialogActionsSlotProps;
}
