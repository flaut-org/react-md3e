import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';
import type { ComponentStyle } from '../../styles/component-style.types';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type TimelinePosition = 'left' | 'right' | 'alternate' | 'alternate-reverse';

interface TimelineElements<C extends ElementType> {
  readonly root: C;
}

/** Shared native compatibility contract, private to the Timeline family. */
export type TimelineRootSlots<C extends ElementType> = Slots<TimelineElements<C>>;
export type TimelineRootSlotProps<C extends ElementType, State> = SlotPropsMap<TimelineElements<C>, State>;

export interface TimelineRootOwnProps<C extends ElementType, State, Key extends string> {
  readonly component?: C;
  readonly children?: ReactNode;
  readonly classes?: Partial<Record<Key, string>>;
  readonly slots?: TimelineRootSlots<C>;
  readonly slotProps?: TimelineRootSlotProps<C, State>;
  readonly style?: ComponentStyle;
}

export type TimelineNativeProps<C extends ElementType, Own> = Omit<
  ComponentPropsWithRef<C>,
  keyof Own | 'dangerouslySetInnerHTML'
>;
