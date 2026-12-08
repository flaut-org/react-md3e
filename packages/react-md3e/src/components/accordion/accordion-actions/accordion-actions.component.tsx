import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { renderAccordionPart } from '../accordion-part';
import { accordionActionsClasses } from './accordion-actions.classes';
import { accordionActionsRoot } from './accordion-actions.styles';
import type { AccordionActionsProps } from './accordion-actions.types';

export function AccordionActions<C extends ElementType = 'div'>({
  component,
  children,
  disableSpacing = false,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: AccordionActionsProps<C>) {
  const className = [
    accordionActionsRoot,
    accordionActionsClasses.root,
    classes?.root,
    !disableSpacing && accordionActionsClasses.spacing,
    !disableSpacing && classes?.spacing,
  ]
    .filter(Boolean)
    .join(' ');

  return renderAccordionPart(
    slots?.root ?? component ?? 'div',
    className,
    nativeProps,
    slotProps?.root,
    { disableSpacing },
    children,
  );
}

registerSlotComponent(AccordionActions);
