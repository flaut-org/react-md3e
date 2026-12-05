/** Stable semantic classes. See docs/slots/dialog-actions.md. */
export const dialogActionsClasses = {
  root: 'md3e-DialogActions-root',
  stacked: 'md3e-DialogActions-stacked',
} as const;

export type DialogActionsClassKey = keyof typeof dialogActionsClasses;
