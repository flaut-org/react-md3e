import type { ElementType, ReactNode } from 'react';
import { createSlotElement } from './render-slot-element';

interface SlotElementProps {
  readonly elementType: ElementType;
  readonly nativeProps: object;
  readonly children?: ReactNode;
}

/** JSX boundary for deferred native callbacks, without adding a host element or client boundary. */
export function SlotElement({ elementType, nativeProps, children }: SlotElementProps) {
  return createSlotElement(elementType, nativeProps, children);
}
