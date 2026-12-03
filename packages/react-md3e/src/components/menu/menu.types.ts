import type { ComponentPropsWithRef, MouseEvent, ReactElement, ReactNode, Ref, RefObject } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { MenuSurfaceAppearance } from '../menu-surface/menu-surface.types';

export type MenuVariant = NonNullable<MenuSurfaceAppearance['variant']>;
export type MenuDensity = NonNullable<MenuSurfaceAppearance['density']>;
export type MenuLayout = NonNullable<MenuSurfaceAppearance['layout']>;
type Side = 'top' | 'bottom' | 'left' | 'right';
export type MenuPlacement = Side | `${Side}-${'start' | 'end'}`;
export type MenuCloseReason =
  'escapeKeyDown' | 'clickAway' | 'triggerClick' | 'focusOut' | 'itemClick' | 'tabKeyDown' | 'programmatic';

export interface MenuSurfaceProps {
  readonly children?: ReactNode;
  /** Separate MenuGroup/MenuRadioGroup surfaces with a transparent 2px gap. */
  readonly layout?: MenuLayout;
  readonly variant?: MenuVariant;
  /** Fine-pointer density. Coarse pointers retain 48px targets. */
  readonly density?: MenuDensity;
  readonly offset?: number;
  readonly collisionPadding?: number;
  readonly positionMethod?: 'absolute' | 'fixed';
  readonly container?: HTMLElement | null | (() => HTMLElement | null);
  /** Retain uncontrolled item selections between openings. Defaults to true. */
  readonly keepMounted?: boolean;
  readonly finalFocus?: boolean | RefObject<HTMLElement | null>;
}

interface MenuStateProps {
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: Event) => void | boolean;
  readonly onClose?: (event: Event, reason: MenuCloseReason) => void | boolean;
  readonly disabled?: boolean;
  readonly loopFocus?: boolean;
}

export interface MenuProps extends MenuSurfaceProps, MenuStateProps {
  /** A native button or component forwarding button props and ref. */
  readonly trigger: ReactElement<Pick<ComponentPropsWithRef<'button'>, 'id' | 'disabled'>>;
  readonly placement?: MenuPlacement;
  readonly modal?: boolean;
  readonly anchorEl?: Element | null | RefObject<Element | null> | (() => Element | null);
  readonly slots?: MenuSlots;
  readonly slotProps?: MenuSlotProps;
}

interface MenuPopupElements {
  readonly root: 'div';
  readonly backdrop: 'div';
  readonly positioner: 'div';
  readonly paper: 'div';
  readonly list: 'div';
}

interface MenuElements extends MenuPopupElements {
  readonly trigger: 'button';
}

/** Private popup adapters accept already resolved native props. */
export type MenuPopupSlots = Slots<MenuPopupElements>;
export type MenuPopupSlotProps = {
  readonly [Name in keyof MenuPopupElements]?: SlotPropsMap<MenuPopupElements>[Name] | undefined;
};
export type MenuSlots = MenuPopupSlots;

/** Current accepted open state and resolved defaults; Base UI details stay private. */
export type MenuOwnerState = Omit<
  MenuProps,
  | 'slots'
  | 'slotProps'
  | 'open'
  | 'disabled'
  | 'loopFocus'
  | 'modal'
  | 'variant'
  | 'density'
  | 'layout'
  | 'placement'
  | 'offset'
  | 'collisionPadding'
  | 'positionMethod'
  | 'keepMounted'
> & {
  readonly open: boolean;
  readonly disabled: boolean;
  readonly loopFocus: boolean;
  readonly modal: boolean;
  readonly variant: MenuVariant;
  readonly density: MenuDensity;
  readonly layout: MenuLayout;
  readonly placement: MenuPlacement;
  readonly offset: number;
  readonly collisionPadding: number;
  readonly positionMethod: 'absolute' | 'fixed';
  readonly keepMounted: boolean;
};

