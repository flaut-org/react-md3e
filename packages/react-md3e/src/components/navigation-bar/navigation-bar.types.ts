import type { ReactNode } from 'react';
import type { SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type {
  NavigationElements,
  NavigationRootSlotProps,
  NavigationSelectionProps,
} from '../navigation/navigation.types';

type NavigationBarElements = Pick<NavigationElements, 'root' | 'items'>;

export type NavigationBarSlots = Slots<NavigationBarElements>;
export type NavigationBarRootSlotProps = NavigationRootSlotProps;

/** Configuration only; live uncontrolled selection remains inside the private selection owner. */
export interface NavigationBarOwnerState extends Omit<NavigationBarProps, 'slots' | 'slotProps'> {
  readonly variant: 'flexible' | 'baseline';
  readonly iconPosition: 'top' | 'start' | 'auto';
  readonly position: 'static' | 'fixed' | 'sticky';
}

export type NavigationBarSlotProps = Omit<SlotPropsMap<NavigationBarElements, NavigationBarOwnerState>, 'root'> & {
  readonly root: SlotPropsValue<NavigationBarRootSlotProps, NavigationBarOwnerState>;
};

export interface NavigationBarProps extends NavigationSelectionProps {
  readonly children?: ReactNode;
  readonly variant?: 'flexible' | 'baseline';
  /** Auto changes to inline items at the compiled sm breakpoint (600px by default). */
  readonly iconPosition?: 'top' | 'start' | 'auto';
  readonly position?: 'static' | 'fixed' | 'sticky';
  readonly slots?: NavigationBarSlots;
  /** A nonempty accessible landmark name is required on the actual root. */
  readonly slotProps: NavigationBarSlotProps;
}
