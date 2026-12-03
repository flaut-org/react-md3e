import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { FabAppearance, FabColor } from '../fab/fab.types';

export type ExtendedFabSize = 'small' | 'medium' | 'large';

export interface ExtendedFabOwnerState {
  readonly children: ReactNode;
  readonly startIcon: ReactNode;
  readonly size: ExtendedFabSize;
  readonly color: FabColor;
  readonly lowered: boolean;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly extended: boolean;
  readonly href: string | undefined;
}

interface ExtendedFabSlotElements {
  readonly root: 'button';
  readonly icon: 'span';
  readonly label: 'span';
}

export type ExtendedFabSlots = Slots<ExtendedFabSlotElements>;
export type ExtendedFabRootSlotProps<Element extends 'button' | 'a' = 'button'> = Omit<
  SlotProps<Element>,
  'aria-pressed'
>;

export interface ExtendedFabSlotProps<Element extends 'button' | 'a' = 'button'> {
  readonly root?: SlotPropsValue<ExtendedFabRootSlotProps<Element>, ExtendedFabOwnerState>;
  readonly icon?: SlotPropsValue<SlotProps<'span'>, ExtendedFabOwnerState>;
  readonly label?: SlotPropsValue<SlotProps<'span'>, ExtendedFabOwnerState>;
}

type Content = FabAppearance & {
  readonly size?: ExtendedFabSize;
  readonly children: ReactNode;
  readonly slots?: ExtendedFabSlots;
} & (
    | { readonly extended?: true; readonly startIcon?: ReactNode }
    | { readonly extended: false; readonly startIcon: NonNullable<ReactNode> }
  );

export type ExtendedFabProps = Content & {
  readonly href?: never;
  readonly slotProps?: ExtendedFabSlotProps;
};

export type ExtendedFabLinkProps = Content & {
  readonly href: string;
  readonly slotProps?: ExtendedFabSlotProps<'a'>;
};
