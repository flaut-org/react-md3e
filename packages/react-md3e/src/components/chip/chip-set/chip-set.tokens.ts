/** ChipSet design controls. Defaults remain CSS fallbacks on the actual Toolbar root. */
export const chipSetTokens = {
  columnGap: '--md-comp-chip-set-column-gap',
  rowGap: '--md-comp-chip-set-row-gap',
  paddingBlock: '--md-comp-chip-set-padding-block',
  focusIndicatorColor: '--md-comp-chip-set-focus-indicator-color',
  focusIndicatorWidth: '--md-comp-chip-set-focus-indicator-width',
  focusIndicatorOffset: '--md-comp-chip-set-focus-indicator-offset',
} as const;

export type ChipSetTokenKey = keyof typeof chipSetTokens;
