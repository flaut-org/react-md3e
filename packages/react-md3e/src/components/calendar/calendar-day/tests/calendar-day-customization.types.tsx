import { createRef } from 'react';
import { CalendarDay, calendarDayClasses, calendarDayTokens } from '../..';
import type { CalendarDayClassKey, CalendarDayTokenKey } from '../..';

export const classLiteral: 'md3e-CalendarDay-root' = calendarDayClasses.root;
export const classKey: CalendarDayClassKey = 'outsideCurrentMonth';
export const tokenLiteral: '--md-comp-calendar-day-target-size' = calendarDayTokens.targetSize;
export const tokenKey: CalendarDayTokenKey = 'disabledSelectedContainerColor';
export const customizedDay = (
  <CalendarDay
    day={Temporal.PlainDate.from('2024-02-29')}
    selected
    today
    disabled={false}
    outsideCurrentMonth={false}
    slots={{ root: 'button' }}
    slotProps={{
      root: ({ selected }) => ({
        ref: createRef<HTMLButtonElement>(),
        className: selected ? 'departure' : 'available',
        style: {
          [calendarDayTokens.targetSize]: '56px',
          [calendarDayTokens.indicatorSize]: '44px',
          [calendarDayTokens.fontSize]: '18px',
          [calendarDayTokens.selectedColor]: 'white',
          [calendarDayTokens.hoverOpacity]: 0.1,
        },
      }),
    }}
  />
);

// @ts-expect-error Public class maps preserve readonly literal values.
calendarDayClasses.root = 'md3e-CalendarDay-root';
// @ts-expect-error Public token maps preserve readonly literal values.
calendarDayTokens.targetSize = '--md-comp-calendar-day-target-size';
// @ts-expect-error Pseudo-elements are not native semantic slots.
export const pseudoPart: CalendarDayClassKey = 'indicator';
// @ts-expect-error Parent-owned continuous range geometry is not a Day token.
export const parentBand: CalendarDayTokenKey = 'rangeContainerColor';
