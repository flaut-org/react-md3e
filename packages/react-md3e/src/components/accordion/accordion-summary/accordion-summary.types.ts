import type { ElementType, ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../../internal/slots/slots.types';
import type { AccordionNativeProps, AccordionPartOwnProps } from '../accordion-part.types';
import type { AccordionSummaryClassKey } from './accordion-summary.classes';

export interface AccordionSummaryOwnerState {
  readonly expanded: boolean;
  readonly disabled: boolean;
  readonly disableGutters: boolean;
}

interface AccordionSummaryElements<C extends ElementType> {
  readonly root: C;
  readonly content: 'span';
  readonly expandIconWrapper: 'span';
}

export type AccordionSummarySlots<C extends ElementType = 'button'> = Slots<AccordionSummaryElements<C>>;
export type AccordionSummarySlotProps<C extends ElementType = 'button'> = SlotPropsMap<
  AccordionSummaryElements<C>,
  AccordionSummaryOwnerState
>;

interface AccordionSummaryOwnProps<C extends ElementType> extends Omit<
  AccordionPartOwnProps<C, AccordionSummaryOwnerState, AccordionSummaryClassKey>,
  'slots' | 'slotProps'
> {
  readonly disabled?: boolean;
  readonly expandIcon?: ReactNode;
  readonly disableRipple?: boolean;
  readonly slots?: AccordionSummarySlots<C>;
  readonly slotProps?: AccordionSummarySlotProps<C>;
}

export type AccordionSummaryProps<C extends ElementType = 'button'> = AccordionSummaryOwnProps<C> &
  AccordionNativeProps<C, AccordionSummaryOwnProps<C>>;
