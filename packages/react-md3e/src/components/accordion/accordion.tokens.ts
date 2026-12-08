export const accordionTokens = {
  containerColor: '--md-comp-accordion-container-color',
  contentColor: '--md-comp-accordion-content-color',
  shape: '--md-comp-accordion-shape',
  expandedSpacing: '--md-comp-accordion-expanded-spacing',
  dividerColor: '--md-comp-accordion-divider-color',
  heightTransition: '--md-comp-accordion-height-transition',
  boxShadow: '--md-comp-accordion-box-shadow',
} as const;

export type AccordionTokenKey = keyof typeof accordionTokens;
