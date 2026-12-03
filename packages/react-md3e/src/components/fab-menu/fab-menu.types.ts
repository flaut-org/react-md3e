import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { FabSize } from '../fab/fab.types';
import type { MenuItemProps, MenuItemRootSlotProps, MenuProps } from '../menu/menu.types';

export type FabMenuColor = 'primary' | 'secondary' | 'tertiary';
export type FabMenuButtonProps = Omit<
  SlotProps<'button'>,
  | 'children'
  | 'type'
  | 'disabled'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-haspopup'
  | 'aria-expanded'
  | 'aria-controls'
  | 'aria-pressed'
> & { readonly disableRipple?: boolean };
export type FabMenuPopupProps = Omit<
  MenuProps,
  | 'trigger'
  | 'children'
  | 'open'
  | 'defaultOpen'
  | 'onOpenChange'
  | 'onClose'
  | 'disabled'
  | 'dir'
  | 'variant'
  | 'density'
  | 'layout'
  | 'placement'
  | 'anchorEl'
>;

export interface FabMenuOwnerState {
  readonly children: ReactNode;
  readonly icon: ReactNode;
  readonly label: string;
  readonly closeLabel: string;
  readonly color: FabMenuColor;
  readonly size: Exclude<FabSize, 'small'>;
  readonly lowered: boolean;
  readonly disabled: boolean;
  readonly open: boolean;
  readonly itemCount: number;
}

interface FabMenuSlotElements {
  readonly root: 'div';
  readonly fab: 'button';
  readonly icons: 'span';
  readonly icon: 'span';
  readonly openIcon: 'svg';
  readonly portal: 'div';
  readonly backdrop: 'div';
  readonly positioner: 'div';
  readonly actions: 'div';
  readonly paper: 'div';
  readonly list: 'div';
}

export type FabMenuSlots = Slots<FabMenuSlotElements>;
export type FabMenuSlotProps = Omit<SlotPropsMap<FabMenuSlotElements, FabMenuOwnerState>, 'fab'> & {
  readonly fab?: SlotPropsValue<FabMenuButtonProps, FabMenuOwnerState>;
};

export interface FabMenuProps {
  /** Two to six FabMenuItem actions, in reading order. */
  readonly children: ReactNode;
  readonly icon: ReactNode;
  readonly label: string;
  readonly closeLabel?: string;
  readonly color?: FabMenuColor;
  readonly size?: Exclude<FabSize, 'small'>;
  readonly lowered?: boolean;
  readonly disabled?: boolean;
  readonly fabProps?: FabMenuButtonProps;
  readonly menuProps?: FabMenuPopupProps;
  readonly open?: MenuProps['open'];
  readonly defaultOpen?: MenuProps['defaultOpen'];
  readonly onOpenChange?: MenuProps['onOpenChange'];
  readonly onClose?: MenuProps['onClose'];
  readonly slots?: FabMenuSlots;
  readonly slotProps?: FabMenuSlotProps;
}

interface FabMenuItemSlotElements {
  readonly root: 'div';
  readonly fab: 'div';
  readonly content: 'span';
  readonly leadingIcon: 'span';
  readonly label: 'span';
}

export type FabMenuItemOwnerState = Omit<FabMenuItemProps, 'slots' | 'slotProps' | 'disabled' | 'disableRipple'> & {
  readonly disabled: boolean;
  readonly disableRipple: boolean;
};

export type FabMenuItemSlots = Slots<FabMenuItemSlotElements>;
export type FabMenuItemSlotProps = Omit<
  SlotPropsMap<FabMenuItemSlotElements, FabMenuItemOwnerState>,
  'root' | 'fab'
> & {
  readonly root?: SlotPropsValue<MenuItemRootSlotProps, FabMenuItemOwnerState>;
  readonly fab?: SlotPropsValue<MenuItemRootSlotProps, FabMenuItemOwnerState>;
};

export interface FabMenuItemProps {
  readonly children: ReactNode;
  readonly icon?: ReactNode;
  readonly textValue?: string;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
  /** Returning false or preventing default cancels activation, navigation and dismissal. */
  readonly onClick?: NonNullable<MenuItemProps['onClick']>;
  readonly href?: string;
  readonly target?: MenuItemProps['target'];
  readonly rel?: string;
  readonly download?: string | boolean;
  readonly slots?: FabMenuItemSlots;
  readonly slotProps?: FabMenuItemSlotProps;
}
