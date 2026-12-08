import type { ElementType } from 'react';
import type {
  TimelineNativeProps,
  TimelineRootOwnProps,
  TimelineRootSlots,
  TimelineRootSlotProps,
} from '../timeline-root.types';
import type { TimelineSeparatorClassKey } from './timeline-separator.classes';

export type TimelineSeparatorOwnerState = Record<never, never>;

export type TimelineSeparatorSlots<C extends ElementType = 'div'> = TimelineRootSlots<C>;
export type TimelineSeparatorSlotProps<C extends ElementType = 'div'> = TimelineRootSlotProps<
  C,
  TimelineSeparatorOwnerState
>;

type TimelineSeparatorOwnProps<C extends ElementType> = TimelineRootOwnProps<
  C,
  TimelineSeparatorOwnerState,
  TimelineSeparatorClassKey
>;

export type TimelineSeparatorProps<C extends ElementType = 'div'> = TimelineSeparatorOwnProps<C> &
  TimelineNativeProps<C, TimelineSeparatorOwnProps<C>>;
