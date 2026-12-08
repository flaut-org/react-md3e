export const timelineContentClasses = {
  root: 'md3e-TimelineContent-root',
  gutterBottom: 'md3e-TimelineContent-gutterBottom',
  paragraph: 'md3e-TimelineContent-paragraph',
} as const;

export type TimelineContentClassKey = keyof typeof timelineContentClasses;
