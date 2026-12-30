import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type TabValue = string | number;

interface TabsElements {
  readonly root: 'div';
}

/** Supplied configuration; Base UI exclusively owns accepted uncontrolled selection and fallback. */
export interface TabsOwnerState {
  readonly children: ReactNode;
  readonly variant: 'primary' | 'secondary';
  readonly value: TabValue | null | undefined;
  readonly defaultValue: TabValue | null | undefined;
  readonly onChange: TabsProps['onChange'];
  readonly orientation: 'horizontal';
}

export type TabsSlots = Slots<TabsElements>;
export type TabsSlotProps = SlotPropsMap<TabsElements, TabsOwnerState>;

export interface TabsProps {
  readonly children?: ReactNode;
  readonly variant?: 'primary' | 'secondary';
  readonly value?: TabValue | null;
  readonly defaultValue?: TabValue | null;
  /** Return false or prevent the event to cancel a user-initiated change. */
  readonly onChange?: (event: Event, value: TabValue | null) => void | boolean;
  readonly slots?: TabsSlots;
  readonly slotProps?: TabsSlotProps;
}

interface TabListElements {
  readonly root: 'div';
  readonly scroller: 'div';
  readonly list: 'div';
  readonly indicator: 'span';
}

/** Supplied list configuration; Base UI exclusively owns accepted selection and roving focus. */
export interface TabListOwnerState {
  readonly children: ReactNode;
  readonly scrollable: boolean;
  readonly selectionFollowsFocus: boolean;
  readonly loopFocus: boolean;
  readonly orientation: 'horizontal';
}

export interface TabListIndicatorOwnerState extends TabListOwnerState {
  readonly activeTabPosition: {
    readonly left: number;
    readonly right: number;
    readonly top: number;
    readonly bottom: number;
  } | null;
  readonly activeTabSize: { readonly width: number; readonly height: number } | null;
}

export type TabListSlots = Slots<TabListElements>;
export type TabListSlotProps = SlotPropsMap<Omit<TabListElements, 'indicator'>, TabListOwnerState> & {
  readonly indicator?: SlotPropsValue<SlotProps<'span'>, TabListIndicatorOwnerState>;
};

export interface TabListProps {
  readonly children?: ReactNode;
  readonly scrollable?: boolean;
  readonly selectionFollowsFocus?: boolean;
  readonly loopFocus?: boolean;
  readonly slots?: TabListSlots;
  readonly slotProps?: TabListSlotProps;
}

interface TabElements {
  readonly root: 'button';
  readonly content: 'span';
  readonly icon: 'span';
  readonly label: 'span';
  readonly badge: 'span';
  readonly ripple: 'span';
  readonly focusRing: 'span';
}

/** Own content/configuration plus actual primitive selection and disabled state. */
export interface TabOwnerState {
  readonly value: TabValue;
  readonly children: ReactNode;
  readonly label: ReactNode;
  readonly icon: ReactNode;
  readonly iconPosition: 'top' | 'start' | undefined;
  readonly badge: ReactNode;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly selected: boolean;
  readonly orientation: 'horizontal';
}

export type TabSlots = Slots<TabElements>;

/** Static identities are registered before the primitive renders its live selected state. */
export type TabRootSlotProps =
  SlotProps<'button'> | ((ownerState: TabOwnerState) => Omit<SlotProps<'button'>, 'id'> & { readonly id?: never });

export type TabSlotProps = SlotPropsMap<Omit<TabElements, 'root'>, TabOwnerState> & {
  readonly root?: TabRootSlotProps;
};

export interface TabProps {
  readonly value: TabValue;
  readonly label?: ReactNode;
  readonly children?: ReactNode;
  readonly icon?: ReactNode;
  readonly iconPosition?: 'top' | 'start';
  readonly badge?: ReactNode;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
  readonly slots?: TabSlots;
  readonly slotProps?: TabSlotProps;
}

interface TabPanelElements {
  readonly root: 'div';
}

/** Own content/configuration and actual primitive visibility/transition lifecycle. */
export interface TabPanelOwnerState {
  readonly value: TabValue;
  readonly children: ReactNode;
  readonly keepMounted: boolean;
  readonly hidden: boolean;
  readonly orientation: 'horizontal' | 'vertical';
  readonly activationDirection: 'left' | 'right' | 'up' | 'down' | 'none';
  readonly transitionStatus: 'starting' | 'ending' | 'idle' | undefined;
}

export type TabPanelSlots = Slots<TabPanelElements>;

/** A static ID replaces the generated ID in the matching tab's aria-controls. */
export type TabPanelRootSlotProps = SlotProps<'div'>;

export interface TabPanelSlotProps {
  readonly root?:
    | TabPanelRootSlotProps
    | ((ownerState: TabPanelOwnerState) => Omit<TabPanelRootSlotProps, 'id'> & { readonly id?: never });
}

export interface TabPanelProps {
  readonly value: TabValue;
  readonly children?: ReactNode;
  readonly keepMounted?: boolean;
  readonly slots?: TabPanelSlots;
  readonly slotProps?: TabPanelSlotProps;
}
