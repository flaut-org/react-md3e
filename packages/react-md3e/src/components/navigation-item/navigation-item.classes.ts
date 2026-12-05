/** Stable semantic classes. See docs/slots/navigation-item.md. */
export const navigationItemClasses = {
  root: 'md3e-NavigationItem-root',
  label: 'md3e-NavigationItem-label',
  surface: 'md3e-NavigationItem-surface',
  indicator: 'md3e-NavigationItem-indicator',
  icon: 'md3e-NavigationItem-icon',
  bottomLabel: 'md3e-NavigationItem-bottomLabel',
  badge: 'md3e-NavigationItem-badge',
  ripple: 'md3e-NavigationItem-ripple',
  focusRing: 'md3e-NavigationItem-focusRing',
  inlineFocusRing: 'md3e-NavigationItem-inlineFocusRing',
  selected: 'md3e-NavigationItem-selected',
  disabled: 'md3e-NavigationItem-disabled',
  withIcon: 'md3e-NavigationItem-withIcon',
  withLabel: 'md3e-NavigationItem-withLabel',
  link: 'md3e-NavigationItem-link',
  rippleDisabled: 'md3e-NavigationItem-rippleDisabled',
} as const;

export type NavigationItemClassKey = keyof typeof navigationItemClasses;
