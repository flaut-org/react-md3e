/** Group-owned geometry and outlines. Public values are inherited reads, never declared defaults. */
export const segmentedButtonTokens = {
  segmentMinInlineSize: '--md-comp-segmented-button-segment-min-inline-size',
  containerShape: '--md-comp-segmented-button-container-shape',
  outlineWidth: '--md-comp-segmented-button-outline-width',
  outlineColor: '--md-comp-segmented-button-outline-color',
  disabledOutlineColor: '--md-comp-segmented-button-disabled-outline-color',
} as const;

export type SegmentedButtonTokenKey = keyof typeof segmentedButtonTokens;
