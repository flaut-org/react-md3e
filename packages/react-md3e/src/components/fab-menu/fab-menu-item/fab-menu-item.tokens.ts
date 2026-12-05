/** Inherited design controls for FabMenuItem's own pill presentation. */
export const fabMenuItemTokens = {
  minHeight: '--md-comp-fab-menu-item-min-height',
  minWidth: '--md-comp-fab-menu-item-min-width',
  paddingBlock: '--md-comp-fab-menu-item-padding-block',
  paddingInline: '--md-comp-fab-menu-item-padding-inline',
  contentGap: '--md-comp-fab-menu-item-content-gap',
  containerShape: '--md-comp-fab-menu-item-container-shape',
  containerColor: '--md-comp-fab-menu-item-container-color',
  disabledContainerColor: '--md-comp-fab-menu-item-disabled-container-color',
  iconSize: '--md-comp-fab-menu-item-icon-size',
  labelFontFamily: '--md-comp-fab-menu-item-label-font-family',
  labelFontSize: '--md-comp-fab-menu-item-label-font-size',
  labelLineHeight: '--md-comp-fab-menu-item-label-line-height',
  labelFontWeight: '--md-comp-fab-menu-item-label-font-weight',
  labelLetterSpacing: '--md-comp-fab-menu-item-label-letter-spacing',
} as const;

export type FabMenuItemTokenKey = keyof typeof fabMenuItemTokens;
