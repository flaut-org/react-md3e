/** Range-picker-owned layout controls; composed skins retain their own public maps. */
export const dateRangePickerTokens = {
  containerColor: '--md-comp-date-range-picker-container-color',
  color: '--md-comp-date-range-picker-color',
  containerShape: '--md-comp-date-range-picker-container-shape',
  containerWidth: '--md-comp-date-range-picker-container-width',
  toolbarMinHeight: '--md-comp-date-range-picker-toolbar-min-height',
  toolbarPadding: '--md-comp-date-range-picker-toolbar-padding',
  headlineColor: '--md-comp-date-range-picker-headline-color',
  labelColor: '--md-comp-date-range-picker-label-color',
  headlineGap: '--md-comp-date-range-picker-headline-gap',
  headlineMinHeight: '--md-comp-date-range-picker-headline-min-height',
  inputPadding: '--md-comp-date-range-picker-input-padding',
  actionGap: '--md-comp-date-range-picker-action-gap',
  actionPadding: '--md-comp-date-range-picker-action-padding',
  monthNavigationPaddingInline: '--md-comp-date-range-picker-month-navigation-padding-inline',
  fieldGap: '--md-comp-date-range-picker-field-gap',
} as const;

export type DateRangePickerTokenKey = keyof typeof dateRangePickerTokens;
