/** Picker-owned popup controls; composed field/calendar/control skins retain their own maps. */
export const datePickerTokens = {
  containerColor: '--md-comp-date-picker-container-color',
  color: '--md-comp-date-picker-color',
  containerShape: '--md-comp-date-picker-container-shape',
  containerWidth: '--md-comp-date-picker-container-width',
  toolbarMinHeight: '--md-comp-date-picker-toolbar-min-height',
  toolbarPadding: '--md-comp-date-picker-toolbar-padding',
  headlineColor: '--md-comp-date-picker-headline-color',
  labelColor: '--md-comp-date-picker-label-color',
  headlineGap: '--md-comp-date-picker-headline-gap',
  headlineMinHeight: '--md-comp-date-picker-headline-min-height',
  inputPadding: '--md-comp-date-picker-input-padding',
  actionGap: '--md-comp-date-picker-action-gap',
  actionPadding: '--md-comp-date-picker-action-padding',
} as const;

export type DatePickerTokenKey = keyof typeof datePickerTokens;
