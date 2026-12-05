/** Inherited design controls; fixed loading choreography remains private and unchanged. */
export const loadingIndicatorTokens = {
  size: '--md-comp-loading-indicator-size',
  color: '--md-comp-loading-indicator-color',
  containerColor: '--md-comp-loading-indicator-container-color',
  borderRadius: '--md-comp-loading-indicator-border-radius',
} as const;

export type LoadingIndicatorTokenKey = keyof typeof loadingIndicatorTokens;
