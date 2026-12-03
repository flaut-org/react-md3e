import type { MouseEventHandler, ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { ButtonProps, ButtonSize, ButtonVariant } from '../button/button.types';
import type { MenuOwnerState, MenuProps } from '../menu/menu.types';

export type SplitButtonVariant = Exclude<ButtonVariant, 'text'>;
export type SplitButtonSize = ButtonSize;

/** Retained native primary-button options; component appearance remains owned by SplitButton. */
export type SplitButtonActionProps = Omit<SlotProps<'button'>, 'onClick'> &
  Pick<ButtonProps, 'disabled' | 'loadingIndicator' | 'href' | 'slots' | 'slotProps'>;
export type SplitButtonMenuButtonProps = Omit<
  SlotProps<'button'>,
  'type' | 'aria-label' | 'aria-labelledby' | 'aria-haspopup' | 'aria-expanded' | 'aria-controls'
>;
export type SplitButtonMenuProps = Omit<
  MenuProps,
  'trigger' | 'children' | 'disabled' | 'open' | 'defaultOpen' | 'onOpenChange' | 'onClose'
> &
  Omit<SlotProps<'div'>, 'onClose'> &
  Readonly<
    Partial<Record<'trigger' | 'children' | 'disabled' | 'open' | 'defaultOpen' | 'onOpenChange' | 'onClose', never>>
  >;

interface SplitButtonElements {
  readonly root: 'div';
  readonly button: 'button';
  readonly menuButton: 'button';
  readonly icon: 'svg';
  readonly startIcon: 'span';
  readonly label: 'span';
  readonly loadingIndicator: 'span';
  readonly portal: 'div';
  readonly backdrop: 'div';
  readonly positioner: 'div';
  readonly paper: 'div';
  readonly list: 'div';
}

/** Configuration state; the passive group does not mirror Menu's uncontrolled state. */
export type SplitButtonOwnerState = Omit<
  SplitButtonProps,
  'slots' | 'slotProps' | 'variant' | 'size' | 'disabled' | 'loading' | 'fullWidth' | 'disableRipple'
> & {
  readonly variant: SplitButtonVariant;
  readonly size: SplitButtonSize;
  readonly disabled: boolean;
  readonly loading: boolean;
  readonly fullWidth: boolean;
  readonly disableRipple: boolean;
};

/** Popup callbacks also receive Menu's accepted state without moving its state into SplitButton. */
export type SplitButtonPopupOwnerState = Omit<SplitButtonOwnerState, 'open'> & {
  readonly open: boolean;
  readonly menuState: MenuOwnerState;
};

export type SplitButtonSlots = Slots<SplitButtonElements>;
export type SplitButtonSlotProps = SlotPropsMap<
  Pick<SplitButtonElements, 'root' | 'button' | 'menuButton' | 'icon' | 'startIcon' | 'label' | 'loadingIndicator'>,
  SplitButtonOwnerState
> & {
  readonly portal?: SlotPropsValue<SlotProps<'div'>, SplitButtonPopupOwnerState>;
  readonly backdrop?: SlotPropsValue<SlotProps<'div'>, SplitButtonPopupOwnerState>;
  readonly positioner?: SlotPropsValue<SlotProps<'div'>, SplitButtonPopupOwnerState>;
  readonly paper?: SlotPropsValue<SlotProps<'div'>, SplitButtonPopupOwnerState>;
  readonly list?: SlotPropsValue<SlotProps<'div'>, SplitButtonPopupOwnerState>;
};

export interface SplitButtonProps {
  readonly children: ReactNode;
  readonly menu: ReactNode;
  /** Name the related choices, for example "More send options". */
  readonly menuButtonLabel: string;
  readonly variant?: SplitButtonVariant;
  readonly size?: SplitButtonSize;
  readonly startIcon?: ReactNode;
  readonly disabled?: boolean;
  readonly loading?: boolean;
  readonly fullWidth?: boolean;
  readonly disableRipple?: boolean;
  /** Activates only the primary action, independently of the group container and menu trigger. */
  readonly onClick?: MouseEventHandler<HTMLButtonElement>;
  readonly buttonProps?: SplitButtonActionProps;
  readonly menuButtonProps?: SplitButtonMenuButtonProps;
  readonly menuProps?: SplitButtonMenuProps;
  readonly open?: MenuProps['open'];
  readonly defaultOpen?: MenuProps['defaultOpen'];
  readonly onOpenChange?: MenuProps['onOpenChange'];
  readonly onClose?: MenuProps['onClose'];
  readonly slots?: SplitButtonSlots;
  readonly slotProps?: SplitButtonSlotProps;
}
