/** Public design-token names; existing defaults are consumed only as CSS var() fallbacks. */
export const bottomSheetTokens = {
  zIndex: '--md-comp-bottom-sheet-z-index',
  backdropColor: '--md-comp-bottom-sheet-backdrop-color',
  width: '--md-comp-bottom-sheet-width',
  maxHeight: '--md-comp-bottom-sheet-max-height',
  borderRadius: '--md-comp-bottom-sheet-border-radius',
  standardBorderRadius: '--md-comp-bottom-sheet-standard-border-radius',
  containerColor: '--md-comp-bottom-sheet-container-color',
  color: '--md-comp-bottom-sheet-color',
  fontFamily: '--md-comp-bottom-sheet-font-family',
  fontSize: '--md-comp-bottom-sheet-font-size',
  lineHeight: '--md-comp-bottom-sheet-line-height',
  fontWeight: '--md-comp-bottom-sheet-font-weight',
  letterSpacing: '--md-comp-bottom-sheet-letter-spacing',
  dragHandleHeight: '--md-comp-bottom-sheet-drag-handle-height',
  dragHandleIndicatorWidth: '--md-comp-bottom-sheet-drag-handle-indicator-width',
  dragHandleIndicatorHeight: '--md-comp-bottom-sheet-drag-handle-indicator-height',
  dragHandleIndicatorBorderRadius: '--md-comp-bottom-sheet-drag-handle-indicator-border-radius',
  dragHandleIndicatorColor: '--md-comp-bottom-sheet-drag-handle-indicator-color',
  dragHandleIndicatorOpacity: '--md-comp-bottom-sheet-drag-handle-indicator-opacity',
  headerGap: '--md-comp-bottom-sheet-header-gap',
  headerPadding: '--md-comp-bottom-sheet-header-padding',
  contentPadding: '--md-comp-bottom-sheet-content-padding',
  actionsGap: '--md-comp-bottom-sheet-actions-gap',
  actionsPadding: '--md-comp-bottom-sheet-actions-padding',
} as const;

export type BottomSheetTokenKey = keyof typeof bottomSheetTokens;
