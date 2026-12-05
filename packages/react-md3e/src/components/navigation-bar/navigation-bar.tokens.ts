/** Public CSS variables. See docs/slots/navigation-bar.md for defaults and scope. */
export const navigationBarTokens = {
  containerColor: '--md-comp-navigation-bar-container-color',
  color: '--md-comp-navigation-bar-color',
  width: '--md-comp-navigation-bar-width',
  minHeight: '--md-comp-navigation-bar-min-height',
  paddingBlockEnd: '--md-comp-navigation-bar-padding-block-end',
  zIndex: '--md-comp-navigation-bar-z-index',
  itemMinHeight: '--md-comp-navigation-bar-item-min-height',
  itemPaddingBlockStart: '--md-comp-navigation-bar-item-padding-block-start',
  itemPaddingBlockEnd: '--md-comp-navigation-bar-item-padding-block-end',
  itemPaddingInline: '--md-comp-navigation-bar-item-padding-inline',
  indicatorMinWidth: '--md-comp-navigation-bar-indicator-min-width',
  indicatorHeight: '--md-comp-navigation-bar-indicator-height',
  indicatorPaddingInline: '--md-comp-navigation-bar-indicator-padding-inline',
  stackedLabelGap: '--md-comp-navigation-bar-stacked-label-gap',
  inlineLabelGap: '--md-comp-navigation-bar-inline-label-gap',
  selectedLabelColor: '--md-comp-navigation-bar-selected-label-color',
  selectedIconColor: '--md-comp-navigation-bar-selected-icon-color',
  stateLayerColor: '--md-comp-navigation-bar-state-layer-color',
  baselineSelectedLabelFontWeight: '--md-comp-navigation-bar-baseline-selected-label-font-weight',
} as const;

export type NavigationBarTokenKey = keyof typeof navigationBarTokens;
