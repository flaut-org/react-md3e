/** Stable semantic classes. See docs/slots/navigation-drawer.md. */
export const navigationDrawerClasses = {
  root: 'md3e-NavigationDrawer-root',
  header: 'md3e-NavigationDrawer-header',
  items: 'md3e-NavigationDrawer-items',
  footer: 'md3e-NavigationDrawer-footer',
  portal: 'md3e-NavigationDrawer-portal',
  backdrop: 'md3e-NavigationDrawer-backdrop',
  viewport: 'md3e-NavigationDrawer-viewport',
  paper: 'md3e-NavigationDrawer-paper',
  content: 'md3e-NavigationDrawer-content',
  trigger: 'md3e-NavigationDrawer-trigger',
  standard: 'md3e-NavigationDrawer-standard',
  modal: 'md3e-NavigationDrawer-modal',
} as const;

export type NavigationDrawerClassKey = keyof typeof navigationDrawerClasses;
