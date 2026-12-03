import type { ElementType } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { TextFieldProps } from '../text-field/text-field.types';
import type { DateValidationError } from './date-entry.types';

export interface DateEntryOwnerState {
  readonly value: Temporal.PlainDate | null;
  readonly values: readonly (Temporal.PlainDate | null)[];
  readonly position: 'start' | 'end';
  readonly index: number;
  readonly fieldType: 'single-input' | 'multi-input';
  readonly locale: string;
  readonly format: string;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly fullWidth: boolean;
  readonly clearable: boolean;
  readonly error: boolean;
  readonly validationError: DateValidationError;
}

interface DateEntryElements {
  readonly root: 'div';
  readonly textField: ElementType<TextFieldProps>;
  readonly clearButton: 'button';
  readonly clearIcon: 'svg';
}

export type DateEntrySlots = Slots<DateEntryElements>;
export type DateEntryTextFieldSlotProps = Omit<
  TextFieldProps,
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'name'
  | 'form'
  | 'disabled'
  | 'readOnly'
  | 'required'
  | 'type'
  | 'multiline'
  | 'rows'
>;
export interface DateEntrySlotProps {
  readonly root?: SlotPropsValue<SlotProps<'div'>, DateEntryOwnerState>;
  readonly textField?: SlotPropsValue<DateEntryTextFieldSlotProps, DateEntryOwnerState>;
  readonly clearButton?: SlotPropsValue<SlotProps<'button'>, DateEntryOwnerState>;
  readonly clearIcon?: SlotPropsValue<SlotProps<'svg'>, DateEntryOwnerState>;
}
