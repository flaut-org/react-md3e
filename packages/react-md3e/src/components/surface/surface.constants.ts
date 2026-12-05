import type { SurfaceColor, SurfaceShape } from './surface.types';
import type { SurfaceClassKey } from './surface.classes';

/** Finite class-key selection shared by rendering and build-time styles; not public API. */
export const surfaceShapeClassKeys = {
  none: 'shapeNone',
  extraSmall: 'shapeExtraSmall',
  small: 'shapeSmall',
  medium: 'shapeMedium',
  large: 'shapeLarge',
  largeIncreased: 'shapeLargeIncreased',
  extraLarge: 'shapeExtraLarge',
  extraLargeIncreased: 'shapeExtraLargeIncreased',
  extraExtraLarge: 'shapeExtraExtraLarge',
  full: 'shapeFull',
} as const satisfies Record<SurfaceShape, SurfaceClassKey>;

export const surfaceColorClassKeys = {
  surface: 'colorSurface',
  surfaceDim: 'colorSurfaceDim',
  surfaceBright: 'colorSurfaceBright',
  surfaceContainerLowest: 'colorSurfaceContainerLowest',
  surfaceContainerLow: 'colorSurfaceContainerLow',
  surfaceContainer: 'colorSurfaceContainer',
  surfaceContainerHigh: 'colorSurfaceContainerHigh',
  surfaceContainerHighest: 'colorSurfaceContainerHighest',
  inverseSurface: 'colorInverseSurface',
  primary: 'colorPrimary',
  primaryContainer: 'colorPrimaryContainer',
  secondary: 'colorSecondary',
  secondaryContainer: 'colorSecondaryContainer',
  tertiary: 'colorTertiary',
  tertiaryContainer: 'colorTertiaryContainer',
  error: 'colorError',
  errorContainer: 'colorErrorContainer',
} as const satisfies Record<SurfaceColor, SurfaceClassKey>;
