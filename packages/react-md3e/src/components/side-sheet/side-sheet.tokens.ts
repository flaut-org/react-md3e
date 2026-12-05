/** Public design controls; defaults are CSS var() fallbacks, never inherited override declarations. */
export const sideSheetTokens = {
  zIndex: '--md-comp-side-sheet-z-index',
  backdropColor: '--md-comp-side-sheet-backdrop-color',
  width: '--md-comp-side-sheet-width',
  maxWidth: '--md-comp-side-sheet-max-width',
  height: '--md-comp-side-sheet-height',
  maxHeight: '--md-comp-side-sheet-max-height',
  borderRadius: '--md-comp-side-sheet-border-radius',
  standardBorderRadius: '--md-comp-side-sheet-standard-border-radius',
  containerColor: '--md-comp-side-sheet-container-color',
  color: '--md-comp-side-sheet-color',
  fontFamily: '--md-comp-side-sheet-font-family',
  fontSize: '--md-comp-side-sheet-font-size',
  lineHeight: '--md-comp-side-sheet-line-height',
  fontWeight: '--md-comp-side-sheet-font-weight',
  letterSpacing: '--md-comp-side-sheet-letter-spacing',
  headerGap: '--md-comp-side-sheet-header-gap',
  headerPadding: '--md-comp-side-sheet-header-padding',
  contentPadding: '--md-comp-side-sheet-content-padding',
  actionsGap: '--md-comp-side-sheet-actions-gap',
  actionsPadding: '--md-comp-side-sheet-actions-padding',
} as const;

export type SideSheetTokenKey = keyof typeof sideSheetTokens;
