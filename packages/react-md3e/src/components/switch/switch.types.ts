import type { ReactNode, Ref } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export interface SwitchOwnerState {
  readonly checked: boolean;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly disableRipple: boolean;
  readonly hasIcon: boolean;
}

interface SwitchSlotElements {
  readonly root: 'span';
  /** Moving state-layer and thumb container; interaction remains on root. */
  readonly switchBase: 'span';
  readonly thumb: 'span';
  readonly track: 'span';
}

export type SwitchSlots = Slots<SwitchSlotElements>;

/** Base UI owns this native input and exposes these routes without an input render API. */
export interface SwitchInputSlotProps {
  readonly id?: string;
  readonly ref?: Ref<HTMLInputElement>;
  readonly name?: string;
  readonly value?: string;
  readonly form?: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
}

export type SwitchSlotProps = SlotPropsMap<SwitchSlotElements, SwitchOwnerState> & {
  /** Static supported native-input props; explicit own form/state props take precedence. */
  readonly input?: SwitchInputSlotProps;
};

export interface SwitchProps {
  readonly checked?: boolean;
  readonly defaultChecked?: boolean;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly required?: boolean;
  readonly disableRipple?: boolean;
  readonly name?: string;
  readonly value?: string;
  readonly form?: string;
  readonly inputRef?: Ref<HTMLInputElement>;
  /** Optional decorative 16px icon in the unselected handle. */
  readonly icon?: ReactNode;
  /** Optional decorative 16px icon in the selected handle. */
  readonly checkedIcon?: ReactNode;
  /** Native DOM event and next checked state; preventDefault vetoes the change. */
  readonly onChange?: (event: Event, checked: boolean) => void;
  readonly slots?: SwitchSlots;
  readonly slotProps?: SwitchSlotProps;
}
