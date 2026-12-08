export const accordionSummaryTokens = {
  minHeight: '--md-comp-accordion-summary-min-height',
  expandedMinHeight: '--md-comp-accordion-summary-expanded-min-height',
  paddingInline: '--md-comp-accordion-summary-padding-inline',
  gap: '--md-comp-accordion-summary-gap',
  iconSize: '--md-comp-accordion-summary-icon-size',
} as const;

export type AccordionSummaryTokenKey = keyof typeof accordionSummaryTokens;
