import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';

interface DialogTitleSlotElements {
  readonly root: 'h2';
  readonly icon: 'span';
}

export interface DialogTitleOwnerState {
  readonly children: ReactNode;
  readonly icon: ReactNode;
  readonly hasIcon: boolean;
}

export type DialogTitleSlots = Slots<DialogTitleSlotElements>;
export type DialogTitleSlotProps = SlotPropsMap<DialogTitleSlotElements, DialogTitleOwnerState>;

export interface DialogTitleProps {
  readonly children?: ReactNode;
  readonly icon?: ReactNode;
  readonly slots?: DialogTitleSlots;
  readonly slotProps?: DialogTitleSlotProps;
}
