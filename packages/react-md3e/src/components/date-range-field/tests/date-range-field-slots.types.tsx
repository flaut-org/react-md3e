import { createRef } from 'react';
import { DateRangeField } from '../date-range-field.component';
import type { DateRangeFieldProps, DateRangeFieldSlots, DateRangeFieldSlotProps } from '../date-range-field.types';
import { TextField } from '../../text-field/text-field.component';

export const slots: DateRangeFieldSlots = {
  root: 'section',
  textField: TextField,
  clearButton: 'button',
  clearIcon: 'svg',
};
export const slotProps: DateRangeFieldSlotProps = {
  root: (state) => ({ 'data-endpoints': state.values.length, 'ref': createRef<HTMLDivElement>(), 'dir': 'rtl' }),
  textField: (state) => ({
    label: state.position === 'start' ? 'Departure' : 'Return',
    slotProps: {
      htmlInput: {
        'id': `range-${state.position}`,
        'aria-describedby': 'range-help',
        'onKeyDown': (event) => event.currentTarget.value.toUpperCase(),
        'ref': createRef<HTMLInputElement>(),
      },
    },
  }),
  clearButton: (state) => ({ 'data-clear-position': state.position, 'onClick': (event) => event.preventDefault() }),
  clearIcon: { className: 'range-clear-icon' },
};

export const multi = <DateRangeField fieldType="multi-input" slots={slots} slotProps={slotProps} clearable />;
export const iso = <DateRangeField valueFormat="iso" onChange={(next) => next[0]?.toUpperCase()} />;
export const temporal = <DateRangeField onChange={(next) => next[1]?.add({ days: 1 })} />;
// @ts-expect-error Generic native root class belongs in slotProps.root.
export const topClass: DateRangeFieldProps = { className: 'legacy' };
// @ts-expect-error Native input IDs belong in nested textField input slot props.
export const topId: DateRangeFieldProps = { id: 'legacy' };
// @ts-expect-error Native key handlers are not top-level date behavior callbacks.
export const topKey: DateRangeFieldProps = { onKeyDown: () => {} };
// @ts-expect-error Native refs belong in slots or the explicit inputRef API.
export const topRef: DateRangeFieldProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error ARIA belongs on a named native slot.
export const topAria: DateRangeFieldProps = { 'aria-label': 'legacy' };
// @ts-expect-error DateRangeField owns the masked text value.
export const rawValue: DateRangeFieldSlotProps = { textField: { value: 'raw' } };
// @ts-expect-error No separate separator node exists in the current multi-field layout.
export const separator: DateRangeFieldSlots = { separator: 'span' };
// @ts-expect-error Root slot cannot replace owner-rendered fields and canonical values.
export const children: DateRangeFieldSlotProps = { root: { children: 'replacement' } };
