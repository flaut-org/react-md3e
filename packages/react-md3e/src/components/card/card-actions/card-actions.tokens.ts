/** Inherited design controls; library CSS only consumes these names through fallbacks. */
export const cardActionsTokens = {
  padding: '--md-comp-card-actions-padding',
  gap: '--md-comp-card-actions-gap',
  alignItems: '--md-comp-card-actions-align-items',
  justifyContent: '--md-comp-card-actions-justify-content',
} as const;

export type CardActionsTokenKey = keyof typeof cardActionsTokens;
