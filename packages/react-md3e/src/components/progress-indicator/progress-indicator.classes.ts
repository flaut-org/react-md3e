/** Stable semantic classes. See docs/slots/progress-indicator.md. */
export const progressIndicatorClasses = {
  root: 'md3e-ProgressIndicator-root',
  svg: 'md3e-ProgressIndicator-svg',
  track: 'md3e-ProgressIndicator-track',
  bar1: 'md3e-ProgressIndicator-bar1',
  bar2: 'md3e-ProgressIndicator-bar2',
  circle: 'md3e-ProgressIndicator-circle',
  orbit: 'md3e-ProgressIndicator-orbit',
  stopIndicator: 'md3e-ProgressIndicator-stopIndicator',
  linear: 'md3e-ProgressIndicator-linear',
  circular: 'md3e-ProgressIndicator-circular',
  determinate: 'md3e-ProgressIndicator-determinate',
  indeterminate: 'md3e-ProgressIndicator-indeterminate',
  flat: 'md3e-ProgressIndicator-flat',
  wavy: 'md3e-ProgressIndicator-wavy',
  thickness4: 'md3e-ProgressIndicator-thickness4',
  thickness8: 'md3e-ProgressIndicator-thickness8',
  colorPrimary: 'md3e-ProgressIndicator-colorPrimary',
  colorSecondary: 'md3e-ProgressIndicator-colorSecondary',
  colorTertiary: 'md3e-ProgressIndicator-colorTertiary',
  colorInherit: 'md3e-ProgressIndicator-colorInherit',
  empty: 'md3e-ProgressIndicator-empty',
  complete: 'md3e-ProgressIndicator-complete',
  trackHidden: 'md3e-ProgressIndicator-trackHidden',
  waveActive: 'md3e-ProgressIndicator-waveActive',
} as const;

export type ProgressIndicatorClassKey = keyof typeof progressIndicatorClasses;
