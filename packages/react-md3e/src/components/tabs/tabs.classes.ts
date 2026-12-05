/** Stable semantic classes. See docs/slots/tabs.md. */
export const tabsClasses = {
  root: 'md3e-Tabs-root',
  primary: 'md3e-Tabs-primary',
  secondary: 'md3e-Tabs-secondary',
} as const;

export type TabsClassKey = keyof typeof tabsClasses;
