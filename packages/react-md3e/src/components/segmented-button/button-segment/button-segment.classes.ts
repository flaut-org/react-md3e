/** Stable semantic classes. See docs/slots/button-segment.md. */
export const buttonSegmentClasses = {
  root: 'md3e-ButtonSegment-root',
  container: 'md3e-ButtonSegment-container',
  ripple: 'md3e-ButtonSegment-ripple',
  content: 'md3e-ButtonSegment-content',
  iconContainer: 'md3e-ButtonSegment-iconContainer',
  selectedIcon: 'md3e-ButtonSegment-selectedIcon',
  icon: 'md3e-ButtonSegment-icon',
  label: 'md3e-ButtonSegment-label',
  input: 'md3e-ButtonSegment-input',
  selected: 'md3e-ButtonSegment-selected',
  disabled: 'md3e-ButtonSegment-disabled',
  readOnly: 'md3e-ButtonSegment-readOnly',
  iconOnly: 'md3e-ButtonSegment-iconOnly',
  leadingIcon: 'md3e-ButtonSegment-leadingIcon',
  hideSelectionIndicator: 'md3e-ButtonSegment-hideSelectionIndicator',
} as const;

export type ButtonSegmentClassKey = keyof typeof buttonSegmentClasses;
