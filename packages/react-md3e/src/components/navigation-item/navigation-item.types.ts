import type { ElementType, ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { NavigationValue } from '../navigation/navigation.types';

type Selection =
  | { readonly value: NavigationValue; readonly selected?: never }
  | { readonly value?: never; readonly selected?: boolean };

export interface NavigationItemOwnerState {
  readonly value: NavigationValue | undefined;
  readonly selected: boolean;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly label: ReactNode;
  readonly icon: ReactNode;
  readonly selectedIcon: ReactNode;
  readonly badge: ReactNode;
  readonly children: ReactNode;
  readonly component: ElementType | undefined;
  readonly href: string | undefined;
  readonly link: boolean;
}

interface NavigationItemSlotElements<C extends ElementType> {
  readonly root: C;
  readonly surface: 'span';
  readonly indicator: 'span';
  readonly icon: 'span';
  readonly label: 'span';
  readonly bottomLabel: 'span';
  readonly badge: 'span';
  readonly ripple: 'span';
  readonly focusRing: 'span';
  readonly inlineFocusRing: 'span';
}

export type NavigationItemSlots<C extends ElementType = 'button'> = Slots<NavigationItemSlotElements<C>>;
export type NavigationItemSlotProps<C extends ElementType = 'button'> = SlotPropsMap<
  NavigationItemSlotElements<C>,
  NavigationItemOwnerState
>;

type Appearance = Selection & {
  readonly children?: ReactNode;
  readonly label?: ReactNode;
  readonly icon?: ReactNode;
  readonly selectedIcon?: ReactNode;
  readonly badge?: ReactNode;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
};

interface NavigationItemCommonProps<C extends ElementType> {
  readonly component?: C;
  /** A navigation destination uses an anchor root unless a component is supplied. */
  readonly href?: string;
  readonly slots?: NavigationItemSlots<C>;
  readonly slotProps?: NavigationItemSlotProps<C>;
}

export type NavigationItemProps<C extends ElementType = 'button'> = Appearance & NavigationItemCommonProps<C>;

export type NavigationItemLinkProps = Appearance &
  Omit<NavigationItemCommonProps<'a'>, 'href' | 'component'> & {
    readonly href: string;
    readonly component?: 'a';
  };
