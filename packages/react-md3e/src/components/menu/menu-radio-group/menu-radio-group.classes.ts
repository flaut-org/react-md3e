/** Stable semantic classes. See docs/slots/menu-radio-group.md. */
export const menuRadioGroupClasses = {
  root: 'md3e-MenuRadioGroup-root',
  label: 'md3e-MenuRadioGroup-label',
} as const;

export type MenuRadioGroupClassKey = keyof typeof menuRadioGroupClasses;
