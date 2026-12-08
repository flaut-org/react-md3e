export const timelineOppositeContentTokens = {
  padding: '--md-comp-timeline-opposite-content-padding',
  color: '--md-comp-timeline-opposite-content-color',
  textAlign: '--md-comp-timeline-opposite-content-text-align',
  gutterBottom: '--md-comp-timeline-opposite-content-gutter-bottom',
  paragraphSpacing: '--md-comp-timeline-opposite-content-paragraph-spacing',
} as const;

export type TimelineOppositeContentTokenKey = keyof typeof timelineOppositeContentTokens;
