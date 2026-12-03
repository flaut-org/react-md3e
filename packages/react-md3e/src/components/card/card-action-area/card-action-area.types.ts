import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';

interface CardActionAreaElements<Root extends 'button' | 'a'> {
  readonly root: Root;
  readonly ripple: 'span';
}

export interface CardActionAreaOwnerState {
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly href: string | undefined;
}

export type CardActionAreaSlots = Slots<CardActionAreaElements<'button'>>;
export type CardActionAreaSlotProps<Root extends 'button' | 'a' = 'button'> = SlotPropsMap<
  CardActionAreaElements<Root>,
  CardActionAreaOwnerState
>;

interface CardActionAreaOwnProps {
  readonly children?: ReactNode;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
  readonly slots?: CardActionAreaSlots;
}

export type CardActionAreaProps = CardActionAreaOwnProps &
  (
    | { readonly href?: undefined; readonly slotProps?: CardActionAreaSlotProps }
    | { readonly href: string; readonly slotProps?: CardActionAreaSlotProps<'a'> }
  );
