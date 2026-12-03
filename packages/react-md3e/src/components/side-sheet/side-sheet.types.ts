import type { SheetOwnProps, SheetOwnerState, SheetSlotProps, SheetSlots } from '../sheet/sheet.types';

export type { SheetCloseReason as SideSheetCloseReason } from '../sheet/sheet.types';

/** Physical edge is resolved after slot direction; callbacks receive the stable logical anchor. */
export interface SideSheetOwnerState extends Omit<SheetOwnerState, 'edge' | 'showDragHandle'> {
  readonly anchor: 'start' | 'end';
}

export type SideSheetSlots = Omit<SheetSlots, 'dragHandle' | 'dragHandleIndicator'>;
export type SideSheetSlotProps = Omit<SheetSlotProps<SideSheetOwnerState>, 'dragHandle' | 'dragHandleIndicator'>;
export type SideSheetProps = SheetOwnProps & {
  readonly anchor?: 'start' | 'end';
  readonly slots?: SideSheetSlots;
  readonly slotProps: SideSheetSlotProps;
};
