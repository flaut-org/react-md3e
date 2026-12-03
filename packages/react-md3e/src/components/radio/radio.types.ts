import type { Ref } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export interface RadioOwnerState {
  readonly value: string;
  readonly checked: boolean;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly error: boolean;
  readonly disableRipple: boolean;
}

interface RadioSlotElements {
  readonly root: 'span';
  /** Existing decorative MD3 ring and selected dot, not another form control. */
  readonly indicator: 'span';
  /** Existing decorative press-feedback surface. */
  readonly ripple: 'span';
}

export type RadioSlots = Slots<RadioSlotElements>;

/** Supported routes to Base UI's native input, generated outside its root render callback. */
export interface RadioInputSlotProps {
  readonly id?: string;
  readonly ref?: Ref<HTMLInputElement>;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
}

export type RadioSlotProps = SlotPropsMap<RadioSlotElements, RadioOwnerState> & {
  /** Static native-input settings; explicit own restrictions take precedence. */
  readonly input?: RadioInputSlotProps;
};

export interface RadioProps {
  readonly value: string;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly required?: boolean;
  readonly error?: boolean;
  readonly disableRipple?: boolean;
  readonly inputRef?: Ref<HTMLInputElement>;
  readonly slots?: RadioSlots;
  readonly slotProps?: RadioSlotProps;
}
