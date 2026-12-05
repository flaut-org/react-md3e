/** Stable semantic classes. See docs/slots/menu-checkbox-item.md. */
export const menuCheckboxItemClasses = {
  root: 'md3e-MenuCheckboxItem-root',
  content: 'md3e-MenuCheckboxItem-content',
  leadingIcon: 'md3e-MenuCheckboxItem-leadingIcon',
  label: 'md3e-MenuCheckboxItem-label',
  supportingText: 'md3e-MenuCheckboxItem-supportingText',
  trailing: 'md3e-MenuCheckboxItem-trailing',
  text: 'md3e-MenuCheckboxItem-text',
  labelContainer: 'md3e-MenuCheckboxItem-labelContainer',
  supportingTextContainer: 'md3e-MenuCheckboxItem-supportingTextContainer',
  trailingContainer: 'md3e-MenuCheckboxItem-trailingContainer',
  checked: 'md3e-MenuCheckboxItem-checked',
  disabled: 'md3e-MenuCheckboxItem-disabled',
} as const;

export type MenuCheckboxItemClassKey = keyof typeof menuCheckboxItemClasses;
