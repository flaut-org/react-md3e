/** Stable semantic classes. See docs/slots/radio-group.md. */
export const radioGroupClasses = {
  root: 'md3e-RadioGroup-root',
  row: 'md3e-RadioGroup-row',
} as const;

export type RadioGroupClassKey = keyof typeof radioGroupClasses;
