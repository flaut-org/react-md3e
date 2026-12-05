/** CalendarDay design controls. Defaults are consumed only by the extracted stylesheet. */
export const calendarDayTokens = {
  targetSize: '--md-comp-calendar-day-target-size',
  indicatorSize: '--md-comp-calendar-day-indicator-size',
  indicatorShape: '--md-comp-calendar-day-indicator-shape',
  fontFamily: '--md-comp-calendar-day-font-family',
  fontSize: '--md-comp-calendar-day-font-size',
  lineHeight: '--md-comp-calendar-day-line-height',
  fontWeight: '--md-comp-calendar-day-font-weight',
  letterSpacing: '--md-comp-calendar-day-letter-spacing',
  color: '--md-comp-calendar-day-color',
  containerColor: '--md-comp-calendar-day-container-color',
  outsideMonthColor: '--md-comp-calendar-day-outside-month-color',
  inRangeColor: '--md-comp-calendar-day-in-range-color',
  todayColor: '--md-comp-calendar-day-today-color',
  todayOutlineColor: '--md-comp-calendar-day-today-outline-color',
  todayOutlineWidth: '--md-comp-calendar-day-today-outline-width',
  selectedColor: '--md-comp-calendar-day-selected-color',
  selectedContainerColor: '--md-comp-calendar-day-selected-container-color',
  disabledColor: '--md-comp-calendar-day-disabled-color',
  disabledSelectedContainerColor: '--md-comp-calendar-day-disabled-selected-container-color',
  stateLayerColor: '--md-comp-calendar-day-state-layer-color',
  hoverOpacity: '--md-comp-calendar-day-hover-opacity',
  pressedOpacity: '--md-comp-calendar-day-pressed-opacity',
  focusRingColor: '--md-comp-calendar-day-focus-ring-color',
  focusRingWidth: '--md-comp-calendar-day-focus-ring-width',
} as const;

export type CalendarDayTokenKey = keyof typeof calendarDayTokens;
