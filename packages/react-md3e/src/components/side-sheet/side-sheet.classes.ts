/** Stable semantic classes. See docs/slots/side-sheet.md. */
export const sideSheetClasses = {
  root: 'md3e-SideSheet-root',
  docked: 'md3e-SideSheet-docked',
  portal: 'md3e-SideSheet-portal',
  backdrop: 'md3e-SideSheet-backdrop',
  viewport: 'md3e-SideSheet-viewport',
  paper: 'md3e-SideSheet-paper',
  header: 'md3e-SideSheet-header',
  headerContent: 'md3e-SideSheet-headerContent',
  closeButton: 'md3e-SideSheet-closeButton',
  closeIcon: 'md3e-SideSheet-closeIcon',
  content: 'md3e-SideSheet-content',
  actions: 'md3e-SideSheet-actions',
  trigger: 'md3e-SideSheet-trigger',
  modal: 'md3e-SideSheet-modal',
  standard: 'md3e-SideSheet-standard',
  left: 'md3e-SideSheet-left',
  right: 'md3e-SideSheet-right',
} as const;

export type SideSheetClassKey = keyof typeof sideSheetClasses;
