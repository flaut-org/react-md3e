/** Stable semantic classes. See docs/slots/popover.md. */
export const popoverClasses = {
  root: 'md3e-Popover-root',
  paper: 'md3e-Popover-paper',
  backdrop: 'md3e-Popover-backdrop',
  positioner: 'md3e-Popover-positioner',
  dismiss: 'md3e-Popover-dismiss',
  matchAnchorWidth: 'md3e-Popover-matchAnchorWidth',
  noPadding: 'md3e-Popover-noPadding',
} as const;

export type PopoverClassKey = keyof typeof popoverClasses;
