/** Scope design controls; system roles remain CSS fallbacks, not public default declarations. */
export const themeProviderTokens = {
  color: '--md-comp-theme-provider-color',
  backgroundColor: '--md-comp-theme-provider-background-color',
  fontFamily: '--md-comp-theme-provider-font-family',
} as const;

export type ThemeProviderTokenKey = keyof typeof themeProviderTokens;
