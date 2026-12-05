/** Card-owned state controls; resting skin and shape are delegated to Surface tokens. */
export const cardTokens = {
  disabledContainerColor: '--md-comp-card-disabled-container-color',
  focusOutlineColor: '--md-comp-card-focus-outline-color',
  hoverBoxShadow: '--md-comp-card-hover-box-shadow',
  elevatedHoverBoxShadow: '--md-comp-card-elevated-hover-box-shadow',
  draggedBoxShadow: '--md-comp-card-dragged-box-shadow',
  elevatedDraggedBoxShadow: '--md-comp-card-elevated-dragged-box-shadow',
} as const;

export type CardTokenKey = keyof typeof cardTokens;
