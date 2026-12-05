/** Supported DialogContent design controls. See docs/slots/dialog-content.md. */
export const dialogContentTokens = {
  fontFamily: '--md-comp-dialog-content-font-family',
  fontSize: '--md-comp-dialog-content-font-size',
  lineHeight: '--md-comp-dialog-content-line-height',
  fontWeight: '--md-comp-dialog-content-font-weight',
  letterSpacing: '--md-comp-dialog-content-letter-spacing',
  color: '--md-comp-dialog-content-color',
  paddingInline: '--md-comp-dialog-content-padding-inline',
  paddingBlockStart: '--md-comp-dialog-content-padding-block-start',
  paddingBlockEnd: '--md-comp-dialog-content-padding-block-end',
  dividerColor: '--md-comp-dialog-content-divider-color',
  dividerWidth: '--md-comp-dialog-content-divider-width',
} as const;

export type DialogContentTokenKey = keyof typeof dialogContentTokens;
