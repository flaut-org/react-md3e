/** Stable semantic classes. See docs/slots/card-content.md. */
export const cardContentClasses = {
  root: 'md3e-CardContent-root',
} as const;

export type CardContentClassKey = keyof typeof cardContentClasses;
