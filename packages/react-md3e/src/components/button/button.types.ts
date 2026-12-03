import type { ElementType, ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text' | 'elevated';
export type ButtonSize = 'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge';
export type ButtonShape = 'round' | 'square';

export interface ButtonOwnerState {
  readonly variant: ButtonVariant;
  readonly size: ButtonSize;
  readonly shape: ButtonShape;
  readonly disabled: boolean;
  readonly loading: boolean;
  readonly fullWidth: boolean;
  readonly disableRipple: boolean;
  readonly selected: boolean | undefined;
}

interface ButtonSlotElements<C extends ElementType> {
  readonly root: C;
  readonly startIcon: 'span';
  readonly endIcon: 'span';
  readonly label: 'span';
  readonly loadingIndicator: 'span';
}

export type ButtonSlots<C extends ElementType = 'button'> = Slots<ButtonSlotElements<C>>;
export type ButtonSlotProps<C extends ElementType = 'button'> = SlotPropsMap<ButtonSlotElements<C>, ButtonOwnerState>;
type Appearance = {
  readonly size?: ButtonSize;
  readonly shape?: ButtonShape;
  readonly startIcon?: ReactNode;
  readonly endIcon?: ReactNode;
  readonly disableRipple?: boolean;
  readonly loading?: boolean;
  readonly loadingIndicator?: ReactNode;
  readonly fullWidth?: boolean;
  readonly disabled?: boolean;
} & (
  | { readonly variant?: Exclude<ButtonVariant, 'text'>; readonly selected?: boolean }
  | { readonly variant: 'text'; readonly selected?: never }
);
export type ButtonProps<C extends ElementType = 'button'> = Appearance & {
  readonly children?: ReactNode;
  readonly component?: C;
  /** A navigation destination uses an anchor root unless a component is supplied. */
  readonly href?: string;
  readonly slots?: ButtonSlots<C>;
  readonly slotProps?: ButtonSlotProps<C>;
};
export type ButtonLinkProps = Omit<ButtonProps<'a'>, 'href' | 'component'> & {
  readonly href: string;
  readonly component?: 'a';
};
