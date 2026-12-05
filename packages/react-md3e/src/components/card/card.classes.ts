/** Stable semantic classes. See docs/slots/card.md. */
export const cardClasses = {
  root: 'md3e-Card-root',
  filled: 'md3e-Card-filled',
  elevated: 'md3e-Card-elevated',
  outlined: 'md3e-Card-outlined',
  dragged: 'md3e-Card-dragged',
} as const;

export type CardClassKey = keyof typeof cardClasses;
