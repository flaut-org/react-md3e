export const accordionActionsTokens = {
  padding: '--md-comp-accordion-actions-padding',
  spacing: '--md-comp-accordion-actions-spacing',
} as const;

export type AccordionActionsTokenKey = keyof typeof accordionActionsTokens;
