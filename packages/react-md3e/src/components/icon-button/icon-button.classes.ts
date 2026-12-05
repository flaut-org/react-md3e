/** Stable semantic parts and render-known states; compiled class hashes stay private. */
export const iconButtonClasses = {
  root: 'md3e-IconButton-root',
  container: 'md3e-IconButton-container',
  icon: 'md3e-IconButton-icon',
  filled: 'md3e-IconButton-filled',
  tonal: 'md3e-IconButton-tonal',
  outlined: 'md3e-IconButton-outlined',
  standard: 'md3e-IconButton-standard',
  sizeExtraSmall: 'md3e-IconButton-sizeExtraSmall',
  sizeSmall: 'md3e-IconButton-sizeSmall',
  sizeMedium: 'md3e-IconButton-sizeMedium',
  sizeLarge: 'md3e-IconButton-sizeLarge',
  sizeExtraLarge: 'md3e-IconButton-sizeExtraLarge',
  widthNarrow: 'md3e-IconButton-widthNarrow',
  widthDefault: 'md3e-IconButton-widthDefault',
  widthWide: 'md3e-IconButton-widthWide',
  round: 'md3e-IconButton-round',
  square: 'md3e-IconButton-square',
  selected: 'md3e-IconButton-selected',
  unselected: 'md3e-IconButton-unselected',
  disabled: 'md3e-IconButton-disabled',
} as const;

export type IconButtonClassKey = keyof typeof iconButtonClasses;
