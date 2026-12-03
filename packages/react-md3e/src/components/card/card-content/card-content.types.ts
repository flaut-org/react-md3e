import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';

interface CardContentElements {
  readonly root: 'div';
}

export interface CardContentOwnerState {
  readonly children?: ReactNode;
}

export type CardContentSlots = Slots<CardContentElements>;
export type CardContentSlotProps = SlotPropsMap<CardContentElements, CardContentOwnerState>;

export interface CardContentProps {
  readonly children?: ReactNode;
  readonly slots?: CardContentSlots;
  readonly slotProps?: CardContentSlotProps;
}
