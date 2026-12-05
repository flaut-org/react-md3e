/** Supported DialogTitle design controls. See docs/slots/dialog-title.md. */
export const dialogTitleTokens = {
  fontFamily: '--md-comp-dialog-title-font-family',
  fontSize: '--md-comp-dialog-title-font-size',
  lineHeight: '--md-comp-dialog-title-line-height',
  fontWeight: '--md-comp-dialog-title-font-weight',
  letterSpacing: '--md-comp-dialog-title-letter-spacing',
  color: '--md-comp-dialog-title-color',
  minHeight: '--md-comp-dialog-title-min-height',
  gap: '--md-comp-dialog-title-gap',
  paddingBlock: '--md-comp-dialog-title-padding-block',
  paddingInline: '--md-comp-dialog-title-padding-inline',
  iconSize: '--md-comp-dialog-title-icon-size',
  iconColor: '--md-comp-dialog-title-icon-color',
  iconGap: '--md-comp-dialog-title-icon-gap',
} as const;

export type DialogTitleTokenKey = keyof typeof dialogTitleTokens;
