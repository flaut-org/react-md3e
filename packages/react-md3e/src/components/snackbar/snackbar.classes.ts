/** Stable semantic classes. See docs/slots/snackbar.md. */
export const snackbarClasses = {
  root: 'md3e-Snackbar-root',
  content: 'md3e-Snackbar-content',
  message: 'md3e-Snackbar-message',
  action: 'md3e-Snackbar-action',
  portal: 'md3e-Snackbar-portal',
  closeButton: 'md3e-Snackbar-closeButton',
  closeIcon: 'md3e-Snackbar-closeIcon',
  anchorTop: 'md3e-Snackbar-anchorTop',
  anchorBottom: 'md3e-Snackbar-anchorBottom',
  anchorLeft: 'md3e-Snackbar-anchorLeft',
  anchorCenter: 'md3e-Snackbar-anchorCenter',
  anchorRight: 'md3e-Snackbar-anchorRight',
} as const;

export type SnackbarClassKey = keyof typeof snackbarClasses;
