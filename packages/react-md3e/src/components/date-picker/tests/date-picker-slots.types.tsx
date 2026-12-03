import { createRef } from 'react';
import { DatePicker } from '../date-picker.component';
import { TextField } from '../../text-field/text-field.component';
import type { TextFieldProps } from '../../text-field/text-field.types';
import type { DatePickerProps, DatePickerSlots, DatePickerSlotProps } from '../date-picker.types';

function CustomTextField(props: TextFieldProps) {
  return <TextField {...props} />;
}

export const slots: DatePickerSlots = {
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
  day: 'button',
  calendarHeader: 'div',
  previousIconButton: 'button',
  nextIconButton: 'button',
  leftArrowIcon: 'svg',
  rightArrowIcon: 'svg',
  switchViewButton: 'button',
  switchViewIcon: 'svg',
  monthButton: 'button',
  yearButton: 'button',
  viewTransitionContainer: 'div',
  grid: 'div',
};
export const slotProps: DatePickerSlotProps = {
  root: (state) => ({
    'id': state.open ? 'open-entry' : 'entry',
    'data-mode': state.mode,
    'ref': createRef<HTMLDivElement>(),
  }),
  field: { className: 'entry-scope' },
  textField: ({ position }) => ({
    label: position,
    slotProps: { htmlInput: { 'aria-describedby': 'help', 'inputMode': 'numeric' } },
  }),
  calendarRoot: ({ view }) => ({ 'data-view': view }),
  desktopPaper: ({ pickerVariant }) => ({ 'data-variant': pickerVariant }),
  mobilePaper: ({ fullScreen }) => ({ 'data-fullscreen': fullScreen }),
  layout: ({ values }) => ({ title: values[0]?.toString() }),
  openPickerButton: { ref: createRef<HTMLButtonElement>(), onClick: (event) => event.preventDefault() },
  openPickerIcon: { width: 24 },
  day: (state) => ({ title: state.day.toString() }),
  monthButton: (state) => ({ 'data-month': state.date.month }),
};
export const picker = <DatePicker label="Departure" slots={slots} slotProps={slotProps} />;
// @ts-expect-error Native input props belong in nested native slots.
export const oldId: DatePickerProps = { id: 'legacy' };
// @ts-expect-error Generic events are not own Picker callbacks.
export const oldKey: DatePickerProps = { onKeyDown: () => {} };
// @ts-expect-error Styling belongs in a semantic slot.
export const oldClass: DatePickerProps = { className: 'legacy' };
// @ts-expect-error Ref belongs to a native slot; inputRef remains intentional.
export const oldRef: DatePickerProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error There is no RTG transition primitive to replace.
export const unsupported: DatePickerSlots = { desktopTransition: 'div' };
// @ts-expect-error Controlled date model props cannot be replaced through textField.
export const rawValue: DatePickerSlotProps = { textField: { value: 'raw' } };

// @ts-expect-error Range-only month-window controls do not exist in DatePicker.
export const noRangeParts: DatePickerSlots = { monthNavigation: 'div' };
