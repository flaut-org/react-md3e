import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

interface RadioGroupElements {
  readonly root: 'div';
}

/** Supplied configuration; Base UI exclusively owns accepted uncontrolled selection and reset. */
export interface RadioGroupOwnerState {
  readonly children: ReactNode;
  readonly value: string | null | undefined;
  readonly defaultValue: string | undefined;
  readonly onChange: RadioGroupProps['onChange'];
  readonly name: string | undefined;
  readonly form: string | undefined;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly row: boolean;
}

export type RadioGroupSlots = Slots<RadioGroupElements>;
export type RadioGroupSlotProps = SlotPropsMap<RadioGroupElements, RadioGroupOwnerState>;

export interface RadioGroupProps {
  readonly children?: ReactNode;
  readonly value?: string | null;
  readonly defaultValue?: string;
  readonly onChange?: (event: Event, value: string) => void;
  readonly name?: string;
  readonly form?: string;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly required?: boolean;
  readonly row?: boolean;
  readonly slots?: RadioGroupSlots;
  readonly slotProps?: RadioGroupSlotProps;
}
