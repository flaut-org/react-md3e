import type { CSSProperties, ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type SkeletonVariant = 'text' | 'rectangular' | 'rounded' | 'circular';

interface SkeletonElements {
  readonly root: 'span';
}

export interface SkeletonOwnerState {
  readonly variant: SkeletonVariant;
  readonly animation: 'pulse' | 'wave' | false;
  readonly width?: CSSProperties['width'];
  readonly height?: CSSProperties['height'];
  readonly hasChildren: boolean;
}

export type SkeletonSlots = Slots<SkeletonElements>;
export type SkeletonSlotProps = SlotPropsMap<SkeletonElements, SkeletonOwnerState>;

export interface SkeletonProps {
  readonly variant?: SkeletonVariant;
  readonly animation?: 'pulse' | 'wave' | false;
  readonly width?: CSSProperties['width'];
  readonly height?: CSSProperties['height'];
  readonly children?: ReactNode;
  /** Replacement root forwarding native span props, children and ref. */
  readonly slots?: SkeletonSlots;
  /** Native root attributes, styles, events and ref; callbacks receive resolved own props. */
  readonly slotProps?: SkeletonSlotProps;
}
