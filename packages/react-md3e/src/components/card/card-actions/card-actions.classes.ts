/** Stable semantic classes. See docs/slots/card-actions.md. */
export const cardActionsClasses = {
  root: 'md3e-CardActions-root',
  disableSpacing: 'md3e-CardActions-disableSpacing',
} as const;

export type CardActionsClassKey = keyof typeof cardActionsClasses;
