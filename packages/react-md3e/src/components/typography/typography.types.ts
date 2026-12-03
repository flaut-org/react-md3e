import type { ElementType, ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { ColorRole, TypeScaleRole } from '../../theme/theme.types';

export type TypographyVariant = TypeScaleRole | 'inherit';
export type TypographyColor = ColorRole | 'inherit';
export type TypographyAlign = 'inherit' | 'left' | 'center' | 'right' | 'justify' | 'start' | 'end';
interface TypographyElements<C extends ElementType> {
  readonly root: C;
}

export interface TypographyOwnerState {
  readonly component: ElementType;
  readonly variant: TypographyVariant;
  readonly emphasized: boolean;
  readonly color: TypographyColor;
  readonly align: TypographyAlign;
  readonly noWrap: boolean;
}

export type TypographySlots<C extends ElementType = 'span'> = Slots<TypographyElements<C>>;
export type TypographySlotProps<C extends ElementType = 'span'> = SlotPropsMap<
  TypographyElements<C>,
  TypographyOwnerState
>;

interface TypographyOwnProps<C extends ElementType> {
  readonly component?: C | undefined;
  readonly variant?: TypographyVariant;
  readonly emphasized?: boolean;
  readonly color?: TypographyColor;
  readonly align?: TypographyAlign;
  readonly noWrap?: boolean;
  readonly children?: ReactNode;
  /** A replacement root forwarding native props, children and ref. Takes precedence over component. */
  readonly slots?: TypographySlots<C>;
}

/** Required custom-component props remain required inside their native slot. */
type TypographyRootProps<C extends ElementType> =
  Record<never, never> extends SlotProps<C>
    ? { readonly slotProps?: TypographySlotProps<C> }
    : { readonly slotProps: Required<TypographySlotProps<C>> };

export type TypographyProps<C extends ElementType = 'span'> = TypographyOwnProps<C> & TypographyRootProps<C>;
