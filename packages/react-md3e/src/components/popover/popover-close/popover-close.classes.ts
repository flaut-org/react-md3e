/** Stable semantic classes. See docs/slots/popover-close.md. */
export const popoverCloseClasses = {
  root: 'md3e-PopoverClose-root',
  startIcon: 'md3e-PopoverClose-startIcon',
  endIcon: 'md3e-PopoverClose-endIcon',
  label: 'md3e-PopoverClose-label',
  loadingIndicator: 'md3e-PopoverClose-loadingIndicator',
} as const;

export type PopoverCloseClassKey = keyof typeof popoverCloseClasses;
