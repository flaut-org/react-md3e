/** Stable semantic classes. See docs/slots/tooltip.md. */
export const tooltipClasses = {
  root: 'md3e-Tooltip-root',
  popper: 'md3e-Tooltip-popper',
  tooltip: 'md3e-Tooltip-tooltip',
  scrollport: 'md3e-Tooltip-scrollport',
  arrow: 'md3e-Tooltip-arrow',
  headline: 'md3e-Tooltip-headline',
  body: 'md3e-Tooltip-body',
  actions: 'md3e-Tooltip-actions',
  trigger: 'md3e-Tooltip-trigger',
  plain: 'md3e-Tooltip-plain',
  rich: 'md3e-Tooltip-rich',
  open: 'md3e-Tooltip-open',
  disabled: 'md3e-Tooltip-disabled',
  persistent: 'md3e-Tooltip-persistent',
  noninteractive: 'md3e-Tooltip-noninteractive',
  withArrow: 'md3e-Tooltip-withArrow',
} as const;

export type TooltipClassKey = keyof typeof tooltipClasses;
