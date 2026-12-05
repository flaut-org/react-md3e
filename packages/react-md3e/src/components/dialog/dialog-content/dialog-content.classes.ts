/** Stable semantic classes. See docs/slots/dialog-content.md. */
export const dialogContentClasses = {
  root: 'md3e-DialogContent-root',
  dividers: 'md3e-DialogContent-dividers',
} as const;

export type DialogContentClassKey = keyof typeof dialogContentClasses;
