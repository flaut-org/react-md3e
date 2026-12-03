import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type DividerVariant = 'fullWidth' | 'inset' | 'middle';

interface DividerElements {
  readonly root: 'hr';
}

export interface DividerOwnerState {
  readonly orientation: 'horizontal' | 'vertical';
  readonly variant: DividerVariant;
  readonly flexItem: boolean;
  readonly decorative: boolean;
}

export type DividerSlots = Slots<DividerElements>;
export type DividerSlotProps = SlotPropsMap<DividerElements, DividerOwnerState>;

export interface DividerProps {
  readonly orientation?: 'horizontal' | 'vertical';
  readonly variant?: DividerVariant;
  readonly flexItem?: boolean;
  readonly decorative?: boolean;
  /** Replacement root forwarding native hr props and ref. */
  readonly slots?: DividerSlots;
  /** Native root attributes, styles, events and ref; callbacks receive resolved own props. */
  readonly slotProps?: DividerSlotProps;
}
