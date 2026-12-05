/** Stable semantic classes. See docs/slots/menu-divider.md. */
export const menuDividerClasses = {
  root: 'md3e-MenuDivider-root',
} as const;

export type MenuDividerClassKey = keyof typeof menuDividerClasses;
