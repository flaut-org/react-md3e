/** Stable semantic classes. See docs/slots/dialog-title.md. */
export const dialogTitleClasses = {
  root: 'md3e-DialogTitle-root',
  icon: 'md3e-DialogTitle-icon',
  hasIcon: 'md3e-DialogTitle-hasIcon',
} as const;

export type DialogTitleClassKey = keyof typeof dialogTitleClasses;
