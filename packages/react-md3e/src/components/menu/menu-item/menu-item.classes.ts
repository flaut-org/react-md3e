/** Stable semantic classes. See docs/slots/menu-item.md. */
export const menuItemClasses = {
  root: 'md3e-MenuItem-root',
  content: 'md3e-MenuItem-content',
  leadingIcon: 'md3e-MenuItem-leadingIcon',
  label: 'md3e-MenuItem-label',
  supportingText: 'md3e-MenuItem-supportingText',
  trailing: 'md3e-MenuItem-trailing',
  text: 'md3e-MenuItem-text',
  labelContainer: 'md3e-MenuItem-labelContainer',
  supportingTextContainer: 'md3e-MenuItem-supportingTextContainer',
  trailingContainer: 'md3e-MenuItem-trailingContainer',
  selected: 'md3e-MenuItem-selected',
  disabled: 'md3e-MenuItem-disabled',
} as const;

export type MenuItemClassKey = keyof typeof menuItemClasses;
