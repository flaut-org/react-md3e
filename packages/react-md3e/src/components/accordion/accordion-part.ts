import type { ElementType, ReactNode } from 'react';
import { createSlotElement } from '../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotProps, SlotPropsValue } from '../../internal/slots/slots.types';

export function renderAccordionPart<State>(
  root: ElementType,
  className: string,
  nativeProps: object,
  rootSlot: SlotPropsValue<object, State> | undefined,
  ownerState: State,
  children: ReactNode,
) {
  const native = nativeProps as SlotProps<'div'>;
  const slot = resolveSlotProps(rootSlot, ownerState) as SlotProps<'div'> | undefined;
  const props = mergeSlotProps<'div'>(mergeSlotProps<'div'>({ className }, native), slot);

  return createSlotElement(root, { ...props, ref: mergeSlotRefs(native.ref, slot?.ref) }, children);
}
