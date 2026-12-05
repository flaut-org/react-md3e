/** Stable semantic classes. See docs/slots/checkbox.md. */
export const checkboxClasses = {
  root: 'md3e-Checkbox-root',
  indicator: 'md3e-Checkbox-indicator',
  ripple: 'md3e-Checkbox-ripple',
  checked: 'md3e-Checkbox-checked',
  indeterminate: 'md3e-Checkbox-indeterminate',
  disabled: 'md3e-Checkbox-disabled',
  readOnly: 'md3e-Checkbox-readOnly',
  error: 'md3e-Checkbox-error',
} as const;

export type CheckboxClassKey = keyof typeof checkboxClasses;
