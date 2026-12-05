/** Stable semantic classes. See docs/slots/card-action-area.md. */
export const cardActionAreaClasses = {
  root: 'md3e-CardActionArea-root',
  ripple: 'md3e-CardActionArea-ripple',
} as const;

export type CardActionAreaClassKey = keyof typeof cardActionAreaClasses;
