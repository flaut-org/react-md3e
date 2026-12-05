/** Stable semantic classes. See docs/slots/skeleton.md. */
export const skeletonClasses = {
  root: 'md3e-Skeleton-root',
  text: 'md3e-Skeleton-text',
  rectangular: 'md3e-Skeleton-rectangular',
  rounded: 'md3e-Skeleton-rounded',
  circular: 'md3e-Skeleton-circular',
  pulse: 'md3e-Skeleton-pulse',
  wave: 'md3e-Skeleton-wave',
  withChildren: 'md3e-Skeleton-withChildren',
} as const;

export type SkeletonClassKey = keyof typeof skeletonClasses;
