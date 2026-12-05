/** Stable semantic classes. See docs/slots/radio.md. */
export const radioClasses = {
  root: 'md3e-Radio-root',
  indicator: 'md3e-Radio-indicator',
  ripple: 'md3e-Radio-ripple',
  checked: 'md3e-Radio-checked',
  disabled: 'md3e-Radio-disabled',
  readOnly: 'md3e-Radio-readOnly',
  error: 'md3e-Radio-error',
} as const;

export type RadioClassKey = keyof typeof radioClasses;
