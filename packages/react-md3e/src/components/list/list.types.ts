import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { ListControlPosition } from '../list-item-content/list-item-content.types';

export type ListVariant = 'standard' | 'segmented';

export type ListSelectionMode = 'none' | 'single' | 'multiple';

interface ListElements {
  readonly root: 'ul';
}

export interface ListOwnerState {
  readonly variant: ListVariant;
  readonly disablePadding: boolean;
  readonly selectionMode: ListSelectionMode;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly controlPosition: ListControlPosition;
  readonly selectionIndicator: 'radio' | 'checkbox' | 'checkmark' | undefined;
}

export type ListSlots = Slots<ListElements>;
export type ListSlotProps = SlotPropsMap<ListElements, ListOwnerState>;

interface CommonListProps {
  readonly variant?: ListVariant;
  readonly disablePadding?: boolean;
  readonly children?: ReactNode;
  /** Replace the native list root; custom components must forward native props, children and ref. */
  readonly slots?: ListSlots;
}

type AccessibleName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };

interface SelectableListSlotProps {
  readonly root: SlotPropsValue<SlotProps<'ul'> & AccessibleName, ListOwnerState>;
}

interface SelectionProps {
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly controlPosition?: ListControlPosition;
}

export type ReadOnlyListProps = CommonListProps & {
  readonly slotProps?: ListSlotProps;
  readonly selectionMode?: 'none';
  readonly value?: never;
  readonly defaultValue?: never;
  readonly onValueChange?: never;
  readonly disabled?: never;
  readonly readOnly?: never;
  readonly controlPosition?: never;
  readonly selectionIndicator?: never;
};

export type SingleSelectListProps = CommonListProps &
  SelectionProps & {
    /** Root DOM props, including the listbox's required accessible name. */
    readonly slotProps: SelectableListSlotProps;
    readonly selectionMode: 'single';
    readonly value?: string | null;
    readonly defaultValue?: string | null;
    readonly onValueChange?: (value: string) => void;
    readonly selectionIndicator?: 'radio' | 'checkmark';
  };

export type MultiSelectListProps = CommonListProps &
  SelectionProps & {
    /** Root DOM props, including the listbox's required accessible name. */
    readonly slotProps: SelectableListSlotProps;
    readonly selectionMode: 'multiple';
    readonly value?: readonly string[];
    readonly defaultValue?: readonly string[];
    readonly onValueChange?: (value: string[]) => void;
    readonly selectionIndicator?: 'checkbox';
  };

export type ListProps = ReadOnlyListProps | SingleSelectListProps | MultiSelectListProps;

export type SelectableListProps = SingleSelectListProps | MultiSelectListProps;
