export const timelineContentTokens = {
  padding: '--md-comp-timeline-content-padding',
  color: '--md-comp-timeline-content-color',
  textAlign: '--md-comp-timeline-content-text-align',
  gutterBottom: '--md-comp-timeline-content-gutter-bottom',
  paragraphSpacing: '--md-comp-timeline-content-paragraph-spacing',
} as const;

export type TimelineContentTokenKey = keyof typeof timelineContentTokens;
