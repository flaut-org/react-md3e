/** Stable semantic classes. See docs/slots/tab-list.md. */
export const tabListClasses = {
  root: 'md3e-TabList-root',
  scroller: 'md3e-TabList-scroller',
  list: 'md3e-TabList-list',
  indicator: 'md3e-TabList-indicator',
  scrollable: 'md3e-TabList-scrollable',
} as const;

export type TabListClassKey = keyof typeof tabListClasses;
