/** Stable semantic classes. See docs/slots/card-media.md. */
export const cardMediaClasses = {
  root: 'md3e-CardMedia-root',
} as const;

export type CardMediaClassKey = keyof typeof cardMediaClasses;
