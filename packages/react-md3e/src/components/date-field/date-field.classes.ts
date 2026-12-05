/** Stable semantic classes. See docs/slots/date-field.md. */
export const dateFieldClasses = {
  root: 'md3e-DateField-root',
  textField: 'md3e-DateField-textField',
  clearButton: 'md3e-DateField-clearButton',
  clearIcon: 'md3e-DateField-clearIcon',
  fullWidth: 'md3e-DateField-fullWidth',
} as const;

export type DateFieldClassKey = keyof typeof dateFieldClasses;
