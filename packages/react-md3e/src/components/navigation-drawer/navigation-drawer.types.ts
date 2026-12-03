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

/** Configuration only; live selection and uncontrolled modal state retain their existing owners. */
export interface NavigationDrawerOwnerState
  extends NavigationSelectionProps, NavigationLayoutProps, NavigationModalOptions {
  readonly children?: ReactNode;
  readonly variant: 'standard' | 'modal';
}

export type NavigationDrawerSlots = NavigationSlots;
export type NavigationDrawerSlotProps = NavigationSlotProps<NavigationDrawerOwnerState>;
export type NavigationDrawerRootSlotProps = NavigationRootSlotProps;
export type NavigationDrawerPaperSlotProps = NavigationPaperSlotProps;

export type NavigationDrawerProps = NavigationSelectionProps &
  NavigationLayoutProps &
  ({ readonly variant: 'standard' } | (NavigationModalOptions & { readonly variant?: 'modal' })) & {
    readonly children?: ReactNode;
    readonly slots?: NavigationDrawerSlots;
    /** Every variant requires a named navigation landmark in the actual root slot. */
    readonly slotProps: NavigationDrawerSlotProps;
  };
export type { SheetCloseReason as NavigationDrawerCloseReason } from '../sheet/sheet.types';
