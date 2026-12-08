import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { ComponentStyle } from '../../styles/component-style.types';

export type AccordionNativeProps<C extends ElementType, Own> = Omit<
  ComponentPropsWithRef<C>,
  keyof Own | 'dangerouslySetInnerHTML'
>;

export interface AccordionPartOwnProps<C extends ElementType, State, Key extends string> {
  readonly component?: C;
  readonly children?: ReactNode;
  readonly classes?: Partial<Record<Key, string>>;
  readonly style?: ComponentStyle;
  readonly slots?: Slots<{ readonly root: C }>;
  readonly slotProps?: SlotPropsMap<{ readonly root: C }, State>;
}
