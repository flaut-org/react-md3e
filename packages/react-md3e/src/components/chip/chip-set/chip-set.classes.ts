/** Stable semantic classes. See docs/slots/chip-set.md. */
export const chipSetClasses = {
  root: 'md3e-ChipSet-root',
} as const;

export type ChipSetClassKey = keyof typeof chipSetClasses;
