/** Supported DialogActions design controls. See docs/slots/dialog-actions.md. */
export const dialogActionsTokens = {
  gap: '--md-comp-dialog-actions-gap',
  justifyContent: '--md-comp-dialog-actions-justify-content',
  alignItems: '--md-comp-dialog-actions-align-items',
  minHeight: '--md-comp-dialog-actions-min-height',
  paddingInline: '--md-comp-dialog-actions-padding-inline',
  paddingBlock: '--md-comp-dialog-actions-padding-block',
  paddingBlockStart: '--md-comp-dialog-actions-padding-block-start',
  paddingBlockEnd: '--md-comp-dialog-actions-padding-block-end',
} as const;

export type DialogActionsTokenKey = keyof typeof dialogActionsTokens;
