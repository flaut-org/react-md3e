export const timelineDotClasses = {
  root: 'md3e-TimelineDot-root',
  filled: 'md3e-TimelineDot-filled',
  outlined: 'md3e-TimelineDot-outlined',
  filledGrey: 'md3e-TimelineDot-filledGrey',
  filledPrimary: 'md3e-TimelineDot-filledPrimary',
  filledSecondary: 'md3e-TimelineDot-filledSecondary',
  outlinedGrey: 'md3e-TimelineDot-outlinedGrey',
  outlinedPrimary: 'md3e-TimelineDot-outlinedPrimary',
  outlinedSecondary: 'md3e-TimelineDot-outlinedSecondary',
  colorGrey: 'md3e-TimelineDot-colorGrey',
  colorInherit: 'md3e-TimelineDot-colorInherit',
  colorPrimary: 'md3e-TimelineDot-colorPrimary',
  colorSecondary: 'md3e-TimelineDot-colorSecondary',
  colorError: 'md3e-TimelineDot-colorError',
  colorInfo: 'md3e-TimelineDot-colorInfo',
  colorSuccess: 'md3e-TimelineDot-colorSuccess',
  colorWarning: 'md3e-TimelineDot-colorWarning',
} as const;

export type TimelineDotClassKey = keyof typeof timelineDotClasses;
