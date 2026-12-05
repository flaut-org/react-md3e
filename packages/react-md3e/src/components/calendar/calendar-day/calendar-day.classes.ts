/** Stable semantic classes. See docs/slots/calendar-day.md. */
export const calendarDayClasses = {
  root: 'md3e-CalendarDay-root',
  selected: 'md3e-CalendarDay-selected',
  today: 'md3e-CalendarDay-today',
  outsideCurrentMonth: 'md3e-CalendarDay-outsideCurrentMonth',
  disabled: 'md3e-CalendarDay-disabled',
  inRange: 'md3e-CalendarDay-inRange',
  rangeStart: 'md3e-CalendarDay-rangeStart',
  rangeEnd: 'md3e-CalendarDay-rangeEnd',
  preview: 'md3e-CalendarDay-preview',
  previewStart: 'md3e-CalendarDay-previewStart',
  previewEnd: 'md3e-CalendarDay-previewEnd',
} as const;

export type CalendarDayClassKey = keyof typeof calendarDayClasses;
