/** Inherited group/caption design controls; MenuRadioGroup delegates this shared visual skin. */
export const menuGroupTokens = {
  gap: '--md-comp-menu-group-gap',
  groupedPadding: '--md-comp-menu-group-grouped-padding',
  groupedContainerColor: '--md-comp-menu-group-grouped-container-color',
  groupedInnerShape: '--md-comp-menu-group-grouped-inner-shape',
  groupedOuterShape: '--md-comp-menu-group-grouped-outer-shape',
  labelFontFamily: '--md-comp-menu-group-label-font-family',
  labelFontSize: '--md-comp-menu-group-label-font-size',
  labelLineHeight: '--md-comp-menu-group-label-line-height',
  labelFontWeight: '--md-comp-menu-group-label-font-weight',
  labelLetterSpacing: '--md-comp-menu-group-label-letter-spacing',
  labelPaddingBlock: '--md-comp-menu-group-label-padding-block',
  labelPaddingInline: '--md-comp-menu-group-label-padding-inline',
  labelColor: '--md-comp-menu-group-label-color',
} as const;

export type MenuGroupTokenKey = keyof typeof menuGroupTokens;
