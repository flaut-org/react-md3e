/** Stable semantic classes. See docs/slots/button-group.md. */
export const buttonGroupClasses = {
  root: 'md3e-ButtonGroup-root',
  connected: 'md3e-ButtonGroup-connected',
  standard: 'md3e-ButtonGroup-standard',
  horizontal: 'md3e-ButtonGroup-horizontal',
  vertical: 'md3e-ButtonGroup-vertical',
  fullWidth: 'md3e-ButtonGroup-fullWidth',
} as const;

export type ButtonGroupClassKey = keyof typeof buttonGroupClasses;
