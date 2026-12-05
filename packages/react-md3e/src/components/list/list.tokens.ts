/** Root layout and grouped-row design controls. See docs/slots/list.md. */
export const listTokens = {
  gap: '--md-comp-list-gap',
  paddingBlock: '--md-comp-list-padding-block',
  paddingInline: '--md-comp-list-padding-inline',
  innerCornerRadius: '--md-comp-list-inner-corner-radius',
  outerCornerRadius: '--md-comp-list-outer-corner-radius',
  expandedSegmentedItemContainerColor: '--md-comp-list-expand-expanded-list-item-segmented-container-color',
} as const;

export type ListTokenKey = keyof typeof listTokens;
