import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { SurfaceElement, SurfaceShape } from '../surface/surface.types';

export type CardVariant = 'filled' | 'elevated' | 'outlined';

interface CardElements<C extends SurfaceElement> {
  readonly root: C;
}

export interface CardOwnerState {
  readonly component: SurfaceElement;
  readonly variant: CardVariant;
  readonly shape: SurfaceShape;
  readonly dragged: boolean;
}

export type CardSlots<C extends SurfaceElement = 'div'> = Slots<CardElements<C>>;
export type CardSlotProps<C extends SurfaceElement = 'div'> = SlotPropsMap<CardElements<C>, CardOwnerState>;

export interface CardProps<C extends SurfaceElement = 'div'> {
  readonly component?: C | undefined;
  readonly variant?: CardVariant;
  readonly shape?: SurfaceShape;
  /** Controlled visual drag state only; the application owns reordering and alternative actions. */
  readonly dragged?: boolean;
  readonly children?: ReactNode;
  /** Replaces the actual surface root and takes precedence over component. */
  readonly slots?: CardSlots<C>;
  /** Native root attributes, events, styles and ref; callbacks receive resolved Card state. */
  readonly slotProps?: CardSlotProps<C>;
}
