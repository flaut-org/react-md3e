import { createRef } from 'react';
import { RangeCalendar, rangeCalendarClasses, rangeCalendarTokens } from '..';
import type { RangeCalendarClassKey, RangeCalendarTokenKey } from '..';
import { calendarTokens } from '../../calendar/calendar.tokens';
import { calendarDayTokens } from '../../calendar/calendar-day/calendar-day.tokens';

export const classLiteral: 'md3e-RangeCalendar-monthContainer' = rangeCalendarClasses.monthContainer;
export const classKey: RangeCalendarClassKey = 'multipleCalendars';
export const tokenLiteral: '--md-comp-range-calendar-gap' = rangeCalendarTokens.gap;
export const tokenKey: RangeCalendarTokenKey = 'headerControlSize';
export const customizedRange = (
  <RangeCalendar
    defaultValue={['2024-02-27', '2024-03-04']}
    today="2024-02-29"
    slots={{ root: 'section', monthContainer: 'article', calendarHeader: 'header' }}
    slotProps={{
      root: {
        ref: createRef<HTMLDivElement>(),
        className: 'range-layout',
        style: {
          [rangeCalendarTokens.gap]: '12px',
          [rangeCalendarTokens.rowGap]: '24px',
          [rangeCalendarTokens.headerPaddingInlineStart]: '4px',
          [calendarTokens.cellSize]: '56px',
          [calendarDayTokens.indicatorSize]: '44px',
        },
      },
      monthContainer: ({ calendarIndex }) => ({
        className: `month-${calendarIndex}`,
        style: { [calendarTokens.headingFontSize]: '18px' },
      }),
      day: { style: { [calendarDayTokens.selectedColor]: 'white' } },
    }}
  />
);

// @ts-expect-error Public class maps retain readonly literal values.
rangeCalendarClasses.root = 'md3e-RangeCalendar-root';
// @ts-expect-error Public token maps retain readonly literal values.
rangeCalendarTokens.gap = '--md-comp-range-calendar-gap';
// @ts-expect-error Day skin is delegated, not duplicated under the RangeCalendar namespace.
export const delegatedSkin: RangeCalendarTokenKey = 'selectedColor';
// @ts-expect-error The day-only range does not expose an unrendered switch-view slot.
export const unrenderedClass: RangeCalendarClassKey = 'switchViewButton';
