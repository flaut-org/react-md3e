/** Badge design controls. Public defaults stay in CSS var() fallbacks for physical inheritance. */
export const badgeTokens = {
  containerColor: '--md-comp-badge-container-color',
  labelColor: '--md-comp-badge-label-color',
  containerShape: '--md-comp-badge-container-shape',
  smallSize: '--md-comp-badge-small-size',
  largeMinSize: '--md-comp-badge-large-min-size',
  largePaddingInline: '--md-comp-badge-large-padding-inline',
  labelFontFamily: '--md-comp-badge-label-font-family',
  labelFontSize: '--md-comp-badge-label-font-size',
  labelLineHeight: '--md-comp-badge-label-line-height',
  labelFontWeight: '--md-comp-badge-label-font-weight',
  labelLetterSpacing: '--md-comp-badge-label-letter-spacing',
  smallInlineOffset: '--md-comp-badge-small-inline-offset',
  smallBlockOffset: '--md-comp-badge-small-block-offset',
  largeInlineOffset: '--md-comp-badge-large-inline-offset',
  largeBlockOffset: '--md-comp-badge-large-block-offset',
} as const;

export type BadgeTokenKey = keyof typeof badgeTokens;
