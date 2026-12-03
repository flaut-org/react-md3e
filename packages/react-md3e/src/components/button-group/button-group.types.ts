import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { ButtonOwnerState, ButtonShape, ButtonSize, ButtonVariant } from '../button/button.types';

export type ButtonGroupVariant = 'connected' | 'standard';

interface ButtonGroupElements {
  readonly root: 'div';
}

/** Supplied configuration; Base UI exclusively owns accepted uncontrolled selection and focus. */
export interface ButtonGroupOwnerState {
  readonly children: ReactNode;
  readonly variant: ButtonGroupVariant;
  readonly size: ButtonSize;
  readonly buttonVariant: Exclude<ButtonVariant, 'text'>;
  readonly disabled: boolean;
  readonly allowEmpty: boolean;
  readonly fullWidth: boolean;
  readonly orientation: 'horizontal' | 'vertical';
  readonly selectionMode: 'single' | 'multiple' | 'none';
  readonly value: string | readonly string[] | null | undefined;
  readonly defaultValue: string | readonly string[] | null | undefined;
  readonly onChange: ButtonGroupProps['onChange'];
}

export type ButtonGroupSlots = Slots<ButtonGroupElements>;

/** A group must have an accessible name on its actual native root. */
export type ButtonGroupRootSlotProps = Omit<SlotProps<'div'>, 'aria-label' | 'aria-labelledby'> &
  (
    | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
    | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string }
  );

export interface ButtonGroupSlotProps {
  readonly root: SlotPropsValue<ButtonGroupRootSlotProps, ButtonGroupOwnerState>;
}

export interface ButtonGroupCommonProps {
  readonly children?: ReactNode;
  readonly variant?: ButtonGroupVariant;
  readonly size?: ButtonSize;
  readonly buttonVariant?: Exclude<ButtonVariant, 'text'>;
  readonly disabled?: boolean;
  readonly allowEmpty?: boolean;
  readonly fullWidth?: boolean;
  readonly orientation?: 'horizontal' | 'vertical';
  readonly slots?: ButtonGroupSlots;
  readonly slotProps: ButtonGroupSlotProps;
}
export type ButtonGroupProps = ButtonGroupCommonProps &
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
    | {
        readonly selectionMode: 'none';
        readonly value?: never;
        readonly defaultValue?: never;
        readonly onChange?: never;
      }
  );
interface ButtonGroupButtonElements {
  readonly root: 'button';
  readonly startIcon: 'span';
  readonly endIcon: 'span';
  readonly label: 'span';
  readonly loadingIndicator: 'span';
}

/** Group appearance plus the actual Toggle selection and disabled state in selection modes. */
export interface ButtonGroupButtonOwnerState extends ButtonOwnerState {
  readonly value: string;
  readonly variant: Exclude<ButtonVariant, 'text'>;
  readonly selectionMode: 'single' | 'multiple' | 'none';
}

export type ButtonGroupButtonSlots = Slots<ButtonGroupButtonElements>;
export type ButtonGroupButtonSlotProps = SlotPropsMap<ButtonGroupButtonElements, ButtonGroupButtonOwnerState>;

export interface ButtonGroupButtonProps {
  readonly value: string;
  readonly children?: ReactNode;
  readonly shape?: ButtonShape;
  readonly startIcon?: ReactNode;
  readonly endIcon?: ReactNode;
  readonly disableRipple?: boolean;
  readonly loading?: boolean;
  readonly loadingIndicator?: ReactNode;
  readonly fullWidth?: boolean;
  readonly disabled?: boolean;
  readonly slots?: ButtonGroupButtonSlots;
  readonly slotProps?: ButtonGroupButtonSlotProps;
}
