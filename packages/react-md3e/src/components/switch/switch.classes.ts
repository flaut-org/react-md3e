/** Stable semantic classes. See docs/slots/switch.md. */
export const switchClasses = {
  root: 'md3e-Switch-root',
  switchBase: 'md3e-Switch-switchBase',
  track: 'md3e-Switch-track',
  thumb: 'md3e-Switch-thumb',
  ripple: 'md3e-Switch-ripple',
  icon: 'md3e-Switch-icon',
} as const;

export type SwitchClassKey = keyof typeof switchClasses;
