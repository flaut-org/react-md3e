import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

/** `small` is the legacy 40px FAB; new designs should use regular, medium or large. */
export type FabSize = 'small' | 'regular' | 'medium' | 'large';
export type FabColor =
  'primaryContainer' | 'secondaryContainer' | 'tertiaryContainer' | 'primary' | 'secondary' | 'tertiary' | 'surface';

export interface FabAppearance {
  readonly color?: FabColor;
  readonly lowered?: boolean;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
}

type AccessibleName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };

export interface FabOwnerState {
  readonly children: ReactNode;
  readonly size: FabSize;
  readonly color: FabColor;
  readonly lowered: boolean;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly href: string | undefined;
}

interface FabSlotElements {
  readonly root: 'button';
  readonly icon: 'span';
}

export type FabSlots = Slots<FabSlotElements>;
export type FabRootSlotProps<Element extends 'button' | 'a' = 'button'> = Omit<SlotProps<Element>, 'aria-pressed'> &
  AccessibleName;

export interface FabSlotProps<Element extends 'button' | 'a' = 'button'> {
  readonly root: SlotPropsValue<FabRootSlotProps<Element>, FabOwnerState>;
  readonly icon?: SlotPropsValue<SlotProps<'span'>, FabOwnerState>;
}

interface FabContent extends FabAppearance {
  readonly size?: FabSize;
  readonly children: ReactNode;
  readonly slots?: FabSlots;
}

export type FabProps = FabContent & {
  readonly href?: never;
  readonly slotProps: FabSlotProps;
};

export type FabLinkProps = FabContent & {
  readonly href: string;
  readonly slotProps: FabSlotProps<'a'>;
};
