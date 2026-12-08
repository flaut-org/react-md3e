import type { ElementType } from 'react';
import type {
  TimelineNativeProps,
  TimelineRootOwnProps,
  TimelineRootSlots,
  TimelineRootSlotProps,
} from '../timeline-root.types';
import type { TimelineConnectorClassKey } from './timeline-connector.classes';

export type TimelineConnectorOwnerState = Record<never, never>;

export type TimelineConnectorSlots<C extends ElementType = 'span'> = TimelineRootSlots<C>;
export type TimelineConnectorSlotProps<C extends ElementType = 'span'> = TimelineRootSlotProps<
  C,
  TimelineConnectorOwnerState
>;

type TimelineConnectorOwnProps<C extends ElementType> = TimelineRootOwnProps<
  C,
  TimelineConnectorOwnerState,
  TimelineConnectorClassKey
>;

export type TimelineConnectorProps<C extends ElementType = 'span'> = TimelineConnectorOwnProps<C> &
  TimelineNativeProps<C, TimelineConnectorOwnProps<C>>;
