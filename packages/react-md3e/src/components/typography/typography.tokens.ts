/** Public design controls; selected role values remain CSS fallbacks, never public defaults. */
export const typographyTokens = {
  fontFamily: '--md-comp-typography-font-family',
  fontSize: '--md-comp-typography-font-size',
  lineHeight: '--md-comp-typography-line-height',
  fontWeight: '--md-comp-typography-font-weight',
  letterSpacing: '--md-comp-typography-letter-spacing',
  color: '--md-comp-typography-color',
  textAlign: '--md-comp-typography-text-align',
} as const;

export type TypographyTokenKey = keyof typeof typographyTokens;
