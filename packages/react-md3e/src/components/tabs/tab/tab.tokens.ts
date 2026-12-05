/** Supported Tab design controls. See docs/slots/tab.md. */
export const tabTokens = {
  color: '--md-comp-tab-color',
  selectedColor: '--md-comp-tab-selected-color',
  disabledColor: '--md-comp-tab-disabled-color',
  labelFontFamily: '--md-comp-tab-label-font-family',
  labelFontSize: '--md-comp-tab-label-font-size',
  labelLineHeight: '--md-comp-tab-label-line-height',
  labelFontWeight: '--md-comp-tab-label-font-weight',
  labelLetterSpacing: '--md-comp-tab-label-letter-spacing',
  paddingBlock: '--md-comp-tab-padding-block',
  paddingInline: '--md-comp-tab-padding-inline',
  iconSize: '--md-comp-tab-icon-size',
  stackedGap: '--md-comp-tab-stacked-gap',
  inlineGap: '--md-comp-tab-inline-gap',
  focusRingColor: '--md-comp-tab-focus-ring-color',
  focusRingShape: '--md-comp-tab-focus-ring-shape',
} as const;

export type TabTokenKey = keyof typeof tabTokens;
