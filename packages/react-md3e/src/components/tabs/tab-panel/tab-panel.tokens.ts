/** Panel keyboard-focus controls. Defaults are consumed, never declared. */
export const tabPanelTokens = {
  focusOutlineColor: '--md-comp-tab-panel-focus-outline-color',
  focusOutlineWidth: '--md-comp-tab-panel-focus-outline-width',
  focusOutlineOffset: '--md-comp-tab-panel-focus-outline-offset',
} as const;

export type TabPanelTokenKey = keyof typeof tabPanelTokens;
