/** Stable semantic classes. See docs/slots/extended-fab.md. */
export const extendedFabClasses = {
  root: 'md3e-ExtendedFab-root',
  icon: 'md3e-ExtendedFab-icon',
  label: 'md3e-ExtendedFab-label',
  sizeSmall: 'md3e-ExtendedFab-sizeSmall',
  sizeMedium: 'md3e-ExtendedFab-sizeMedium',
  sizeLarge: 'md3e-ExtendedFab-sizeLarge',
  colorPrimaryContainer: 'md3e-ExtendedFab-colorPrimaryContainer',
  colorSecondaryContainer: 'md3e-ExtendedFab-colorSecondaryContainer',
  colorTertiaryContainer: 'md3e-ExtendedFab-colorTertiaryContainer',
  colorPrimary: 'md3e-ExtendedFab-colorPrimary',
  colorSecondary: 'md3e-ExtendedFab-colorSecondary',
  colorTertiary: 'md3e-ExtendedFab-colorTertiary',
  colorSurface: 'md3e-ExtendedFab-colorSurface',
  expanded: 'md3e-ExtendedFab-expanded',
  collapsed: 'md3e-ExtendedFab-collapsed',
  lowered: 'md3e-ExtendedFab-lowered',
  disabled: 'md3e-ExtendedFab-disabled',
} as const;

export type ExtendedFabClassKey = keyof typeof extendedFabClasses;
