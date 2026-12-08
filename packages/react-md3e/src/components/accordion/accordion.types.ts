import type { ElementType, ReactNode, SyntheticEvent } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { AccordionNativeProps, AccordionPartOwnProps } from './accordion-part.types';
import type { AccordionClassKey } from './accordion.classes';

export interface AccordionOwnerState {
  readonly expanded: boolean;
  readonly disabled: boolean;
  readonly disableGutters: boolean;
  readonly square: boolean;
}

interface AccordionElements<C extends ElementType> {
  readonly root: C;
  readonly heading: 'h3';
  readonly transition: 'div';
  readonly region: 'div';
}

export type AccordionSlots<C extends ElementType = 'div'> = Slots<AccordionElements<C>>;

export interface AccordionTransitionSlotProps extends SlotProps<'div'> {
  readonly unmountOnExit?: boolean;
  readonly mountOnEnter?: boolean;
}

export interface AccordionSlotProps<C extends ElementType = 'div'> {
  readonly root?: SlotPropsValue<SlotProps<C>, AccordionOwnerState>;
  readonly heading?: SlotPropsValue<SlotProps<'h3'> & { readonly component?: ElementType }, AccordionOwnerState>;
  readonly transition?: SlotPropsValue<AccordionTransitionSlotProps, AccordionOwnerState>;
  readonly region?: SlotPropsValue<SlotProps<'div'>, AccordionOwnerState>;
}

interface AccordionOwnProps<C extends ElementType> extends Omit<
  AccordionPartOwnProps<C, AccordionOwnerState, AccordionClassKey>,
  'slots' | 'slotProps'
> {
  readonly children: NonNullable<ReactNode>;
  readonly defaultExpanded?: boolean;
  readonly expanded?: boolean;
  readonly disabled?: boolean;
  readonly disableGutters?: boolean;
  readonly square?: boolean;
  readonly elevation?: 0 | 1 | 2 | 3 | 4 | 5;
  readonly variant?: 'elevation' | 'outlined';
  readonly onChange?: (event: SyntheticEvent, expanded: boolean) => void;
  readonly slots?: AccordionSlots<C>;
  readonly slotProps?: AccordionSlotProps<C>;
}

export type AccordionProps<C extends ElementType = 'div'> = AccordionOwnProps<C> &
  AccordionNativeProps<C, AccordionOwnProps<C>>;
