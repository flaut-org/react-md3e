/** Stable semantic classes. See docs/slots/date-range-field.md. */
export const dateRangeFieldClasses = {
  root: 'md3e-DateRangeField-root',
  textField: 'md3e-DateRangeField-textField',
  clearButton: 'md3e-DateRangeField-clearButton',
  clearIcon: 'md3e-DateRangeField-clearIcon',
  fullWidth: 'md3e-DateRangeField-fullWidth',
} as const;

export type DateRangeFieldClassKey = keyof typeof dateRangeFieldClasses;
