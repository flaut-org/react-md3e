/** Stable semantic classes. See docs/slots/badge.md. */
export const badgeClasses = {
  root: 'md3e-Badge-root',
  badge: 'md3e-Badge-badge',
  anchored: 'md3e-Badge-anchored',
  small: 'md3e-Badge-small',
  large: 'md3e-Badge-large',
  invisible: 'md3e-Badge-invisible',
} as const;

export type BadgeClassKey = keyof typeof badgeClasses;
