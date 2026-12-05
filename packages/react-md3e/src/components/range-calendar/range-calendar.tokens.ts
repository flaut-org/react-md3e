/** RangeCalendar layout controls; Calendar and CalendarDay own their visual skins. */
export const rangeCalendarTokens = {
  gap: '--md-comp-range-calendar-gap',
  columnGap: '--md-comp-range-calendar-column-gap',
  rowGap: '--md-comp-range-calendar-row-gap',
  maxInlineSize: '--md-comp-range-calendar-max-inline-size',
  headerControlSize: '--md-comp-range-calendar-header-control-size',
  headerPaddingInlineStart: '--md-comp-range-calendar-header-padding-inline-start',
} as const;

export type RangeCalendarTokenKey = keyof typeof rangeCalendarTokens;
