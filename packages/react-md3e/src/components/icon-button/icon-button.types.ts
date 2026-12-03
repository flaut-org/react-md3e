import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type IconButtonVariant = 'filled' | 'tonal' | 'outlined' | 'standard';
export type IconButtonSize = 'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge';
export type IconButtonShape = 'round' | 'square';
export type IconButtonWidth = 'narrow' | 'default' | 'wide';

type AccessibleName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };

export interface IconButtonOwnerState {
  readonly variant: IconButtonVariant;
  readonly size: IconButtonSize;
  readonly shape: IconButtonShape;
  readonly width: IconButtonWidth;
  readonly selected: boolean | undefined;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
}

interface IconButtonSlotElements {
  readonly root: 'button';
}

export type IconButtonSlots = Slots<IconButtonSlotElements>;
export type IconButtonRootSlotProps = SlotProps<'button'> & AccessibleName;

export interface IconButtonSlotProps {
  /** The icon-only action must be named on its interactive root. */
  readonly root: SlotPropsValue<IconButtonRootSlotProps, IconButtonOwnerState>;
}

export interface IconButtonProps {
  readonly children: ReactNode;
  readonly variant?: IconButtonVariant;
  readonly size?: IconButtonSize;
  readonly shape?: IconButtonShape;
  readonly width?: IconButtonWidth;
  readonly selected?: boolean;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
  readonly slots?: IconButtonSlots;
  readonly slotProps: IconButtonSlotProps;
}
