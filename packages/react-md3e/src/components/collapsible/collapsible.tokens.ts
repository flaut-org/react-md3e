/** Inherited design controls. See docs/slots/collapsible.md for value shapes and reduced motion. */
export const collapsibleTokens = {
  overflow: '--md-comp-collapsible-overflow',
  heightTransition: '--md-comp-collapsible-height-transition',
  opacityTransition: '--md-comp-collapsible-opacity-transition',
} as const;

export type CollapsibleTokenKey = keyof typeof collapsibleTokens;
