/** Stable semantic classes. See docs/slots/split-button.md. */
export const splitButtonClasses = {
  root: 'md3e-SplitButton-root',
  button: 'md3e-SplitButton-button',
  menuButton: 'md3e-SplitButton-menuButton',
  icon: 'md3e-SplitButton-icon',
  startIcon: 'md3e-SplitButton-startIcon',
  label: 'md3e-SplitButton-label',
  loadingIndicator: 'md3e-SplitButton-loadingIndicator',
  portal: 'md3e-SplitButton-portal',
  backdrop: 'md3e-SplitButton-backdrop',
  positioner: 'md3e-SplitButton-positioner',
  paper: 'md3e-SplitButton-paper',
  list: 'md3e-SplitButton-list',
  filled: 'md3e-SplitButton-filled',
  tonal: 'md3e-SplitButton-tonal',
  outlined: 'md3e-SplitButton-outlined',
  elevated: 'md3e-SplitButton-elevated',
  sizeExtraSmall: 'md3e-SplitButton-sizeExtraSmall',
  sizeSmall: 'md3e-SplitButton-sizeSmall',
  sizeMedium: 'md3e-SplitButton-sizeMedium',
  sizeLarge: 'md3e-SplitButton-sizeLarge',
  sizeExtraLarge: 'md3e-SplitButton-sizeExtraLarge',
  disabled: 'md3e-SplitButton-disabled',
  loading: 'md3e-SplitButton-loading',
  fullWidth: 'md3e-SplitButton-fullWidth',
} as const;

export type SplitButtonClassKey = keyof typeof splitButtonClasses;
