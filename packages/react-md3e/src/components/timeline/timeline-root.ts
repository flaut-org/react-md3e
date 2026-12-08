import type { ElementType, ReactNode } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotPropsValue } from '../../internal/slots/slots.types';
import type { TimelinePosition } from './timeline-root.types';

export const timelinePositionKeys = {
  'right': 'positionRight',
  'left': 'positionLeft',
  'alternate': 'positionAlternate',
  'alternate-reverse': 'positionAlternateReverse',
} as const satisfies Record<TimelinePosition, string>;

/** Merge native compatibility props and slots without evaluating or cloning opaque children. */
export function renderTimelineRoot<State>(
  root: ElementType,
  className: string,
  nativeProps: object,
  rootProps: SlotPropsValue<object, State> | undefined,
  ownerState: State,
  children: ReactNode,
  protectedProps: object = {},
) {
  const props = mergeSlotProps<ElementType>(
    mergeSlotProps<ElementType>({ className }, nativeProps),
    resolveSlotProps(rootProps, ownerState),
  );

  return createSlotElement(root, { ...props, ...protectedProps }, children);
}
