import type { SheetOwnerState, SheetProps, SheetSlotProps, SheetSlots } from '../sheet/sheet.types';

export type { SheetCloseReason as BottomSheetCloseReason } from '../sheet/sheet.types';
export type BottomSheetOwnerState = SheetOwnerState;
export type BottomSheetSlots = SheetSlots;
export type BottomSheetSlotProps = SheetSlotProps;
export type BottomSheetProps = SheetProps & { readonly showDragHandle?: boolean };
