export const accordionClasses = {
  root: 'md3e-Accordion-root',
  heading: 'md3e-Accordion-heading',
  transition: 'md3e-Accordion-transition',
  region: 'md3e-Accordion-region',
  expanded: 'md3e-Accordion-expanded',
  disabled: 'md3e-Accordion-disabled',
  gutters: 'md3e-Accordion-gutters',
  rounded: 'md3e-Accordion-rounded',
} as const;

export type AccordionClassKey = keyof typeof accordionClasses;
