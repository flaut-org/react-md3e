import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, motionDuration, motionEasing } from '../../styles/theme-tokens';
import { surfaceColorStyles } from '../../styles/surface-colors';
import { shapePaths } from '../../tokens/shape-paths.generated';
import { createShapePolygon } from '../../styles/shape-morph';
import { shapeClasses } from './shape.classes';
import { shapeColorClassKeys, shapeVariantClassKeys } from './shape.constants';
import { shapeTokens } from './shape.tokens';
import type { ShapeColor, ShapeVariant } from './shape.types';
import type { StyleObject } from '../../styles/style-object.types';

type VariantClass = (typeof shapeClasses)[(typeof shapeVariantClassKeys)[ShapeVariant]];
type ColorClass = (typeof shapeClasses)[(typeof shapeColorClassKeys)[ShapeColor]];

// Geometry and SVG encoding run during CSS extraction, never when rendering a Shape.
const masks = Object.fromEntries(
  Object.entries(shapePaths).map(([name, path]) => [
    `&.${shapeClasses[shapeVariantClassKeys[name as ShapeVariant]]}`,
    {
      maskImage: `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path d="${path}" fill="white"/></svg>`)}")`,
    } satisfies StyleObject,
  ]),
) as Record<`&.${VariantClass}`, { maskImage: string }>;
const polygons = Object.fromEntries(
  Object.entries(shapePaths).map(([name, path]) => [
    `&.${shapeClasses.morphEnabled}.${shapeClasses[shapeVariantClassKeys[name as ShapeVariant]]}`,
    { clipPath: createShapePolygon(path) } satisfies StyleObject,
  ]),
) as Record<`&.${typeof shapeClasses.morphEnabled}.${VariantClass}`, { clipPath: string }>;
const colors = Object.fromEntries(
  Object.entries(surfaceColorStyles()).map(([selector, pair]) => {
    const role = selector.match(/\[data-color='([^']+)'\]/)?.[1];

    if (!role || !Object.hasOwn(shapeColorClassKeys, role)) {
      throw new TypeError('Unknown Shape color role during CSS extraction.');
    }

    return [
      `&.${shapeClasses[shapeColorClassKeys[role as ShapeColor]]}`,
      {
        backgroundColor: `var(${shapeTokens.containerColor}, ${pair.backgroundColor})`,
        color: `var(${shapeTokens.color}, ${pair.color})`,
      } satisfies StyleObject,
    ];
  }),
) as Record<`&.${ColorClass}`, { backgroundColor: string; color: string }>;
const rootStyles = {
  ...nativeHidden,
  ...colors,
  ...masks,
  'display': 'inline-grid',
  'placeItems': 'center',
  'boxSizing': 'border-box',
  'inlineSize': `var(${shapeTokens.size}, 80px)`,
  'aspectRatio': '1',
  'flexShrink': 0,
  'verticalAlign': 'middle',
  'overflow': 'hidden',
  'backgroundColor': `var(${shapeTokens.containerColor}, ${color('primaryContainer')})`,
  'color': `var(${shapeTokens.color}, ${color('onPrimaryContainer')})`,
  'maskMode': 'alpha',
  'maskSize': '100% 100%',
  'maskPosition': 'center',
  'maskRepeat': 'no-repeat',
  '@supports (clip-path: polygon(0% 0%, 100% 0%, 0% 100%))': {
    ...polygons,
    [`&.${shapeClasses.morphEnabled}` as const]: {
      maskImage: 'none',
      transitionProperty: 'clip-path',
      transitionDuration: `var(${shapeTokens.morphDuration}, var(--md3e-shape-morph-duration, ${motionDuration('spatial', 'default')}))`,
      transitionTimingFunction: `var(${shapeTokens.morphEasing}, var(--md3e-shape-morph-easing, ${motionEasing('spatial', 'default')}))`,
    },
  },
  '@media (prefers-reduced-motion: reduce)': { [`&.${shapeClasses.root}` as const]: { transition: 'none' } },
  [`&.${shapeClasses.sizeSmall}` as const]: { inlineSize: `var(${shapeTokens.size}, 40px)` },
  [`&.${shapeClasses.sizeLarge}` as const]: { inlineSize: `var(${shapeTokens.size}, 120px)` },
  '& > img': {
    inlineSize: '100%',
    blockSize: '100%',
    // csstype's keyword-only ObjectFit omits CSS var(); keep the assertion limited to this property.
    objectFit: `var(${shapeTokens.imageObjectFit}, cover)` as NonNullable<StyleObject['objectFit']>,
    gridArea: '1 / 1',
  },
  '& > svg': {
    inlineSize: `var(${shapeTokens.iconSize}, 40%)`,
    blockSize: `var(${shapeTokens.iconSize}, 40%)`,
    fill: 'currentColor',
    gridArea: '1 / 1',
  },
  '@media (forced-colors: active)': {
    [`&.${shapeClasses.root}` as const]: {
      forcedColorAdjust: 'none',
      backgroundColor: 'CanvasText',
      color: 'Canvas',
    },
  },
} satisfies StyleObject;

export const shapeRoot = css`
  ${rootStyles}
`;
