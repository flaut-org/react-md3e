import type { ReactNode } from 'react';
import type { SlotPropsValue, SlotProps, Slots } from '../../internal/slots/slots.types';

interface BreadcrumbsElements {
  readonly root: 'nav';
  readonly list: 'ol';
  readonly item: 'li';
  readonly separator: 'span';
}

export interface BreadcrumbsOwnerState {
  readonly wrap: boolean;
}

export interface BreadcrumbsItemOwnerState extends BreadcrumbsOwnerState {
  readonly index: number;
  readonly last: boolean;
}

export type BreadcrumbsSlots = Slots<BreadcrumbsElements>;

export interface BreadcrumbsSlotProps {
  readonly root?: SlotPropsValue<SlotProps<'nav'>, BreadcrumbsOwnerState>;
  readonly list?: SlotPropsValue<SlotProps<'ol'>, BreadcrumbsOwnerState>;
  readonly item?: SlotPropsValue<SlotProps<'li'>, BreadcrumbsItemOwnerState>;
  readonly separator?: SlotPropsValue<SlotProps<'span'>, BreadcrumbsItemOwnerState>;
}

export interface BreadcrumbsProps {
  /** Button ancestors/actions followed by a current-page label or explicitly marked navigation Button. */
  readonly children?: ReactNode;
  /** Decorative content between destinations; defaults to a directional chevron. Null omits it. */
  readonly separator?: ReactNode;
  /** Wrap complete item groups. False retains all destinations in a locally scrollable row. */
  readonly wrap?: boolean;
  readonly slots?: BreadcrumbsSlots;
  readonly slotProps?: BreadcrumbsSlotProps;
}
