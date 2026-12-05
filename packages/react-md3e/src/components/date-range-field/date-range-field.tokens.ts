/** Range layout control; TextField and IconButton own their visual skins. See docs/slots/date-range-field.md. */
export const dateRangeFieldTokens = {
  fieldGap: '--md-comp-date-range-field-field-gap',
} as const;

export type DateRangeFieldTokenKey = keyof typeof dateRangeFieldTokens;
