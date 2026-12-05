/** Inherited layout controls; IconButton/Menu retain their own visual token contracts. */
export const toolbarOverflowTokens = {
  itemSpacing: '--md-comp-toolbar-overflow-item-spacing',
  verticalActionMinBlockSize: '--md-comp-toolbar-overflow-vertical-action-min-block-size',
} as const;

export type ToolbarOverflowTokenKey = keyof typeof toolbarOverflowTokens;
