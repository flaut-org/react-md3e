export const timelineDotTokens = {
  size: '--md-comp-timeline-dot-size',
  padding: '--md-comp-timeline-dot-padding',
  borderWidth: '--md-comp-timeline-dot-border-width',
  blockMargin: '--md-comp-timeline-dot-block-margin',
  backgroundColor: '--md-comp-timeline-dot-background-color',
  color: '--md-comp-timeline-dot-color',
  borderColor: '--md-comp-timeline-dot-border-color',
  shadow: '--md-comp-timeline-dot-shadow',
} as const;

export type TimelineDotTokenKey = keyof typeof timelineDotTokens;
