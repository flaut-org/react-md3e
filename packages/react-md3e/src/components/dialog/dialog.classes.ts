/** Stable semantic classes. See docs/slots/dialog.md. */
export const dialogClasses = {
  root: 'md3e-Dialog-root',
  backdrop: 'md3e-Dialog-backdrop',
  container: 'md3e-Dialog-container',
  paper: 'md3e-Dialog-paper',
  fullScreen: 'md3e-Dialog-fullScreen',
  fullWidth: 'md3e-Dialog-fullWidth',
  scrollPaper: 'md3e-Dialog-scrollPaper',
  scrollBody: 'md3e-Dialog-scrollBody',
  maxWidthXs: 'md3e-Dialog-maxWidthXs',
  maxWidthSm: 'md3e-Dialog-maxWidthSm',
  maxWidthMd: 'md3e-Dialog-maxWidthMd',
  maxWidthLg: 'md3e-Dialog-maxWidthLg',
  maxWidthXl: 'md3e-Dialog-maxWidthXl',
  maxWidthFalse: 'md3e-Dialog-maxWidthFalse',
} as const;

export type DialogClassKey = keyof typeof dialogClasses;
