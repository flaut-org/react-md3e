/** Inherited group layout controls. Radio owns each control's visual skin. */
export const radioGroupTokens = {
  gap: '--md-comp-radio-group-gap',
} as const;

export type RadioGroupTokenKey = keyof typeof radioGroupTokens;
