/** Group-owned design controls. Public values are inherited reads, never declared defaults. */
export const buttonGroupTokens = {
  maxInlineSize: '--md-comp-button-group-max-inline-size',
  gap: '--md-comp-button-group-gap',
  connectedGap: '--md-comp-button-group-connected-gap',
  standardGap: '--md-comp-button-group-standard-gap',
  buttonMinInlineSize: '--md-comp-button-group-button-min-inline-size',
  buttonFlexGrow: '--md-comp-button-group-button-flex-grow',
  activeButtonFlexGrow: '--md-comp-button-group-active-button-flex-grow',
  adjacentButtonFlexGrow: '--md-comp-button-group-adjacent-button-flex-grow',
  connectedCornerSize: '--md-comp-button-group-connected-corner-size',
  connectedOuterCornerSize: '--md-comp-button-group-connected-outer-corner-size',
  connectedSelectedCornerSize: '--md-comp-button-group-connected-selected-corner-size',
} as const;

export type ButtonGroupTokenKey = keyof typeof buttonGroupTokens;
