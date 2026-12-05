/** Stable semantic classes. See docs/slots/bottom-sheet.md. */
export const bottomSheetClasses = {
  root: 'md3e-BottomSheet-root',
  docked: 'md3e-BottomSheet-docked',
  portal: 'md3e-BottomSheet-portal',
  backdrop: 'md3e-BottomSheet-backdrop',
  viewport: 'md3e-BottomSheet-viewport',
  paper: 'md3e-BottomSheet-paper',
  dragHandle: 'md3e-BottomSheet-dragHandle',
  dragHandleIndicator: 'md3e-BottomSheet-dragHandleIndicator',
  header: 'md3e-BottomSheet-header',
  headerContent: 'md3e-BottomSheet-headerContent',
  closeButton: 'md3e-BottomSheet-closeButton',
  closeIcon: 'md3e-BottomSheet-closeIcon',
  content: 'md3e-BottomSheet-content',
  actions: 'md3e-BottomSheet-actions',
  trigger: 'md3e-BottomSheet-trigger',
  modal: 'md3e-BottomSheet-modal',
  standard: 'md3e-BottomSheet-standard',
} as const;

export type BottomSheetClassKey = keyof typeof bottomSheetClasses;
