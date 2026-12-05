/** Stable semantic classes. See docs/slots/fab.md. */
export const fabClasses = {
  root: 'md3e-Fab-root',
  icon: 'md3e-Fab-icon',
  sizeSmall: 'md3e-Fab-sizeSmall',
  sizeRegular: 'md3e-Fab-sizeRegular',
  sizeMedium: 'md3e-Fab-sizeMedium',
  sizeLarge: 'md3e-Fab-sizeLarge',
  colorPrimaryContainer: 'md3e-Fab-colorPrimaryContainer',
  colorSecondaryContainer: 'md3e-Fab-colorSecondaryContainer',
  colorTertiaryContainer: 'md3e-Fab-colorTertiaryContainer',
  colorPrimary: 'md3e-Fab-colorPrimary',
  colorSecondary: 'md3e-Fab-colorSecondary',
  colorTertiary: 'md3e-Fab-colorTertiary',
  colorSurface: 'md3e-Fab-colorSurface',
  lowered: 'md3e-Fab-lowered',
  disabled: 'md3e-Fab-disabled',
} as const;

export type FabClassKey = keyof typeof fabClasses;
