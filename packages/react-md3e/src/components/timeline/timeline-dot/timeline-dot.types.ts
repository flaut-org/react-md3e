import type { ElementType } from 'react';
import type {
  TimelineNativeProps,
  TimelineRootOwnProps,
  TimelineRootSlots,
  TimelineRootSlotProps,
} from '../timeline-root.types';
import type { TimelineDotClassKey } from './timeline-dot.classes';

export type TimelineDotColor = 'grey' | 'inherit' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
export type TimelineDotVariant = 'filled' | 'outlined';

export interface TimelineDotOwnerState {
  readonly color: TimelineDotColor;
  readonly variant: TimelineDotVariant;
}

export type TimelineDotSlots<C extends ElementType = 'span'> = TimelineRootSlots<C>;
export type TimelineDotSlotProps<C extends ElementType = 'span'> = TimelineRootSlotProps<C, TimelineDotOwnerState>;

interface TimelineDotOwnProps<C extends ElementType> extends TimelineRootOwnProps<
  C,
  TimelineDotOwnerState,
  TimelineDotClassKey
> {
  readonly color?: TimelineDotColor;
  readonly variant?: TimelineDotVariant;
}

export type TimelineDotProps<C extends ElementType = 'span'> = TimelineDotOwnProps<C> &
  TimelineNativeProps<C, TimelineDotOwnProps<C>>;
