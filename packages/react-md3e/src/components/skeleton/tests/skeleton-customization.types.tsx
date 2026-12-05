import { Skeleton, skeletonClasses, skeletonTokens } from '..';
import type { SkeletonClassKey, SkeletonTokenKey } from '..';

export const rootClass: 'md3e-Skeleton-root' = skeletonClasses.root;
export const waveClass: SkeletonClassKey = 'wave';
export const colorToken: '--md-comp-skeleton-container-color' = skeletonTokens.containerColor;
export const radiusKey: SkeletonTokenKey = 'borderRadius';
export const customized = (
  <Skeleton
    variant="rounded"
    animation="wave"
    slotProps={{
      root: {
        className: skeletonClasses.root,
        style: { [skeletonTokens.blockSize]: '6rem', [skeletonTokens.borderRadius]: '20px', maxWidth: 240 },
      },
    }}
  />
);

// @ts-expect-error Class keys are the finite semantic contract.
export const unknownClass: SkeletonClassKey = 'imaginary';
// @ts-expect-error Token keys are the finite consumed contract.
export const unknownToken: SkeletonTokenKey = 'imaginary';
// @ts-expect-error Class maps are readonly.
skeletonClasses.root = 'other';
// @ts-expect-error Token maps are readonly.
skeletonTokens.borderRadius = '--other';
// @ts-expect-error Custom properties must not permit misspelled ordinary CSS properties.
export const misspelledStyle = <Skeleton slotProps={{ root: { style: { colro: 'navy' } } }} />;
