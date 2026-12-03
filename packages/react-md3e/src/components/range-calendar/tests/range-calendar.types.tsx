import { createRef } from 'react';
import { RangeCalendar } from '../range-calendar.component';
import type { RangeCalendarProps, RangeCalendarSlotProps, RangeCalendarSlots } from '../range-calendar.types';

export const range = (
  <RangeCalendar
    slotProps={{ root: { ref: createRef<HTMLDivElement>() } }}
    defaultValue={['2024-02-29', null]}
    onChange={(value) => value[0]?.day}
  />
);
export const isoRange = <RangeCalendar valueFormat="iso" onChange={(value) => value[0]?.toUpperCase()} />;
export const options: RangeCalendarProps = {
  calendars: 3,
  rangePosition: 'end',
  shouldDisableDate: (day, position) => position === 'end' && day.day === 13,
};
export const replacements: RangeCalendarSlots = {
  root: 'section',
  monthContainer: 'article',
  calendarHeader: 'header',
  grid: 'section',
  viewTransitionContainer: 'div',
  day: 'button',
  previousIconButton: 'button',
  nextIconButton: 'button',
  leftArrowIcon: 'svg',
  rightArrowIcon: 'svg',
};
export const decorations: RangeCalendarSlotProps = {
  root: ({ value, currentMonth, firstMonth, rangePosition, dragging }) => ({
    'id': 'range',
    'dir': 'rtl',
    'aria-label': `${value[0]?.day}/${currentMonth.month}/${firstMonth.month}/${rangePosition}/${dragging}`,
    'ref': createRef<HTMLDivElement>(),
    'className': 'consumer-range',
    'style': { inlineSize: 720 },
  }),
  monthContainer: ({ value, currentMonth, calendarIndex }) => ({
    title: `${value[1]?.day}/${currentMonth.month}/${calendarIndex}`,
  }),
  calendarHeader: ({ rangePosition }) => ({ 'data-editing': rangePosition }),
  grid: ({ calendarIndex }) => ({ 'data-grid-index': calendarIndex }),
  viewTransitionContainer: { ref: createRef<HTMLDivElement>() },
  previousIconButton: ({ disabled }) => ({ disabled, onClick: (event) => event.preventDefault() }),
  nextIconButton: { ref: createRef<HTMLButtonElement>() },
  leftArrowIcon: { ref: createRef<SVGSVGElement>() },
  rightArrowIcon: { focusable: false },
  day: ({ day, selected, isHighlighting }) => ({
    title: `${day.day}/${selected}/${isHighlighting}`,
    children: day.day,
  }),
};
// @ts-expect-error Native refs belong to slotProps.root.
export const nativeRef = <RangeCalendar ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Native classes belong to slotProps.root.
export const nativeClass = <RangeCalendar className="consumer" />;
// @ts-expect-error Native styles belong to slotProps.root.
export const nativeStyle = <RangeCalendar style={{ color: 'red' }} />;
// @ts-expect-error Native DOM handlers belong to slotProps.root.
export const nativeEvent = <RangeCalendar onClick={() => {}} />;
// @ts-expect-error Raw ARIA belongs to the appropriate slot.
export const nativeAria: RangeCalendarProps = { 'aria-label': 'Travel dates' };
// @ts-expect-error Native ids belong to slotProps.root.
export const nativeId: RangeCalendarProps = { id: 'travel-dates' };
// @ts-expect-error Native direction belongs to slotProps.root.
export const nativeDirection: RangeCalendarProps = { dir: 'rtl' };
// @ts-expect-error Root content is owned by RangeCalendar.
export const rootContent: RangeCalendarSlotProps = { root: { children: 'Calendar' } };
// @ts-expect-error Only the day view exists, so there is no month-button part.
export const monthButton: RangeCalendarSlots = { monthButton: 'button' };
// @ts-expect-error Ranges have exactly two endpoints.
export const missingEndpoint = <RangeCalendar value={['2024-02-29']} />;
// @ts-expect-error RangeCalendar only has a day view.
export const monthView = <RangeCalendar view="month" />;
// @ts-expect-error Legacy Date is not an endpoint.
export const legacyRange = <RangeCalendar value={[new Date(), null]} />;
