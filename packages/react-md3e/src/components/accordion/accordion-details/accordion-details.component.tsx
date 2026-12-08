import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { renderAccordionPart } from '../accordion-part';
import { accordionDetailsClasses } from './accordion-details.classes';
import { accordionDetailsRoot } from './accordion-details.styles';
import type { AccordionDetailsProps } from './accordion-details.types';

export function AccordionDetails<C extends ElementType = 'div'>({
  component,
  children,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: AccordionDetailsProps<C>) {
  return renderAccordionPart(
    slots?.root ?? component ?? 'div',
    `${accordionDetailsRoot} ${accordionDetailsClasses.root} ${classes?.root ?? ''}`,
    nativeProps,
    slotProps?.root,
    {},
    children,
  );
}

registerSlotComponent(AccordionDetails);
