/** Public design controls. Defaults are consumed in extracted CSS, never assigned on descendants. */
export const cardActionAreaTokens = {
  minHeight: '--md-comp-card-action-area-min-height',
  stateLayerColor: '--md-comp-card-action-area-state-layer-color',
  hoverStateLayerOpacity: '--md-comp-card-action-area-hover-state-layer-opacity',
  focusStateLayerOpacity: '--md-comp-card-action-area-focus-state-layer-opacity',
  pressedStateLayerOpacity: '--md-comp-card-action-area-pressed-state-layer-opacity',
  focusOutlineColor: '--md-comp-card-action-area-focus-outline-color',
  focusOutlineWidth: '--md-comp-card-action-area-focus-outline-width',
  disabledContainerColor: '--md-comp-card-action-area-disabled-container-color',
  disabledColor: '--md-comp-card-action-area-disabled-color',
  disabledMediaOpacity: '--md-comp-card-action-area-disabled-media-opacity',
} as const;

export type CardActionAreaTokenKey = keyof typeof cardActionAreaTokens;
