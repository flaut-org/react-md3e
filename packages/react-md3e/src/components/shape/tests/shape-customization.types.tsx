import type { ComponentStyle } from '../../../styles/component-style.types';
import { Shape, shapeClasses, shapeTokens } from '..';
import type { ShapeClassKey, ShapeTokenKey } from '..';

export const rootClass: ShapeClassKey = 'root';
export const contourClass: ShapeClassKey = 'variantCookie9Sided';
export const colorClass: ShapeClassKey = 'colorSurfaceContainerHighest';
export const morphClass: ShapeClassKey = 'morphDisabled';
export const sizeToken: ShapeTokenKey = 'size';
export const easingToken: ShapeTokenKey = 'morphEasing';
export const customStyle: ComponentStyle = {
  [shapeTokens.size]: '96px',
  [shapeTokens.containerColor]: '#123456',
  [shapeTokens.color]: 'white',
  [shapeTokens.iconSize]: '55%',
  [shapeTokens.imageObjectFit]: 'contain',
  [shapeTokens.morphDuration]: '700ms',
  [shapeTokens.morphEasing]: 'ease-in-out',
  '--md3e-shape-morph-duration': '2s',
};
export const customizable = (
  <Shape
    slots={{ root: 'span' }}
    slotProps={{
      root: (state) => ({
        className: `${shapeClasses.root} illustration-${state.variant}`,
        style: { ...customStyle, [shapeTokens.size]: state.size === 'small' ? '48px' : '96px' },
      }),
    }}
  />
);

// @ts-expect-error class names remain readonly literal constants.
shapeClasses.root = 'consumer-shape';
// @ts-expect-error token names remain readonly literal constants.
shapeTokens.size = '--consumer-size';
// @ts-expect-error no hidden media slots are introduced.
export const unknownClass: ShapeClassKey = 'image';
// @ts-expect-error contours stay a finite prop, not a generated path token.
export const unknownToken: ShapeTokenKey = 'path';
// @ts-expect-error ordinary CSS declarations retain property validation.
export const invalidStyle: ComponentStyle = { inlineSze: '80px' };
// @ts-expect-error custom-property values are strings/numbers, not runtime styling objects.
export const invalidTokenValue = <Shape slotProps={{ root: { style: { [shapeTokens.size]: { value: 80 } } } }} />;
