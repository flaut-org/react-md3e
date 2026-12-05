/** Stable semantic classes. See docs/slots/loading-indicator.md. */
export const loadingIndicatorClasses = {
  root: 'md3e-LoadingIndicator-root',
  rotor: 'md3e-LoadingIndicator-rotor',
  shape: 'md3e-LoadingIndicator-shape',
  uncontained: 'md3e-LoadingIndicator-uncontained',
  contained: 'md3e-LoadingIndicator-contained',
  colorPrimary: 'md3e-LoadingIndicator-colorPrimary',
  colorSecondary: 'md3e-LoadingIndicator-colorSecondary',
  colorTertiary: 'md3e-LoadingIndicator-colorTertiary',
  colorInherit: 'md3e-LoadingIndicator-colorInherit',
  indeterminate: 'md3e-LoadingIndicator-indeterminate',
  determinate: 'md3e-LoadingIndicator-determinate',
} as const;

export type LoadingIndicatorClassKey = keyof typeof loadingIndicatorClasses;
