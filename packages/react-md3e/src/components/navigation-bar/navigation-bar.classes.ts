/** Stable semantic classes. See docs/slots/navigation-bar.md. */
export const navigationBarClasses = {
  root: 'md3e-NavigationBar-root',
  items: 'md3e-NavigationBar-items',
  flexible: 'md3e-NavigationBar-flexible',
  baseline: 'md3e-NavigationBar-baseline',
  iconPositionTop: 'md3e-NavigationBar-iconPositionTop',
  iconPositionStart: 'md3e-NavigationBar-iconPositionStart',
  iconPositionAuto: 'md3e-NavigationBar-iconPositionAuto',
  positionStatic: 'md3e-NavigationBar-positionStatic',
  positionFixed: 'md3e-NavigationBar-positionFixed',
  positionSticky: 'md3e-NavigationBar-positionSticky',
} as const;

export type NavigationBarClassKey = keyof typeof navigationBarClasses;
