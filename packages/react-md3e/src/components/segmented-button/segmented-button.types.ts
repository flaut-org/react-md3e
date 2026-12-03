import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

interface SegmentedButtonElements {
  readonly root: 'div';
}

/** Current accepted selection plus the group's explicit configuration. */
export interface SegmentedButtonOwnerState {
  readonly children: ReactNode;
  readonly selectionMode: 'single' | 'multiple';
  readonly value: string | readonly string[] | null;
  readonly defaultValue: string | readonly string[] | null | undefined;
  readonly onChange: SegmentedButtonProps['onChange'];
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly allowEmpty: boolean;
  readonly fullWidth: boolean;
  readonly hideSelectionIndicator: boolean;
  readonly selectedIcon: ReactNode;
  readonly name: string | undefined;
  readonly form: string | undefined;
}

export type SegmentedButtonSlots = Slots<SegmentedButtonElements>;

/** A group must have a nonempty accessible name on its actual native root. */
export type SegmentedButtonRootSlotProps = Omit<SlotProps<'div'>, 'aria-label' | 'aria-labelledby'> &
  (
    | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
    | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string }
  );

export interface SegmentedButtonSlotProps {
  readonly root: SlotPropsValue<SegmentedButtonRootSlotProps, SegmentedButtonOwnerState>;
}

export interface SegmentedButtonCommonProps {
  readonly children?: ReactNode;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly allowEmpty?: boolean;
  readonly fullWidth?: boolean;
  readonly hideSelectionIndicator?: boolean;
  readonly selectedIcon?: ReactNode;
  readonly name?: string;
  readonly form?: string;
  readonly slots?: SegmentedButtonSlots;
  readonly slotProps: SegmentedButtonSlotProps;
}

export type SegmentedButtonProps = SegmentedButtonCommonProps &
  (
    | {
        readonly selectionMode?: 'single';
        readonly value?: string | null;
        readonly defaultValue?: string | null;
        readonly onChange?: (event: Event, value: string | null) => void | boolean;
      }
    | {
        readonly selectionMode: 'multiple';
        readonly value?: readonly string[];
        readonly defaultValue?: readonly string[];
        readonly onChange?: (event: Event, value: string[]) => void | boolean;
      }
  );

interface ButtonSegmentElements {
  readonly root: 'button';
  readonly container: 'span';
  readonly ripple: 'span';
  readonly content: 'span';
  readonly iconContainer: 'span';
  readonly selectedIcon: 'span';
  readonly icon: 'span';
  readonly label: 'span';
  readonly input: 'input';
}

/** Actual Toggle state and the owning segmented group's explicit configuration. */
export interface ButtonSegmentOwnerState {
  readonly value: string;
  readonly children: ReactNode;
  readonly icon: ReactNode;
  readonly selected: boolean;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly readOnly: boolean;
  readonly selectionMode: 'single' | 'multiple';
  readonly hideSelectionIndicator: boolean;
  readonly selectedIcon: ReactNode;
  readonly iconOnly: boolean;
  readonly leadingIcon: boolean;
  readonly name: string | undefined;
  readonly form: string | undefined;
}

export type ButtonSegmentSlots = Slots<ButtonSegmentElements>;
export type ButtonSegmentSlotProps = SlotPropsMap<ButtonSegmentElements, ButtonSegmentOwnerState>;

export interface ButtonSegmentProps {
  readonly value: string;
  readonly children?: ReactNode;
  readonly icon?: ReactNode;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
  readonly slots?: ButtonSegmentSlots;
  readonly slotProps?: ButtonSegmentSlotProps;
}
