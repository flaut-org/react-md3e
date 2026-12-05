/** Readonly layout/label controls; shared FAB skin controls remain in fabTokens. */
export const extendedFabTokens = {
  minWidth: '--md-comp-extended-fab-min-width',
  paddingInline: '--md-comp-extended-fab-padding-inline',
  contentGap: '--md-comp-extended-fab-content-gap',
  collapsedPaddingInline: '--md-comp-extended-fab-collapsed-padding-inline',
  collapsedContentGap: '--md-comp-extended-fab-collapsed-content-gap',
  labelFontFamily: '--md-comp-extended-fab-label-font-family',
  labelFontSize: '--md-comp-extended-fab-label-font-size',
  labelLineHeight: '--md-comp-extended-fab-label-line-height',
  labelFontWeight: '--md-comp-extended-fab-label-font-weight',
  labelLetterSpacing: '--md-comp-extended-fab-label-letter-spacing',
} as const;

export type ExtendedFabTokenKey = keyof typeof extendedFabTokens;
