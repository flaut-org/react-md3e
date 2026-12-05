/** Stable semantic classes. See docs/slots/fab-menu-item.md. */
export const fabMenuItemClasses = {
  root: 'md3e-FabMenuItem-root',
  fab: 'md3e-FabMenuItem-fab',
  content: 'md3e-FabMenuItem-content',
  leadingIcon: 'md3e-FabMenuItem-leadingIcon',
  label: 'md3e-FabMenuItem-label',
} as const;

export type FabMenuItemClassKey = keyof typeof fabMenuItemClasses;
