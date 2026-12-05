/** Public CardContent design controls. Defaults are consumed as CSS fallbacks, never declarations. */
export const cardContentTokens = {
  paddingBlock: '--md-comp-card-content-padding-block',
  paddingInline: '--md-comp-card-content-padding-inline',
} as const;

export type CardContentTokenKey = keyof typeof cardContentTokens;
