/** Stable semantic classes. See docs/slots/tab.md. */
export const tabClasses = {
  root: 'md3e-Tab-root',
  content: 'md3e-Tab-content',
  icon: 'md3e-Tab-icon',
  label: 'md3e-Tab-label',
  badge: 'md3e-Tab-badge',
  ripple: 'md3e-Tab-ripple',
  focusRing: 'md3e-Tab-focusRing',
  selected: 'md3e-Tab-selected',
  disabled: 'md3e-Tab-disabled',
  withIcon: 'md3e-Tab-withIcon',
  withLabel: 'md3e-Tab-withLabel',
  iconPositionTop: 'md3e-Tab-iconPositionTop',
  iconPositionStart: 'md3e-Tab-iconPositionStart',
} as const;

export type TabClassKey = keyof typeof tabClasses;
