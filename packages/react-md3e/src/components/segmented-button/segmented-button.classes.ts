/** Stable semantic classes. See docs/slots/segmented-button.md. */
export const segmentedButtonClasses = {
  root: 'md3e-SegmentedButton-root',
  fullWidth: 'md3e-SegmentedButton-fullWidth',
} as const;

export type SegmentedButtonClassKey = keyof typeof segmentedButtonClasses;
