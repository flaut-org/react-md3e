/** Stable semantic classes. See docs/slots/tab-panel.md. */
export const tabPanelClasses = {
  root: 'md3e-TabPanel-root',
} as const;

export type TabPanelClassKey = keyof typeof tabPanelClasses;
