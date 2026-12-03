import type { ReactNode, SyntheticEvent } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type ChipKind = 'assist' | 'filter' | 'input' | 'suggestion';
export type ChipVariant = 'outlined' | 'elevated';
export type ChipShape = 'standard' | 'expressive';

export interface ChipOwnerState {
  readonly kind: ChipKind;
  readonly variant: ChipVariant;
  readonly shape: ChipShape;
  readonly selected: boolean;
  readonly disabled: boolean;
  readonly dragged: boolean;
  readonly disableRipple: boolean;
  readonly readOnly: boolean;
  readonly removable: boolean;
}

interface ChipSlotElements {
  readonly root: 'div';
  readonly action: 'button';
  readonly label: 'span';
  readonly avatar: 'span';
  readonly icon: 'span';
  readonly selectedIcon: 'span';
  readonly trailingIcon: 'span';
  readonly deleteButton: 'button';
  readonly deleteIcon: 'span';
}

export type ChipSlots = Slots<ChipSlotElements>;
export type ChipSlotProps = SlotPropsMap<ChipSlotElements, ChipOwnerState>;

interface ChipCommonProps {
  readonly label: ReactNode;
  readonly icon?: ReactNode;
  readonly trailingIcon?: ReactNode;
  readonly disabled?: boolean;
  /** Visual dragged state; the application owns drag-and-drop behavior. */
  readonly dragged?: boolean;
  readonly disableRipple?: boolean;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly name?: string;
  readonly value?: string;
  readonly form?: string;
  readonly slots?: ChipSlots;
  readonly slotProps?: ChipSlotProps;
}

interface ChipSelectionProps {
  readonly selected?: boolean;
  readonly defaultSelected?: boolean;
  readonly onSelectedChange?: (event: Event, selected: boolean) => void | boolean;
  readonly selectedIcon?: ReactNode;
}

interface ChipRemovalProps {
  readonly onDelete?: (event: SyntheticEvent<HTMLElement>) => void;
  /** Defaults to Boolean(onDelete). Useful when a composition primitive owns removal. */
  readonly removable?: boolean;
  readonly deleteIcon?: ReactNode;
  /** Defaults to "Remove <label>" for a string label; required for a complex label. */
  readonly deleteLabel?: string;
}

type ActionChipProps = ChipCommonProps & {
  readonly kind: 'assist' | 'suggestion';
  readonly variant?: ChipVariant;
  readonly shape?: 'standard';
  readonly selected?: never;
  readonly defaultSelected?: never;
  readonly onSelectedChange?: never;
  readonly selectedIcon?: never;
  readonly avatar?: never;
  readonly readOnly?: never;
  readonly onDelete?: never;
  readonly removable?: never;
  readonly deleteIcon?: never;
  readonly deleteLabel?: never;
};

type FilterChipProps = ChipCommonProps &
  ChipSelectionProps &
  ChipRemovalProps & {
    readonly kind: 'filter';
    readonly variant?: ChipVariant;
    readonly shape?: ChipShape;
    readonly avatar?: never;
    readonly readOnly?: never;
    readonly type?: 'button';
    readonly name?: never;
    readonly value?: never;
    readonly form?: never;
  };

export type InputChipProps = ChipCommonProps &
  ChipSelectionProps &
  ChipRemovalProps & {
    readonly kind: 'input';
    readonly variant?: 'outlined';
    readonly shape?: ChipShape;
    readonly avatar?: ReactNode;
    readonly selectedIcon?: never;
    readonly readOnly?: boolean;
    readonly type?: 'button';
    readonly name?: never;
    readonly value?: never;
    readonly form?: never;
  };

export type ChipProps = ActionChipProps | FilterChipProps | InputChipProps;

interface ChipSetSlotElements {
  readonly root: 'div';
}

/** The group's normalized configuration; individual chips own their selection and content. */
export interface ChipSetOwnerState {
  readonly disabled: boolean;
  readonly orientation: 'horizontal' | 'vertical';
  readonly loopFocus: boolean;
}

export type ChipSetSlots = Slots<ChipSetSlotElements>;

export type ChipSetRootSlotProps = Omit<SlotProps<'div'>, 'aria-label' | 'aria-labelledby'> &
  (
    | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
    | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string }
  );

export interface ChipSetSlotProps {
  readonly root: SlotPropsValue<ChipSetRootSlotProps, ChipSetOwnerState>;
}

export interface ChipSetProps {
  readonly children?: ReactNode;
  readonly disabled?: boolean;
  readonly orientation?: 'horizontal' | 'vertical';
  readonly loopFocus?: boolean;
  readonly slots?: ChipSetSlots;
  readonly slotProps: ChipSetSlotProps;
}
