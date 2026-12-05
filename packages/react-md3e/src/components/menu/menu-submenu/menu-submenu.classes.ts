/** Stable semantic classes. See docs/slots/menu-submenu.md. */
export const menuSubmenuClasses = {
  root: 'md3e-MenuSubmenu-root',
  backdrop: 'md3e-MenuSubmenu-backdrop',
  positioner: 'md3e-MenuSubmenu-positioner',
  paper: 'md3e-MenuSubmenu-paper',
  list: 'md3e-MenuSubmenu-list',
  trigger: 'md3e-MenuSubmenu-trigger',
  content: 'md3e-MenuSubmenu-content',
  leadingIcon: 'md3e-MenuSubmenu-leadingIcon',
  label: 'md3e-MenuSubmenu-label',
  trailing: 'md3e-MenuSubmenu-trailing',
  arrow: 'md3e-MenuSubmenu-arrow',
  text: 'md3e-MenuSubmenu-text',
  labelContainer: 'md3e-MenuSubmenu-labelContainer',
  trailingContainer: 'md3e-MenuSubmenu-trailingContainer',
  disabled: 'md3e-MenuSubmenu-disabled',
} as const;

export type MenuSubmenuClassKey = keyof typeof menuSubmenuClasses;
