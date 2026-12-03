import type { Ref } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export interface CheckboxOwnerState {
  readonly checked: boolean;
  readonly indeterminate: boolean;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly error: boolean;
  readonly disableRipple: boolean;
}

interface CheckboxSlotElements {
  readonly root: 'span';
  /** Decorative MD3 box and check/mixed mark, not an additional form control. */
  readonly indicator: 'span';
  /** Existing decorative press-feedback surface. */
  readonly ripple: 'span';
}

export type CheckboxSlots = Slots<CheckboxSlotElements>;

/** Base UI generates this registered input outside the root render callback. */
export interface CheckboxInputSlotProps {
  readonly id?: string;
  readonly ref?: Ref<HTMLInputElement>;
  readonly name?: string;
  readonly value?: string;
  readonly form?: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
}

export type CheckboxSlotProps = SlotPropsMap<CheckboxSlotElements, CheckboxOwnerState> & {
  /** Supported static native-input routes; explicit own form/state props take precedence. */
  readonly input?: CheckboxInputSlotProps;
};

export interface CheckboxProps {
  readonly checked?: boolean;
  readonly defaultChecked?: boolean;
  readonly indeterminate?: boolean;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly required?: boolean;
  readonly error?: boolean;
  readonly disableRipple?: boolean;
  readonly name?: string;
  readonly value?: string;
  readonly form?: string;
  readonly inputRef?: Ref<HTMLInputElement>;
  /** Native change event and next checked state; preventDefault vetoes the change. */
  readonly onChange?: (event: Event, checked: boolean) => void;
  readonly slots?: CheckboxSlots;
  readonly slotProps?: CheckboxSlotProps;
}
