import type { ElementType, ReactNode } from 'react';
import { createSlotElement } from '../../../../internal/slots/render-slot-element';

/** Keep native slot composition in a React boundary; callback props are never executed during render. */
export function SearchSlot({
  component,
  nativeProps,
  children,
}: {
  readonly component: ElementType;
  readonly nativeProps: object;
  readonly children?: ReactNode;
}) {
  return createSlotElement(component, nativeProps, children);
}
