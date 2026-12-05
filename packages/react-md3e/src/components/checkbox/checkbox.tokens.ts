/** Inheritable design controls. See docs/slots/checkbox.md for scope and fallbacks. */
export const checkboxTokens = {
  touchTargetSize: '--md-comp-checkbox-touch-target-size',
  stateLayerInset: '--md-comp-checkbox-state-layer-inset',
  indicatorSize: '--md-comp-checkbox-indicator-size',
  indicatorBorderRadius: '--md-comp-checkbox-indicator-border-radius',
  indicatorOutlineWidth: '--md-comp-checkbox-indicator-outline-width',
  indicatorColor: '--md-comp-checkbox-indicator-color',
  selectedIndicatorColor: '--md-comp-checkbox-selected-indicator-color',
  errorIndicatorColor: '--md-comp-checkbox-error-indicator-color',
  disabledIndicatorColor: '--md-comp-checkbox-disabled-indicator-color',
  markColor: '--md-comp-checkbox-mark-color',
  errorMarkColor: '--md-comp-checkbox-error-mark-color',
  disabledMarkColor: '--md-comp-checkbox-disabled-mark-color',
  stateLayerColor: '--md-comp-checkbox-state-layer-color',
  selectedStateLayerColor: '--md-comp-checkbox-selected-state-layer-color',
  errorStateLayerColor: '--md-comp-checkbox-error-state-layer-color',
  hoverStateLayerOpacity: '--md-comp-checkbox-hover-state-layer-opacity',
  pressedStateLayerOpacity: '--md-comp-checkbox-pressed-state-layer-opacity',
  focusOutlineColor: '--md-comp-checkbox-focus-outline-color',
  focusOutlineWidth: '--md-comp-checkbox-focus-outline-width',
  focusOutlineOffset: '--md-comp-checkbox-focus-outline-offset',
} as const;

export type CheckboxTokenKey = keyof typeof checkboxTokens;
