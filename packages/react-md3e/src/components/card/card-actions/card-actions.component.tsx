import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { cardActionsClasses } from './card-actions.classes';
import { cardActions } from './card-actions.styles';
import type { CardActionsProps } from './card-actions.types';

export function CardActions({ children, disableSpacing = false, slots, slotProps }: CardActionsProps) {
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [cardActions, cardActionsClasses.root, disableSpacing && cardActionsClasses.disableSpacing]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, { children, disableSpacing }),
  );

  return createSlotElement(
    slots?.root ?? 'div',
    { ...rootProps, 'data-md3-card-actions': '', 'data-disable-spacing': disableSpacing },
    children,
  );
}

registerSlotComponent(CardActions);
