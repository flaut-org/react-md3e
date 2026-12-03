import { createRef } from 'react';
import { DateField } from '../date-field.component';
import type { DateFieldProps, DateFieldSlots, DateFieldSlotProps } from '../date-field.types';
import { TextField } from '../../text-field/text-field.component';

export const slots: DateFieldSlots = { root: 'section', textField: TextField, clearButton: 'button', clearIcon: 'svg' };
export const props: DateFieldSlotProps = {
  root: (state) => ({ 'data-current': state.value?.toString(), 'dir': 'rtl', 'ref': createRef<HTMLDivElement>() }),
  textField: (state) => ({
    variant: state.error ? 'filled' : 'outlined',
    slotProps: {
      htmlInput: {
        'id': 'departure',
        'aria-describedby': 'departure-help',
        'onKeyDown': (event) => event.currentTarget.value.toUpperCase(),
        'ref': createRef<HTMLInputElement>(),
      },
    },
  }),
  clearButton: (state) => ({ title: state.format, onClick: (event) => event.preventDefault() }),
  clearIcon: { className: 'custom-clear-icon' },
};
export const field = <DateField slots={slots} slotProps={props} inputProps={{ maxLength: 10 }} clearable />;
export const iso = <DateField valueFormat="iso" onChange={(next) => next?.toUpperCase()} />;
export const temporal = <DateField onChange={(next) => next?.add({ days: 1 })} />;
// @ts-expect-error Generic root props belong in slots.
export const topClass: DateFieldProps = { className: 'old' };
// @ts-expect-error Native input IDs belong in textField.slotProps.htmlInput.
export const topId: DateFieldProps = { id: 'old' };
// @ts-expect-error Generic native events belong in a named slot.
export const topKey: DateFieldProps = { onKeyDown: () => {} };
// @ts-expect-error Root refs belong in root slot props.
export const topRef: DateFieldProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Raw ARIA belongs on a named native slot.
export const topAria: DateFieldProps = { 'aria-label': 'Old' };
// @ts-expect-error DateField owns parsed values rather than a raw TextField value.
export const rawValue: DateFieldSlotProps = { textField: { value: 'raw' } };
// @ts-expect-error No inert inputAdornment wrapper is exposed.
export const unknownSlot: DateFieldSlots = { inputAdornment: 'span' };
// @ts-expect-error Slot props cannot replace owned content.
export const slotChildren: DateFieldSlotProps = { root: { children: 'replacement' } };
