export const accordionSummaryClasses = {
  root: 'md3e-AccordionSummary-root',
  content: 'md3e-AccordionSummary-content',
  expandIconWrapper: 'md3e-AccordionSummary-expandIconWrapper',
  expanded: 'md3e-AccordionSummary-expanded',
  disabled: 'md3e-AccordionSummary-disabled',
  gutters: 'md3e-AccordionSummary-gutters',
} as const;

export type AccordionSummaryClassKey = keyof typeof accordionSummaryClasses;
