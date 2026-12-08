export const timelineItemClasses = {
  root: 'md3e-TimelineItem-root',
  positionRight: 'md3e-TimelineItem-positionRight',
  positionLeft: 'md3e-TimelineItem-positionLeft',
  positionAlternate: 'md3e-TimelineItem-positionAlternate',
  positionAlternateReverse: 'md3e-TimelineItem-positionAlternateReverse',
} as const;

export type TimelineItemClassKey = keyof typeof timelineItemClasses;
