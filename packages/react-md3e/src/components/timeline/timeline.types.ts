import type { ElementType } from 'react';
import type {
  TimelineNativeProps,
  TimelineRootOwnProps,
  TimelineRootSlots,
  TimelineRootSlotProps,
  TimelinePosition,
} from './timeline-root.types';
import type { TimelineClassKey } from './timeline.classes';

export interface TimelineOwnerState {
  readonly position: TimelinePosition;
}

export type TimelineSlots<C extends ElementType = 'ul'> = TimelineRootSlots<C>;
export type TimelineSlotProps<C extends ElementType = 'ul'> = TimelineRootSlotProps<C, TimelineOwnerState>;

interface TimelineOwnProps<C extends ElementType> extends TimelineRootOwnProps<
  C,
  TimelineOwnerState,
  TimelineClassKey
> {
  readonly position?: TimelinePosition;
}

export type TimelineProps<C extends ElementType = 'ul'> = TimelineOwnProps<C> &
  TimelineNativeProps<C, TimelineOwnProps<C>>;
