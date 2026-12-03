import type { ComponentPropsWithRef, ReactNode, Ref } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';

export type SearchChangeReason = 'input' | 'clear';
export type SearchInputProps = Omit<
  ComponentPropsWithRef<'input'>,
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'ref'
  | 'disabled'
  | 'readOnly'
  | 'name'
  | 'form'
  | 'type'
  | 'role'
  | 'placeholder'
>;
interface SearchBarElements {
  readonly root: 'div';
  readonly input: 'input';
  readonly leading: 'span';
  readonly trailing: 'span';
  readonly clearButton: 'button';
}

export type SearchBarSlots = Slots<SearchBarElements>;
export interface SearchBarOwnerState extends Omit<SearchBarProps, 'slots' | 'slotProps'> {
  readonly value: string;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly fullWidth: boolean;
  readonly disableClearable: boolean;
}
export type SearchBarSlotProps = SlotPropsMap<SearchBarElements, SearchBarOwnerState>;

export interface SearchBarProps {
  readonly label: string;
  readonly placeholder?: string | undefined;
  readonly value?: string | undefined;
  readonly defaultValue?: string | undefined;
  readonly onChange?: ((event: Event, value: string, reason: SearchChangeReason) => void) | undefined;
  readonly onSearch?: ((event: Event, value: string) => void | boolean) | undefined;
  readonly name?: string | undefined;
  readonly form?: string | undefined;
  readonly disabled?: boolean | undefined;
  readonly readOnly?: boolean | undefined;
  readonly fullWidth?: boolean | undefined;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  readonly disableClearable?: boolean | undefined;
  readonly clearText?: string | undefined;
  readonly inputRef?: Ref<HTMLInputElement> | undefined;
  /** Compatibility input attributes; slotProps.input takes precedence and composes handlers. */
  readonly inputProps?: SearchInputProps | undefined;
  readonly slots?: SearchBarSlots;
  readonly slotProps?: SearchBarSlotProps;
}
