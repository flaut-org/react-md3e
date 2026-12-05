/** Inherited native image controls. See docs/slots/card-media.md. */
export const cardMediaTokens = {
  width: '--md-comp-card-media-width',
  maxWidth: '--md-comp-card-media-max-width',
  objectFit: '--md-comp-card-media-object-fit',
} as const;

export type CardMediaTokenKey = keyof typeof cardMediaTokens;