export type MenuSlotProps = SlotPropsMap<MenuElements, MenuOwnerState>;

export interface MenuItemContentProps {
  readonly children?: ReactNode;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  readonly supportingText?: ReactNode;
  /** Plain primary label for typeahead when children contain custom markup. */
  readonly textValue?: string;
}

export interface MenuItemBaseProps extends MenuItemContentProps {
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
  readonly closeOnClick?: boolean;
  /** Returning false or preventing default cancels activation and dismissal. */
  readonly onClick?: (event: MouseEvent<HTMLElement>) => void | boolean;
}

export interface MenuItemProps extends MenuItemBaseProps {
  /** Visual selection for application-owned navigation; use radio/checkbox items for settings. */
  readonly selected?: boolean;
  readonly href?: string;
  readonly target?: ComponentPropsWithRef<'a'>['target'];
  readonly rel?: string;
  readonly download?: string | boolean;
  readonly slots?: MenuItemSlots;
  readonly slotProps?: MenuItemSlotProps;
}

interface MenuItemElements {
  readonly root: 'div';
  readonly content: 'span';
  readonly leadingIcon: 'span';
  readonly label: 'span';
  readonly supportingText: 'span';
  readonly trailing: 'span';
}

export type MenuItemSlots = Slots<MenuItemElements>;

/** The native action is a div, or an anchor when href is supplied. */
export type MenuItemRootSlotProps = Omit<SlotProps<'div'>, 'ref'> & { readonly ref?: Ref<HTMLElement> };

export type MenuItemOwnerState = Omit<
  MenuItemProps,
  'slots' | 'slotProps' | 'disabled' | 'disableRipple' | 'closeOnClick' | 'selected'
> & {
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly closeOnClick: boolean;
  readonly selected: boolean;
};

export type MenuItemSlotProps = Omit<SlotPropsMap<MenuItemElements, MenuItemOwnerState>, 'root'> & {
  readonly root?: SlotPropsValue<MenuItemRootSlotProps, MenuItemOwnerState>;
};

export interface MenuCheckboxItemProps extends MenuItemBaseProps {
  readonly checked?: boolean;
  readonly defaultChecked?: boolean;
  readonly onChange?: (event: Event, checked: boolean) => void | boolean;
  readonly slots?: MenuCheckboxItemSlots;
  readonly slotProps?: MenuCheckboxItemSlotProps;
}

export type MenuCheckboxItemSlots = Slots<MenuItemElements>;

/** Accepted checked and effective disabled state come directly from the menu primitive. */
export type MenuCheckboxItemOwnerState = Omit<
  MenuCheckboxItemProps,
  'slots' | 'slotProps' | 'checked' | 'disabled' | 'disableRipple' | 'closeOnClick'
> & {
  readonly checked: boolean;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly closeOnClick: boolean;
};

export type MenuCheckboxItemSlotProps = Omit<SlotPropsMap<MenuItemElements, MenuCheckboxItemOwnerState>, 'root'> & {
  readonly root?: SlotPropsValue<MenuItemRootSlotProps, MenuCheckboxItemOwnerState>;
};

export interface MenuRadioItemProps extends MenuItemBaseProps {
  readonly value: string;
  readonly slots?: MenuRadioItemSlots;
  readonly slotProps?: MenuRadioItemSlotProps;
}

export type MenuRadioItemSlots = Slots<MenuItemElements>;

/** Accepted group selection and effective disabled state come from the menu primitive. */
export type MenuRadioItemOwnerState = Omit<
  MenuRadioItemProps,
  'slots' | 'slotProps' | 'disabled' | 'disableRipple' | 'closeOnClick'
> & {
  readonly checked: boolean;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly closeOnClick: boolean;
};

export type MenuRadioItemSlotProps = Omit<SlotPropsMap<MenuItemElements, MenuRadioItemOwnerState>, 'root'> & {
  readonly root?: SlotPropsValue<MenuItemRootSlotProps, MenuRadioItemOwnerState>;
};

