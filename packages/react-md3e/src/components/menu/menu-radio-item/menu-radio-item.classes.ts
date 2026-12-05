/** Stable semantic classes. See docs/slots/menu-radio-item.md. */
export const menuRadioItemClasses = {
  root: 'md3e-MenuRadioItem-root',
  content: 'md3e-MenuRadioItem-content',
  leadingIcon: 'md3e-MenuRadioItem-leadingIcon',
  label: 'md3e-MenuRadioItem-label',
  supportingText: 'md3e-MenuRadioItem-supportingText',
  trailing: 'md3e-MenuRadioItem-trailing',
  text: 'md3e-MenuRadioItem-text',
  labelContainer: 'md3e-MenuRadioItem-labelContainer',
  supportingTextContainer: 'md3e-MenuRadioItem-supportingTextContainer',
  trailingContainer: 'md3e-MenuRadioItem-trailingContainer',
  checked: 'md3e-MenuRadioItem-checked',
  disabled: 'md3e-MenuRadioItem-disabled',
} as const;

export type MenuRadioItemClassKey = keyof typeof menuRadioItemClasses;
