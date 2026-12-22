import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, typography } from '../../styles/theme-tokens';
import { surfaceColorStyles } from '../../styles/surface-colors';
import { elevationShadow, shadowColors } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { surfaceClasses } from './surface.classes';
import { surfaceColorClassKeys } from './surface.constants';
import { surfaceTokens } from './surface.tokens';
import type { SurfaceColor } from './surface.types';

const colors = Object.fromEntries(
  Object.entries(surfaceColorStyles()).map(([selector, pair]) => {
    const role = selector.match(/\[data-color='([^']+)'\]/)?.[1];

    if (!role || !Object.hasOwn(surfaceColorClassKeys, role)) {
      throw new TypeError('Unknown Surface color role during CSS extraction.');
    }

    return [
      `&.${surfaceClasses[surfaceColorClassKeys[role as SurfaceColor]]}`,
      { '--_surface-container': pair.backgroundColor, '--_surface-color': pair.color } satisfies StyleObject,
    ];
  }),
) as Record<`&.${string}`, StyleObject>;

const rootStyles = {
  ...typography('bodyLarge'),
  ...shadowColors,
  '--_surface-container': color('surface'),
  '--_surface-color': color('onSurface'),
  '--_surface-radius': 'var(--md-sys-shape-corner-medium, 12px)',
  'display': 'block',
  'boxSizing': 'border-box',
  'minInlineSize': 0,
  'borderStyle': 'solid',
  'borderWidth': `var(${surfaceTokens.outlineWidth}, 0px)`,
  'borderColor': `var(${surfaceTokens.outlineColor}, transparent)`,
  'borderRadius': `var(${surfaceTokens.borderRadius}, var(--_surface-radius))`,
  'backgroundColor': `var(${surfaceTokens.containerColor}, var(--_surface-container))`,
  'color': `var(${surfaceTokens.color}, var(--_surface-color))`,
  'boxShadow': `var(${surfaceTokens.elevation0Shadow}, var(${surfaceTokens.boxShadow}, none))`,
  ...colors,
  ...nativeHidden,
  [`&.${surfaceClasses.shapeNone}` as const]: { '--_surface-radius': '0px' },
  [`&.${surfaceClasses.shapeExtraSmall}` as const]: {
    '--_surface-radius': 'var(--md-sys-shape-corner-extra-small, 4px)',
  },
  [`&.${surfaceClasses.shapeSmall}` as const]: { '--_surface-radius': 'var(--md-sys-shape-corner-small, 8px)' },
  [`&.${surfaceClasses.shapeLarge}` as const]: { '--_surface-radius': 'var(--md-sys-shape-corner-large, 16px)' },
  [`&.${surfaceClasses.shapeLargeIncreased}` as const]: {
    '--_surface-radius': 'var(--md-sys-shape-corner-large-increased, 20px)',
  },
  [`&.${surfaceClasses.shapeExtraLarge}` as const]: {
    '--_surface-radius': 'var(--md-sys-shape-corner-extra-large, 28px)',
  },
  [`&.${surfaceClasses.shapeExtraLargeIncreased}` as const]: {
    '--_surface-radius': 'var(--md-sys-shape-corner-extra-large-increased, 32px)',
  },
  [`&.${surfaceClasses.shapeExtraExtraLarge}` as const]: {
    '--_surface-radius': 'var(--md-sys-shape-corner-extra-extra-large, 48px)',
  },
  [`&.${surfaceClasses.shapeFull}` as const]: { '--_surface-radius': 'var(--md-sys-shape-corner-full, 9999px)' },
  [`&.${surfaceClasses.elevation1}` as const]: {
    boxShadow: `var(${surfaceTokens.elevation1Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(1)}))`,
  },
  [`&.${surfaceClasses.elevation2}` as const]: {
    boxShadow: `var(${surfaceTokens.elevation2Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(2)}))`,
  },
  [`&.${surfaceClasses.elevation3}` as const]: {
    boxShadow: `var(${surfaceTokens.elevation3Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(3)}))`,
  },
  [`&.${surfaceClasses.elevation4}` as const]: {
    boxShadow: `var(${surfaceTokens.elevation4Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(4)}))`,
  },
  [`&.${surfaceClasses.elevation5}` as const]: {
    boxShadow: `var(${surfaceTokens.elevation5Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(5)}))`,
  },
  [`&.${surfaceClasses.outlined}` as const]: {
    backgroundColor: `var(${surfaceTokens.outlinedContainerColor}, var(${surfaceTokens.containerColor}, var(--_surface-container)))`,
    color: `var(${surfaceTokens.outlinedColor}, var(${surfaceTokens.color}, var(--_surface-color)))`,
    borderWidth: `var(${surfaceTokens.outlineWidth}, 1px)`,
    borderColor: `var(${surfaceTokens.outlineColor}, ${color('outlineVariant')})`,
  },
  [`&.${surfaceClasses.clip}` as const]: { overflow: 'hidden' },
  '@media (forced-colors: active)': {
    [`&.${surfaceClasses.root}` as const]: {
      backgroundColor: 'Canvas',
      color: 'CanvasText',
      border: '1px solid CanvasText',
      boxShadow: 'none',
    },
  },
} satisfies StyleObject;

export const surfaceRoot = css`
  ${rootStyles}
`;
