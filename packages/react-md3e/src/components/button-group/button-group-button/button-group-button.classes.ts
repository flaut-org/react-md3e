/** Stable semantic classes. See docs/slots/button-group-button.md. */
export const buttonGroupButtonClasses = {
  root: 'md3e-ButtonGroupButton-root',
  startIcon: 'md3e-ButtonGroupButton-startIcon',
  endIcon: 'md3e-ButtonGroupButton-endIcon',
  label: 'md3e-ButtonGroupButton-label',
  loadingIndicator: 'md3e-ButtonGroupButton-loadingIndicator',
} as const;

export type ButtonGroupButtonClassKey = keyof typeof buttonGroupButtonClasses;
