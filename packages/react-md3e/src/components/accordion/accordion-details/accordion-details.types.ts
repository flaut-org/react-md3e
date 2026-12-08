import type { ElementType } from 'react';
import type { AccordionNativeProps, AccordionPartOwnProps } from '../accordion-part.types';
import type { AccordionDetailsClassKey } from './accordion-details.classes';

export type AccordionDetailsOwnerState = Readonly<Record<string, never>>;
type OwnProps<C extends ElementType> = AccordionPartOwnProps<C, AccordionDetailsOwnerState, AccordionDetailsClassKey>;
export type AccordionDetailsProps<C extends ElementType = 'div'> = OwnProps<C> & AccordionNativeProps<C, OwnProps<C>>;
export type AccordionDetailsSlots<C extends ElementType = 'div'> = NonNullable<OwnProps<C>['slots']>;
export type AccordionDetailsSlotProps<C extends ElementType = 'div'> = NonNullable<OwnProps<C>['slotProps']>;
