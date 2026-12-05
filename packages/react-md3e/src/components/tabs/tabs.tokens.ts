/** Inherited, coupled row design controls. See docs/slots/tabs.md. */
export const tabsTokens = {
  activeColor: '--md-comp-tabs-active-color',
  containerColor: '--md-comp-tabs-container-color',
  dividerColor: '--md-comp-tabs-divider-color',
  indicatorColor: '--md-comp-tabs-indicator-color',
  indicatorHeight: '--md-comp-tabs-indicator-height',
  indicatorShape: '--md-comp-tabs-indicator-shape',
} as const;

export type TabsTokenKey = keyof typeof tabsTokens;
