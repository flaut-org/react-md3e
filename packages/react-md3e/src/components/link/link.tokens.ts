/** Public design controls; existing values remain CSS fallbacks, not public defaults. */
export const linkTokens = {
  color: '--md-comp-link-color',
  underlineColor: '--md-comp-link-underline-color',
  underlineThickness: '--md-comp-link-underline-thickness',
  underlineOffset: '--md-comp-link-underline-offset',
  focusOutlineColor: '--md-comp-link-focus-outline-color',
  focusOutlineWidth: '--md-comp-link-focus-outline-width',
  focusOutlineOffset: '--md-comp-link-focus-outline-offset',
  disabledColor: '--md-comp-link-disabled-color',
  disabledOpacity: '--md-comp-link-disabled-opacity',
} as const;

export type LinkTokenKey = keyof typeof linkTokens;
