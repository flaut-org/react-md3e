/** Public design controls; defaults are consumed only by extracted CSS. */
export const snackbarTokens = {
  zIndex: '--md-comp-snackbar-z-index',
  viewportGutter: '--md-comp-snackbar-viewport-gutter',
  viewportOffset: '--md-comp-snackbar-viewport-offset',
  minWidth: '--md-comp-snackbar-min-width',
  maxWidth: '--md-comp-snackbar-max-width',
  minHeight: '--md-comp-snackbar-min-height',
  padding: '--md-comp-snackbar-padding',
  gap: '--md-comp-snackbar-gap',
  borderRadius: '--md-comp-snackbar-border-radius',
  color: '--md-comp-snackbar-color',
  containerColor: '--md-comp-snackbar-container-color',
  boxShadow: '--md-comp-snackbar-box-shadow',
  fontFamily: '--md-comp-snackbar-font-family',
  fontSize: '--md-comp-snackbar-font-size',
  lineHeight: '--md-comp-snackbar-line-height',
  fontWeight: '--md-comp-snackbar-font-weight',
  letterSpacing: '--md-comp-snackbar-letter-spacing',
  messagePaddingBlock: '--md-comp-snackbar-message-padding-block',
  actionGap: '--md-comp-snackbar-action-gap',
  actionColor: '--md-comp-snackbar-action-color',
  focusIndicatorColor: '--md-comp-snackbar-focus-indicator-color',
  focusIndicatorWidth: '--md-comp-snackbar-focus-indicator-width',
  focusIndicatorOffset: '--md-comp-snackbar-focus-indicator-offset',
} as const;

export type SnackbarTokenKey = keyof typeof snackbarTokens;
