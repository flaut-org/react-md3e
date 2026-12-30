import { createRef } from 'react';
import { CalendarDay } from '../calendar-day.component';
import type {
  CalendarDayComponentSlotProps,
  CalendarDayProps,
  CalendarDaySlotProps,
  CalendarDaySlots,
  CalendarDayState,
  CalendarSlotProps,
} from '../../calendar.types';

const state: CalendarDayState = {
  day: Temporal.PlainDate.from('2024-02-29'),
  selected: true,
  today: true,
  outsideCurrentMonth: false,
  disabled: false,
};

export const ownDay: CalendarDayProps = { ...state, children: '29' };
export const roots: CalendarDaySlots = { root: 'button' };
export const rootProps: CalendarDayComponentSlotProps = {
  root: ({ day, selected, isPreviewing }) => ({
    'id': `date-${day}`,
    'dir': 'rtl',
    'aria-label': day.toString(),
    'className': selected ? 'selected' : 'unselected',
    'style': { color: 'blue' },
    'data-previewing': isPreviewing,
    'tabIndex': selected ? 0 : -1,
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.preventDefault(),
  }),
};
export const calendarDayExample = (
  <CalendarDay {...state} slots={roots} slotProps={rootProps}>
    Leap day
  </CalendarDay>
);

// Calendar's day customization remains a specialized native-button decoration API.
export const decorations: CalendarDaySlotProps = {
  'children': 'Special day',
  'selected': true,
  'isHighlighting': true,
  'isStartOfHighlighting': true,
  'isEndOfHighlighting': false,
  'isPreviewing': true,
  'isStartOfPreviewing': false,
  'isEndOfPreviewing': true,
  'disabled': false,
  'className': 'calendar-day',
  'style': { padding: 0 },
  'data-custom-day': true,
  'aria-label': 'Departure',
  'ref': createRef<HTMLButtonElement>(),
  'onFocus': (event) => event.currentTarget.focus(),
  'onKeyDown': (event) => event.preventDefault(),
};
export const calendarDecorations: CalendarSlotProps = { day: ({ day }) => ({ ...decorations, title: `${day}` }) };

type DecoratedDayProps = Omit<CalendarDayProps & CalendarDaySlotProps, 'slots' | 'slotProps'>;

export function DecoratedDay({
  day,
  selected,
  today,
  outsideCurrentMonth,
  disabled,
  isHighlighting,
  isStartOfHighlighting,
  isEndOfHighlighting,
  isPreviewing,
  isStartOfPreviewing,
  isEndOfPreviewing,
  children,
  ...native
}: DecoratedDayProps) {
  const semantic = {
    day,
    selected,
    today,
    outsideCurrentMonth,
    disabled,
    ...(isHighlighting === undefined ? {} : { isHighlighting }),
    ...(isStartOfHighlighting === undefined ? {} : { isStartOfHighlighting }),
    ...(isEndOfHighlighting === undefined ? {} : { isEndOfHighlighting }),
    ...(isPreviewing === undefined ? {} : { isPreviewing }),
    ...(isStartOfPreviewing === undefined ? {} : { isStartOfPreviewing }),
    ...(isEndOfPreviewing === undefined ? {} : { isEndOfPreviewing }),
  };

  return (
    <CalendarDay {...semantic} slotProps={{ root: (owner) => ({ ...native, 'data-departure': owner.day.toString() }) }}>
      {children}
      {day.day === 20 && <span aria-hidden="true"> ·</span>}
    </CalendarDay>
  );
}

// @ts-expect-error Native refs belong to slotProps.root.
export const topRef = <CalendarDay {...state} ref={createRef<HTMLButtonElement>()} />;
// @ts-expect-error Native ids belong to slotProps.root.
export const topId = <CalendarDay {...state} id="day" />;
// @ts-expect-error Native classes belong to slotProps.root.
export const topClass = <CalendarDay {...state} className="day" />;
// @ts-expect-error Native styles belong to slotProps.root.
export const topStyle = <CalendarDay {...state} style={{ color: 'blue' }} />;
// @ts-expect-error Generic DOM events belong to slotProps.root.
export const topEvent = <CalendarDay {...state} onClick={() => {}} />;
// @ts-expect-error Native button types belong to slotProps.root.
export const topType = <CalendarDay {...state} type="submit" />;
// @ts-expect-error Native attributes are not own CalendarDay props.
export const topAria: CalendarDayProps = { ...state, 'aria-label': 'Day' };
// @ts-expect-error CalendarDay owns root content through its children prop.
export const rootChildren: CalendarDayComponentSlotProps = { root: { children: 'Other day' } };
// @ts-expect-error CalendarDay owns root content.
export const rootHtml: CalendarDayComponentSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Other day' } } };
// @ts-expect-error Root refs retain the default native button type.
export const wrongRef: CalendarDayComponentSlotProps = { root: { ref: createRef<HTMLDivElement>() } };
// @ts-expect-error CalendarDay's slots do not belong to Calendar's native day decorations.
export const wrongDecoration: CalendarDaySlotProps = { slots: { root: 'button' } };
// @ts-expect-error Calendar owns the normalized day identity.
export const wrongDay: CalendarDaySlotProps = { day: state.day };

// @ts-expect-error #56 A date cannot submit the surrounding form.
export const submitDay: CalendarDayComponentSlotProps = { root: { type: 'submit' } };
// @ts-expect-error #56 Grid decorations cannot reset the surrounding form.
export const resetDay: CalendarDaySlotProps = { type: 'reset' };
