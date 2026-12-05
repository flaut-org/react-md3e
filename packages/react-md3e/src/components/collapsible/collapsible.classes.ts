/** Stable semantic classes. See docs/slots/collapsible.md. */
export const collapsibleClasses = {
  root: 'md3e-Collapsible-root',
  trigger: 'md3e-Collapsible-trigger',
  wrapper: 'md3e-Collapsible-wrapper',
  wrapperInner: 'md3e-Collapsible-wrapperInner',
} as const;

export type CollapsibleClassKey = keyof typeof collapsibleClasses;
