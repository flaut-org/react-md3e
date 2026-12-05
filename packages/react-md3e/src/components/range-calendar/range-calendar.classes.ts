/** Stable semantic classes. See docs/slots/range-calendar.md. */
export const rangeCalendarClasses = {
  root: 'md3e-RangeCalendar-root',
  monthContainer: 'md3e-RangeCalendar-monthContainer',
  calendarHeader: 'md3e-RangeCalendar-calendarHeader',
  previousIconButton: 'md3e-RangeCalendar-previousIconButton',
  nextIconButton: 'md3e-RangeCalendar-nextIconButton',
  leftArrowIcon: 'md3e-RangeCalendar-leftArrowIcon',
  rightArrowIcon: 'md3e-RangeCalendar-rightArrowIcon',
  day: 'md3e-RangeCalendar-day',
  grid: 'md3e-RangeCalendar-grid',
  viewTransitionContainer: 'md3e-RangeCalendar-viewTransitionContainer',
  multipleCalendars: 'md3e-RangeCalendar-multipleCalendars',
  dragging: 'md3e-RangeCalendar-dragging',
} as const;

export type RangeCalendarClassKey = keyof typeof rangeCalendarClasses;
