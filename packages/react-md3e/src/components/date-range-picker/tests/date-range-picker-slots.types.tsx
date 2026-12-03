import { createRef } from 'react';
import { DateRangePicker } from '../date-range-picker.component';
import { TextField } from '../../text-field/text-field.component';
import type { TextFieldProps } from '../../text-field/text-field.types';
import type { DateRangePickerProps, DateRangePickerSlots, DateRangePickerSlotProps } from '../date-range-picker.types';

function CustomTextField(props: TextFieldProps) {
  return <TextField {...props} />;
}

export const slots: DateRangePickerSlots = {
  root: 'section',
  field: 'section',
  calendarRoot: 'article',
  textField: CustomTextField,
  clearButton: 'button',
  clearIcon: 'svg',
  openPickerButton: 'button',
  openPickerIcon: 'svg',
  popper: 'div',
  dialog: 'div',
  desktopPaper: 'section',
  mobilePaper: 'section',
  layout: 'section',
  toolbar: 'header',
  actionBar: 'footer',
  content: 'div',
  inputView: 'div',
  switchModeButton: 'button',
  switchModeIcon: 'svg',
  monthNavigation: 'nav',
  previousMonthsButton: 'button',
  nextMonthsButton: 'button',
  previousMonthsIcon: 'svg',
  nextMonthsIcon: 'svg',
  day: 'button',
  calendarHeader: 'header',
  previousIconButton: 'button',
  nextIconButton: 'button',
  leftArrowIcon: 'svg',
  rightArrowIcon: 'svg',
  viewTransitionContainer: 'div',
  grid: 'div',
  monthContainer: 'section',
};
export const slotProps: DateRangePickerSlotProps = {
  root: ({ range, values, open }) => ({
    'id': open ? 'open-range' : 'range',
    'data-range': range,
    'data-start': values[0]?.toString(),
    'ref': createRef<HTMLDivElement>(),
  }),
  field: { dir: 'rtl' },
  textField: ({ position }) => ({
    label: position === 'start' ? 'Departure' : 'Return',
    slotProps: { htmlInput: { 'aria-describedby': 'range-help', 'inputMode': 'numeric' } },
  }),
  calendarRoot: ({ value, rangePosition }) => ({
    'data-start': value[0]?.toString(),
    'data-position': rangePosition,
  }),
  monthContainer: ({ calendarIndex, currentMonth }) => ({
    'data-calendar-index': calendarIndex,
    'data-month': currentMonth.toString(),
  }),
  day: ({ day, isStartOfHighlighting }) => ({ 'title': day.toString(), 'data-start': isStartOfHighlighting }),
  monthNavigation: ({ values }) => ({ 'aria-label': values.map((value) => value?.toString()).join(' / ') }),
  previousMonthsButton: { ref: createRef<HTMLButtonElement>(), onClick: (event) => event.preventDefault() },
  mobilePaper: ({ pickerVariant }) => ({ 'data-variant': pickerVariant }),
};
export const picker = <DateRangePicker fieldType="multi-input" slots={slots} slotProps={slotProps} />;
export const iso = (
  <DateRangePicker valueFormat="iso" value={['2024-02-29', null]} onChange={(value) => value[0]?.toUpperCase()} />
);
// @ts-expect-error Generic native IDs belong in the scope/input slots.
export const oldId: DateRangePickerProps = { id: 'legacy' };
// @ts-expect-error Generic events belong in the matching native slot.
export const oldKey: DateRangePickerProps = { onKeyDown: () => {} };
// @ts-expect-error Generic root styles are no longer top-level props.
export const oldStyle: DateRangePickerProps = { style: { padding: 4 } };
// @ts-expect-error Native refs belong to root/field; inputRef remains explicit.
export const oldRef: DateRangePickerProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Generic ARIA is nested in native slot props.
export const oldName: DateRangePickerProps = { 'aria-label': 'Range' };
// @ts-expect-error Day-only RangeCalendar has no month view buttons.
export const noMonth: DateRangePickerSlots = { monthButton: 'button' };
// @ts-expect-error Day-only RangeCalendar has no year view buttons.
export const noYear: DateRangePickerSlots = { yearButton: 'button' };
// @ts-expect-error No absent view switch replacement is exposed.
export const noViewSwitch: DateRangePickerSlots = { switchViewButton: 'button' };
// @ts-expect-error CSS transitions are not replaceable RTG components.
export const noTransition: DateRangePickerSlots = { desktopTransition: 'div' };
// @ts-expect-error textField cannot replace the owned date model.
export const noRawValue: DateRangePickerSlotProps = { textField: { value: 'raw date' } };
