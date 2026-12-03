import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';

interface CardActionsElements {
  readonly root: 'div';
}

export interface CardActionsOwnerState {
  readonly children?: ReactNode;
  readonly disableSpacing: boolean;
}

export type CardActionsSlots = Slots<CardActionsElements>;
export type CardActionsSlotProps = SlotPropsMap<CardActionsElements, CardActionsOwnerState>;

export interface CardActionsProps {
  readonly children?: ReactNode;
  readonly disableSpacing?: boolean;
  readonly slots?: CardActionsSlots;
  readonly slotProps?: CardActionsSlotProps;
}
