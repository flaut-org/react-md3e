import type { ElementType } from 'react';
import type {
  TimelineNativeProps,
  TimelineRootOwnProps,
  TimelineRootSlots,
  TimelineRootSlotProps,
  TimelinePosition,
} from '../timeline-root.types';
import type { TimelineItemClassKey } from './timeline-item.classes';

export interface TimelineItemOwnerState {
  readonly position: TimelinePosition | undefined;
}

export type TimelineItemSlots<C extends ElementType = 'li'> = TimelineRootSlots<C>;
export type TimelineItemSlotProps<C extends ElementType = 'li'> = TimelineRootSlotProps<C, TimelineItemOwnerState>;

interface TimelineItemOwnProps<C extends ElementType> extends TimelineRootOwnProps<
  C,
  TimelineItemOwnerState,
  TimelineItemClassKey
> {
  readonly position?: TimelinePosition;
}

export type TimelineItemProps<C extends ElementType = 'li'> = TimelineItemOwnProps<C> &
  TimelineNativeProps<C, TimelineItemOwnProps<C>>;
