/** Inheritable design controls. See docs/slots/radio.md for scope and fallbacks. */
export const radioTokens = {
  touchTargetSize: '--md-comp-radio-touch-target-size',
  stateLayerInset: '--md-comp-radio-state-layer-inset',
  indicatorSize: '--md-comp-radio-indicator-size',
  indicatorOutlineWidth: '--md-comp-radio-indicator-outline-width',
  dotSize: '--md-comp-radio-dot-size',
  indicatorColor: '--md-comp-radio-indicator-color',
  selectedIndicatorColor: '--md-comp-radio-selected-indicator-color',
  errorIndicatorColor: '--md-comp-radio-error-indicator-color',
  disabledIndicatorColor: '--md-comp-radio-disabled-indicator-color',
  stateLayerColor: '--md-comp-radio-state-layer-color',
  selectedStateLayerColor: '--md-comp-radio-selected-state-layer-color',
  errorStateLayerColor: '--md-comp-radio-error-state-layer-color',
  hoverStateLayerOpacity: '--md-comp-radio-hover-state-layer-opacity',
  pressedStateLayerOpacity: '--md-comp-radio-pressed-state-layer-opacity',
  focusOutlineColor: '--md-comp-radio-focus-outline-color',
  focusOutlineWidth: '--md-comp-radio-focus-outline-width',
  focusOutlineOffset: '--md-comp-radio-focus-outline-offset',
} as const;

export type RadioTokenKey = keyof typeof radioTokens;
