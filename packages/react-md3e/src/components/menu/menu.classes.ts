/** Stable semantic classes. See docs/slots/menu.md. */
export const menuClasses = {
  root: 'md3e-Menu-root',
  positioner: 'md3e-Menu-positioner',
  paper: 'md3e-Menu-paper',
  list: 'md3e-Menu-list',
  backdrop: 'md3e-Menu-backdrop',
  trigger: 'md3e-Menu-trigger',
  variantStandard: 'md3e-Menu-variantStandard',
  variantVibrant: 'md3e-Menu-variantVibrant',
  layoutStandard: 'md3e-Menu-layoutStandard',
  layoutGrouped: 'md3e-Menu-layoutGrouped',
  density0: 'md3e-Menu-density0',
  densityMinus1: 'md3e-Menu-densityMinus1',
  densityMinus2: 'md3e-Menu-densityMinus2',
  densityMinus3: 'md3e-Menu-densityMinus3',
  disabled: 'md3e-Menu-disabled',
} as const;

export type MenuClassKey = keyof typeof menuClasses;
