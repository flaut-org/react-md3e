export const timelineOppositeContentClasses = {
  root: 'md3e-TimelineOppositeContent-root',
  gutterBottom: 'md3e-TimelineOppositeContent-gutterBottom',
  paragraph: 'md3e-TimelineOppositeContent-paragraph',
} as const;

export type TimelineOppositeContentClassKey = keyof typeof timelineOppositeContentClasses;
