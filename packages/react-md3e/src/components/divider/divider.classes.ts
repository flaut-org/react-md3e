/** Stable semantic classes. See docs/slots/divider.md. */
export const dividerClasses = {
  root: 'md3e-Divider-root',
  horizontal: 'md3e-Divider-horizontal',
  vertical: 'md3e-Divider-vertical',
  fullWidth: 'md3e-Divider-fullWidth',
  inset: 'md3e-Divider-inset',
  middle: 'md3e-Divider-middle',
  flexItem: 'md3e-Divider-flexItem',
  decorative: 'md3e-Divider-decorative',
} as const;

export type DividerClassKey = keyof typeof dividerClasses;
