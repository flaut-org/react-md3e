import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type BadgeVariant = 'small' | 'large';

interface BadgeElements {
  readonly root: 'span';
  readonly badge: 'span';
}

export interface BadgeOwnerState {
  readonly badgeContent: number | string | null | undefined;
  readonly variant: BadgeVariant;
  readonly max: number;
  readonly showZero: boolean;
  readonly invisible: boolean;
  readonly label: string;
  readonly hidden: boolean;
  readonly anchored: boolean;
}

export type BadgeSlots = Slots<BadgeElements>;

export interface BadgeSlotProps {
  readonly root?: SlotPropsValue<SlotProps<'span'>, BadgeOwnerState>;
  readonly badge?: SlotPropsValue<Omit<SlotProps<'span'>, 'aria-hidden' | 'tabIndex'>, BadgeOwnerState>;
}

export interface BadgeProps {
  /** Anchor content, normally an icon. Without children the badge renders inline. */
  readonly children?: ReactNode;
  /** A count or short, localized status. Large labels display at most four characters. */
  readonly badgeContent?: number | string | null | undefined;
  /** Defaults to large with content and small without content. */
  readonly variant?: BadgeVariant;
  /** Highest count before adding +. Defaults to 999; limited to 0–999. */
  readonly max?: number;
  /** Display a numeric zero rather than hiding it. */
  readonly showZero?: boolean;
  /** Hide the indicator without hiding or resizing its anchor. */
  readonly invisible?: boolean;
  /** Replacement parts forwarding native span props, children and ref. The indicator stays decorative. */
  readonly slots?: BadgeSlots;
  /** Native root/indicator attributes, styles, events and refs, or callbacks receiving current state. */
  readonly slotProps?: BadgeSlotProps;
}
