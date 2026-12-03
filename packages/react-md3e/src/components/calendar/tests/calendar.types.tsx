import { createRef } from 'react';
import { Calendar } from '../calendar.component';
import { CalendarDay } from '../calendar-day/calendar-day.component';
import type { CalendarProps, CalendarSlotProps, CalendarSlots } from '../calendar.types';

export const calendar = (
  <Calendar
    value={Temporal.PlainDate.from('2024-02-29')}
    onChange={(date, state, view) => `${date.day}/${state}/${view}`}
    views={['year', 'month', 'day']}
    slots={{ day: CalendarDay }}
    slotProps={{
      root: { 'ref': createRef<HTMLDivElement>(), 'aria-label': 'Travel date', 'id': 'calendar', 'dir': 'rtl' },
      day: ({ day }) => ({ title: day.toString() }),
    }}
  />
);
export const isoCalendar = <Calendar valueFormat="iso" value="2024-02-29" onChange={(date) => date.toUpperCase()} />;
export const precise: CalendarProps = { value: null, shouldDisableDate: (day) => day.dayOfWeek === 7 };
export const calendarSlots: CalendarSlots = {
  root: 'section',
  calendarHeader: 'header',
  grid: 'div',
  viewTransitionContainer: 'article',
  day: CalendarDay,
  previousIconButton: 'button',
  nextIconButton: 'button',
  leftArrowIcon: 'svg',
  rightArrowIcon: 'svg',
  switchViewButton: 'button',
  switchViewIcon: 'svg',
  monthButton: 'button',
  yearButton: 'button',
};
export const calendarSlotProps: CalendarSlotProps = {
  root: ({ value, currentMonth, view, disabled }) => ({
    title: `${value?.day}/${currentMonth.month}/${view}/${disabled}`,
    style: { inlineSize: 360 },
    ref: createRef<HTMLDivElement>(),
  }),
  calendarHeader: { className: 'calendar-header' },
  grid: { 'aria-multiselectable': true },
  viewTransitionContainer: { title: 'Calendar pages' },
  previousIconButton: { onClick: (event) => event.preventDefault() },
  nextIconButton: { ref: createRef<HTMLButtonElement>() },
  leftArrowIcon: { ref: createRef<SVGSVGElement>() },
  rightArrowIcon: { viewBox: '0 0 24 24' },
  switchViewButton: ({ view }) => ({ 'data-current-view': view }),
  switchViewIcon: { focusable: false },
  monthButton: ({ date, selected, disabled }) => ({
    title: `${date.month}/${selected}/${disabled}`,
    onClick: (event) => event.preventDefault(),
  }),
  yearButton: ({ date, selected }) => ({ title: `${date.year}/${selected}`, ref: createRef<HTMLButtonElement>() }),
};
// @ts-expect-error Native root refs belong to slotProps.root.
export const nativeRef = <Calendar ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Native classes belong to slotProps.root.
export const nativeClass = <Calendar className="consumer" />;
// @ts-expect-error Native DOM handlers belong to slotProps.root.
export const nativeEvent = <Calendar onClick={() => {}} />;
// @ts-expect-error Raw ARIA attributes belong to their native slot.
export const nativeAria: CalendarProps = { 'aria-label': 'Travel date' };
// @ts-expect-error Slot content is owned by Calendar.
export const nativeChildren: CalendarSlotProps = { root: { children: 'Replacement calendar' } };
// @ts-expect-error Legacy Date is not a Calendar value.
export const legacy = <Calendar value={new Date()} />;
// @ts-expect-error The static calendar has no picker open state.
export const picker = <Calendar open />;
// @ts-expect-error There is no time view.
export const time = <Calendar view="hours" />;
// @ts-expect-error ISO callbacks return strings.
export const wrongFormat = <Calendar valueFormat="iso" onChange={(date: Temporal.PlainDate) => date.day} />;
