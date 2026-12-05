/** Stable semantic classes. See docs/slots/menu-group.md. */
export const menuGroupClasses = {
  root: 'md3e-MenuGroup-root',
  label: 'md3e-MenuGroup-label',
} as const;

export type MenuGroupClassKey = keyof typeof menuGroupClasses;
