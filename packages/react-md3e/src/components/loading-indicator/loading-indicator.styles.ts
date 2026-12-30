import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { shapePaths } from '../../tokens/shape-paths.generated';
import { createShapePolygon } from '../../styles/shape-morph';
import { color } from '../../styles/theme-tokens';
import { createLoadingPolygons } from './loading-indicator-geometry';
import type { StyleObject } from '../../styles/style-object.types';
import { loadingIndicatorClasses } from './loading-indicator.classes';
import { loadingIndicatorTokens } from './loading-indicator.tokens';

// Measured against the supplied recording and m3e 10b8db2; see docs/components/loading-indicator.md.
// Timing/angle data only. This loop must never inherit a spring that reverses its winding.
const sequence = ['softBurst', 'cookie9Sided', 'pentagon', 'pill', 'sunny', 'cookie4Sided', 'oval'] as const;
const positions = [0, 14, 29, 43, 57, 71, 83, 100] as const;
const angles = [0, 154, 309, 463, 617, 771, 926, 1080] as const;
const polygons = createLoadingPolygons(sequence, 'cookie4Sided');
const frames = Object.fromEntries(
  [...sequence, sequence[0]].map((name, index) => [
    `${positions[index]}%`,
    { clipPath: polygons[name], transform: `rotate(${angles[index]}deg) scale(0.842)` },
  ]),
) as Record<`${number}%`, { clipPath: string; transform: string }>;
const root = {
  ...nativeHidden,
  'display': 'inline-grid',
  'placeItems': 'center',
  'inlineSize': `var(${loadingIndicatorTokens.size}, var(--md-loading-indicator-size, 48px))`,
  'blockSize': 'max-content',
  'aspectRatio': '1',
  'boxSizing': 'border-box',
  'flexShrink': 0,
  'verticalAlign': 'middle',
  'borderRadius': `var(${loadingIndicatorTokens.borderRadius}, var(--md-sys-shape-corner-full, 9999px))`,
  'color': `var(${loadingIndicatorTokens.color}, var(--md-loading-indicator-color, ${color('primary')}))`,
  [`&:where(.${loadingIndicatorClasses.colorSecondary})` as const]: {
    color: `var(${loadingIndicatorTokens.color}, var(--md-loading-indicator-color, ${color('secondary')}))`,
  },
  [`&:where(.${loadingIndicatorClasses.colorTertiary})` as const]: {
    color: `var(${loadingIndicatorTokens.color}, var(--md-loading-indicator-color, ${color('tertiary')}))`,
  },
  [`&:where(.${loadingIndicatorClasses.colorInherit})` as const]: {
    color: `var(${loadingIndicatorTokens.color}, inherit)`,
  },
  [`&.${loadingIndicatorClasses.contained}` as const]: {
    backgroundColor: `var(${loadingIndicatorTokens.containerColor}, var(--md-loading-indicator-container-color, ${color('primaryContainer')}))`,
    color: `var(${loadingIndicatorTokens.color}, var(--md-loading-indicator-color, ${color('onPrimaryContainer')}))`,
  },
  [`&.${loadingIndicatorClasses.contained}:where(.${loadingIndicatorClasses.colorSecondary})` as const]: {
    backgroundColor: `var(${loadingIndicatorTokens.containerColor}, var(--md-loading-indicator-container-color, ${color('secondaryContainer')}))`,
    color: `var(${loadingIndicatorTokens.color}, var(--md-loading-indicator-color, ${color('onSecondaryContainer')}))`,
  },
  [`&.${loadingIndicatorClasses.contained}:where(.${loadingIndicatorClasses.colorTertiary})` as const]: {
    backgroundColor: `var(${loadingIndicatorTokens.containerColor}, var(--md-loading-indicator-container-color, ${color('tertiaryContainer')}))`,
    color: `var(${loadingIndicatorTokens.color}, var(--md-loading-indicator-color, ${color('onTertiaryContainer')}))`,
  },
  [`&.${loadingIndicatorClasses.contained}:where(.${loadingIndicatorClasses.colorInherit})` as const]: {
    color: `var(${loadingIndicatorTokens.color}, inherit)`,
  },
  [`&.${loadingIndicatorClasses.determinate} .${loadingIndicatorClasses.rotor}` as const]: {
    animation: 'none',
    transform: 'rotate(calc(-180deg * var(--_loading-progress)))',
  },
  [`&.${loadingIndicatorClasses.determinate} .${loadingIndicatorClasses.shape}` as const]: {
    animation: 'md3-loading-controlled 1s linear both paused',
    animationDelay: 'calc(-1s * var(--_loading-progress))',
    transform: 'none',
  },
  '@keyframes md3-loading-controlled': {
    from: { clipPath: createShapePolygon(shapePaths.circle, true) },
    to: { clipPath: createShapePolygon(shapePaths.softBurst, true) },
  },
  '@media (prefers-reduced-motion: reduce)': {
    [`&.${loadingIndicatorClasses.indeterminate} .${loadingIndicatorClasses.rotor}, &.${loadingIndicatorClasses.indeterminate} .${loadingIndicatorClasses.shape}` as const]:
      {
        animation: 'none',
      },
  },
  '@media (forced-colors: active)': {
    color: 'CanvasText',
    [`&.${loadingIndicatorClasses.contained}` as const]: {
      backgroundColor: 'Canvas',
      color: 'CanvasText',
      border: '1px solid CanvasText',
    },
    [`& .${loadingIndicatorClasses.shape}` as const]: { backgroundColor: 'CanvasText' },
  },
} satisfies StyleObject;
const rotor = {
  'display': 'grid',
  'placeItems': 'center',
  'inlineSize': '79.1667%',
  'aspectRatio': '1',
  'animation': 'md3-loading-turn 4666ms linear infinite',
  '@keyframes md3-loading-turn': { to: { transform: 'rotate(360deg)' } },
} satisfies StyleObject;
const morph = {
  'inlineSize': '100%',
  'blockSize': '100%',
  'backgroundColor': 'currentColor',
  'clipPath': polygons.softBurst,
  'transform': 'scale(0.842)',
  'animation': 'md3-loading-morph 4666ms cubic-bezier(0.34, 0.88, 0.34, 1) infinite',
  '@keyframes md3-loading-morph': frames,
} satisfies StyleObject;

export const loadingRoot = css`
  ${root}
`;
export const loadingRotor = css`
  ${rotor}
`;
export const loadingMorph = css`
  ${morph}
`;
