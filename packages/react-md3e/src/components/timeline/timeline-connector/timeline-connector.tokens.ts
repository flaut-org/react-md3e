export const timelineConnectorTokens = {
  color: '--md-comp-timeline-connector-color',
  thickness: '--md-comp-timeline-connector-thickness',
} as const;

export type TimelineConnectorTokenKey = keyof typeof timelineConnectorTokens;
