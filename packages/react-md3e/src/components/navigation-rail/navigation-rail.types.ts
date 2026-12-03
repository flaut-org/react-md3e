import type { ReactNode } from 'react';
import type {
  NavigationLayoutProps,
  NavigationModalOptions,
  NavigationPaperSlotProps,
  NavigationRootSlotProps,
  NavigationSelectionProps,
  NavigationSlotProps,
  NavigationSlots,
} from '../navigation/navigation.types';

interface StandardRail {
  readonly variant?: 'standard';
  readonly expanded?: boolean;
  readonly hideWhenCollapsed?: boolean;
  readonly appearance?: 'expressive' | 'baseline';
}
type ModalRail = NavigationModalOptions & {
  readonly variant: 'modal';
  readonly expanded?: never;
  readonly hideWhenCollapsed?: never;
  readonly appearance?: 'expressive';
};

/** Configuration only; live selection and uncontrolled modal state retain their existing owners. */
export interface NavigationRailOwnerState
  extends NavigationSelectionProps, NavigationLayoutProps, NavigationModalOptions {
  readonly children?: ReactNode;
  readonly variant: 'standard' | 'modal';
  readonly expanded: boolean;
  readonly hideWhenCollapsed: boolean;
  readonly appearance: 'expressive' | 'baseline';
  readonly alignment: 'start' | 'center' | 'end';
  readonly indicator: 'content' | 'fullWidth';
}

export type NavigationRailSlots = NavigationSlots;
export type NavigationRailSlotProps = NavigationSlotProps<NavigationRailOwnerState>;
export type NavigationRailRootSlotProps = NavigationRootSlotProps;
export type NavigationRailPaperSlotProps = NavigationPaperSlotProps;

export type NavigationRailProps = NavigationSelectionProps &
  NavigationLayoutProps &
  (StandardRail | ModalRail) & {
    readonly children?: ReactNode;
    readonly alignment?: 'start' | 'center' | 'end';
    readonly indicator?: 'content' | 'fullWidth';
    readonly slots?: NavigationRailSlots;
    /** Every variant requires a named navigation landmark in the root slot. */
    readonly slotProps: NavigationRailSlotProps;
  };
export type { SheetCloseReason as NavigationRailCloseReason } from '../sheet/sheet.types';
