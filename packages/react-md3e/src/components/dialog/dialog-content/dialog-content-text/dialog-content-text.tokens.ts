/** Supported description text controls. See docs/slots/dialog-content-text.md. */
export const dialogContentTextTokens = {
  fontFamily: '--md-comp-dialog-content-text-font-family',
  fontSize: '--md-comp-dialog-content-text-font-size',
  lineHeight: '--md-comp-dialog-content-text-line-height',
  fontWeight: '--md-comp-dialog-content-text-font-weight',
  letterSpacing: '--md-comp-dialog-content-text-letter-spacing',
  color: '--md-comp-dialog-content-text-color',
  margin: '--md-comp-dialog-content-text-margin',
} as const;

export type DialogContentTextTokenKey = keyof typeof dialogContentTextTokens;
