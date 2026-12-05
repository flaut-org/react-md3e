/** Public design-token names. Existing defaults are fallbacks in extracted CSS only. */
export const dividerTokens = {
  color: '--md-comp-divider-color',
  thickness: '--md-comp-divider-thickness',
  insetSize: '--md-comp-divider-inset-size',
} as const;

export type DividerTokenKey = keyof typeof dividerTokens;
