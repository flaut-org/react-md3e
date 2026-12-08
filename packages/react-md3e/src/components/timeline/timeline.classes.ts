export const timelineClasses = {
  root: 'md3e-Timeline-root',
  positionRight: 'md3e-Timeline-positionRight',
  positionLeft: 'md3e-Timeline-positionLeft',
  positionAlternate: 'md3e-Timeline-positionAlternate',
  positionAlternateReverse: 'md3e-Timeline-positionAlternateReverse',
} as const;

export type TimelineClassKey = keyof typeof timelineClasses;
