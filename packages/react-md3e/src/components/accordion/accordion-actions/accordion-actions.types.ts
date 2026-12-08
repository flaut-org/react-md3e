import type { ElementType } from 'react';
import type { AccordionNativeProps, AccordionPartOwnProps } from '../accordion-part.types';
import type { AccordionActionsClassKey } from './accordion-actions.classes';

export interface AccordionActionsOwnerState {
  readonly disableSpacing: boolean;
}

interface OwnProps<C extends ElementType> extends AccordionPartOwnProps<
  C,
  AccordionActionsOwnerState,
  AccordionActionsClassKey
> {
  readonly disableSpacing?: boolean;
}

export type AccordionActionsProps<C extends ElementType = 'div'> = OwnProps<C> & AccordionNativeProps<C, OwnProps<C>>;
export type AccordionActionsSlots<C extends ElementType = 'div'> = NonNullable<OwnProps<C>['slots']>;
export type AccordionActionsSlotProps<C extends ElementType = 'div'> = NonNullable<OwnProps<C>['slotProps']>;
