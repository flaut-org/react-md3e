/** Supported TabList design controls. See docs/slots/tab-list.md. */
export const tabListTokens = {
  containerColor: '--md-comp-tab-list-container-color',
  dividerColor: '--md-comp-tab-list-divider-color',
} as const;

export type TabListTokenKey = keyof typeof tabListTokens;
