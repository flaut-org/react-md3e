import { createRef } from 'react';
import type { CSSProperties } from 'react';
import { Calendar, calendarClasses, calendarTokens } from '..';
import type { CalendarClassKey, CalendarTokenKey } from '..';

export const classLiteral: 'md3e-Calendar-monthButton' = calendarClasses.monthButton;
export const classKey: CalendarClassKey = 'dayCell';
export const tokenLiteral: '--md-comp-calendar-cell-size' = calendarTokens.cellSize;
export const tokenKey: CalendarTokenKey = 'cellIndicatorSize';
export const legacyDayStyle: CSSProperties = { paddingInline: 4, color: 'rebeccapurple' };
export const legacyCalendarStyle = <Calendar slotProps={{ day: { style: legacyDayStyle } }} />;
export const customizedCalendar = (
  <Calendar
    defaultValue="2024-02-29"
    today="2024-02-29"
    slots={{ root: 'section', grid: 'section', monthButton: 'button' }}
    slotProps={{
      root: {
        ref: createRef<HTMLDivElement>(),
        className: 'travel-calendar',
        style: {
          [calendarTokens.cellSize]: '56px',
          [calendarTokens.cellIndicatorSize]: '44px',
          [calendarTokens.headingFontSize]: '18px',
          [calendarTokens.choiceSelectedColor]: 'white',
        },
      },
      monthButton: ({ selected }) => ({ className: selected ? 'selected-month' : 'month' }),
      day: { style: { [calendarTokens.fontSize]: '18px' } },
    }}
  />
);

// @ts-expect-error Public class maps preserve readonly literal values.
calendarClasses.root = 'md3e-Calendar-root';
// @ts-expect-error Public token maps preserve readonly literal values.
calendarTokens.cellSize = '--md-comp-calendar-cell-size';
// @ts-expect-error Private calculated geometry is not a public token key.
export const privateToken: CalendarTokenKey = 'columns';
// @ts-expect-error Finite motion internals are not a new public slot API.
export const privateClass: CalendarClassKey = 'travelDistance';
