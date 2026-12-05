/** Connected geometry controls. Button and Menu retain their own visual skin. */
export const splitButtonTokens = {
  gap: '--md-comp-split-button-gap',
  primaryPaddingInlineStart: '--md-comp-split-button-primary-padding-inline-start',
  primaryPaddingInlineEnd: '--md-comp-split-button-primary-padding-inline-end',
  menuButtonPaddingInline: '--md-comp-split-button-menu-button-padding-inline',
  outerShape: '--md-comp-split-button-outer-shape',
  innerShape: '--md-comp-split-button-inner-shape',
  interactiveInnerShape: '--md-comp-split-button-interactive-inner-shape',
  expandedInnerShape: '--md-comp-split-button-expanded-inner-shape',
  iconSize: '--md-comp-split-button-icon-size',
  closedIconOffset: '--md-comp-split-button-closed-icon-offset',
  iconStrokeWidth: '--md-comp-split-button-icon-stroke-width',
} as const;

export type SplitButtonTokenKey = keyof typeof splitButtonTokens;
