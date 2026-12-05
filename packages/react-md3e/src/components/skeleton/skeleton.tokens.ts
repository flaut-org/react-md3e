/** Public design-token names. Existing defaults remain CSS fallbacks, never descendant assignments. */
export const skeletonTokens = {
  containerColor: '--md-comp-skeleton-container-color',
  borderRadius: '--md-comp-skeleton-border-radius',
  blockSize: '--md-comp-skeleton-block-size',
  waveColor: '--md-comp-skeleton-wave-color',
  animationDuration: '--md-comp-skeleton-animation-duration',
} as const;

export type SkeletonTokenKey = keyof typeof skeletonTokens;
