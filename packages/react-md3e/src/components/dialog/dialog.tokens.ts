/** Public design-token names; existing defaults are consumed only as CSS var() fallbacks. */
export const dialogTokens = {
  zIndex: '--md-comp-dialog-z-index',
  backdropColor: '--md-comp-dialog-backdrop-color',
  viewportPadding: '--md-comp-dialog-viewport-padding',
  minWidth: '--md-comp-dialog-min-width',
  maxWidth: '--md-comp-dialog-max-width',
  width: '--md-comp-dialog-width',
  maxHeight: '--md-comp-dialog-max-height',
  borderRadius: '--md-comp-dialog-border-radius',
  containerColor: '--md-comp-dialog-container-color',
  color: '--md-comp-dialog-color',
  boxShadow: '--md-comp-dialog-box-shadow',
  fontFamily: '--md-comp-dialog-font-family',
  fontSize: '--md-comp-dialog-font-size',
  lineHeight: '--md-comp-dialog-line-height',
  fontWeight: '--md-comp-dialog-font-weight',
  letterSpacing: '--md-comp-dialog-letter-spacing',
  fullScreenBorderRadius: '--md-comp-dialog-full-screen-border-radius',
  fullScreenBoxShadow: '--md-comp-dialog-full-screen-box-shadow',
} as const;

export type DialogTokenKey = keyof typeof dialogTokens;