interface MenuGroupElements {
  readonly root: 'div';
  readonly label: 'div';
}

export type MenuGroupSlots = Slots<MenuGroupElements>;

/** Supplied group content; menu interaction state stays with the containing Menu. */
export type MenuGroupOwnerState = Omit<MenuGroupProps, 'slots' | 'slotProps'>;

export type MenuGroupSlotProps = SlotPropsMap<MenuGroupElements, MenuGroupOwnerState>;

export interface MenuGroupProps {
  readonly children?: ReactNode;
  readonly label?: ReactNode;
  readonly slots?: MenuGroupSlots;
  readonly slotProps?: MenuGroupSlotProps;
}

interface MenuRadioGroupElements {
  readonly root: 'div';
  readonly label: 'div';
}

export type MenuRadioGroupSlots = Slots<MenuRadioGroupElements>;

/** Current accepted selection and inherited disabled state; primitive details stay private. */
export type MenuRadioGroupOwnerState = Omit<MenuRadioGroupProps, 'slots' | 'slotProps' | 'value' | 'disabled'> & {
  readonly value: string | undefined;
  readonly disabled: boolean;
};

export type MenuRadioGroupSlotProps = SlotPropsMap<MenuRadioGroupElements, MenuRadioGroupOwnerState>;

export interface MenuRadioGroupProps {
  readonly children?: ReactNode;
  readonly label?: ReactNode;
  readonly value?: string;
  readonly defaultValue?: string;
  readonly disabled?: boolean;
  readonly onChange?: (event: Event, value: string) => void | boolean;
  readonly slots?: MenuRadioGroupSlots;
  readonly slotProps?: MenuRadioGroupSlotProps;
}

interface MenuDividerElements {
  readonly root: 'div';
}

/** Specialized menu dividers retain the existing horizontal, noninteractive contract. */
export interface MenuDividerOwnerState {
  readonly orientation: 'horizontal';
}

export type MenuDividerSlots = Slots<MenuDividerElements>;
export type MenuDividerSlotProps = SlotPropsMap<MenuDividerElements, MenuDividerOwnerState>;

export interface MenuDividerProps {
  readonly slots?: MenuDividerSlots;
  readonly slotProps?: MenuDividerSlotProps;
}

export interface MenuSubmenuProps extends MenuSurfaceProps, MenuStateProps {
  readonly label: ReactNode;
  readonly leading?: ReactNode;
  readonly textValue?: string;
  readonly slots?: MenuSubmenuSlots;
  readonly slotProps?: MenuSubmenuSlotProps;
}

interface MenuSubmenuElements extends MenuPopupElements {
  readonly trigger: 'div';
  readonly content: 'span';
  readonly leadingIcon: 'span';
  readonly label: 'span';
  readonly trailing: 'span';
  readonly arrow: 'svg';
}

export type MenuSubmenuSlots = Slots<MenuSubmenuElements>;

/** Accepted open state and resolved inherited/default configuration; primitive details stay private. */
export type MenuSubmenuOwnerState = Omit<
  MenuSubmenuProps,
  | 'slots'
  | 'slotProps'
  | 'open'
  | 'disabled'
  | 'loopFocus'
  | 'variant'
  | 'density'
  | 'layout'
  | 'offset'
  | 'collisionPadding'
  | 'positionMethod'
  | 'keepMounted'
> & {
  readonly open: boolean;
  readonly disabled: boolean;
  readonly loopFocus: boolean;
  readonly variant: MenuVariant;
  readonly density: MenuDensity;
  readonly layout: MenuLayout;
  readonly offset: number;
  readonly collisionPadding: number;
  readonly positionMethod: 'absolute' | 'fixed';
  readonly keepMounted: boolean;
};

export type MenuSubmenuSlotProps = SlotPropsMap<MenuSubmenuElements, MenuSubmenuOwnerState>;
