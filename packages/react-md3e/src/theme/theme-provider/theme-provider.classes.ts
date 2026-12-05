/** Stable semantic classes. See docs/slots/theme-provider.md. */
export const themeProviderClasses = {
  root: 'md3e-ThemeProvider-root',
  light: 'md3e-ThemeProvider-light',
  dark: 'md3e-ThemeProvider-dark',
  system: 'md3e-ThemeProvider-system',
  inherit: 'md3e-ThemeProvider-inherit',
} as const;

export type ThemeProviderClassKey = keyof typeof themeProviderClasses;
