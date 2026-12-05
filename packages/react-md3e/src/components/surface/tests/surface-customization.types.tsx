import type { CSSProperties } from 'react';
import { Surface } from '../surface.component';
import { surfaceClasses } from '../surface.classes';
import type { SurfaceClassKey } from '../surface.classes';
import { surfaceTokens } from '../surface.tokens';
import type { SurfaceTokenKey } from '../surface.tokens';

type SurfaceVariables = Partial<Record<(typeof surfaceTokens)[SurfaceTokenKey], string | number>>;

export const literalRootClass: 'md3e-Surface-root' = surfaceClasses.root;
export const selectedClass: SurfaceClassKey = 'colorPrimaryContainer';
export const selectedToken: SurfaceTokenKey = 'elevation2Shadow';
export const customStyle: CSSProperties & SurfaceVariables = {
  [surfaceTokens.containerColor]: '#f2ecff',
  [surfaceTokens.outlineWidth]: '2px',
  [surfaceTokens.borderRadius]: '18px',
  [surfaceTokens.elevation2Shadow]: 'none',
};
export const customizedSurface = (
  <Surface
    variant="outlined"
    elevation={2}
    slotProps={{ root: { className: surfaceClasses.root, style: customStyle } }}
  />
);

// @ts-expect-error private hashes and diagnostic marker names are not semantic class keys.
export const privateClass: SurfaceClassKey = 'data-md3-surface';
// @ts-expect-error only intentionally documented component token keys are supported.
export const privateToken: SurfaceTokenKey = 'privateRadius';
// @ts-expect-error class values preserve their exact immutable literals.
export const wrongClass: 'arbitrary-root' = surfaceClasses.root;
