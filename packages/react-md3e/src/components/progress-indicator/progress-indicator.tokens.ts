/** Inherited design controls; nominal stroke/path geometry and motion stay prop/build-time owned. */
export const progressIndicatorTokens = {
  activeColor: '--md-comp-progress-indicator-active-color',
  trackColor: '--md-comp-progress-indicator-track-color',
  size: '--md-comp-progress-indicator-size',
  stopIndicatorSize: '--md-comp-progress-indicator-stop-indicator-size',
} as const;

export type ProgressIndicatorTokenKey = keyof typeof progressIndicatorTokens;
