import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { cardContentClasses } from './card-content.classes';
import { cardContent } from './card-content.styles';
import type { CardContentProps } from './card-content.types';

export function CardContent({ children, slots, slotProps }: CardContentProps) {
  const rootProps = mergeSlotProps<'div'>(
    { className: `${cardContent} ${cardContentClasses.root}` },
    resolveSlotProps(slotProps?.root, { children }),
  );

  return createSlotElement(slots?.root ?? 'div', { ...rootProps, 'data-md3-card-content': '' }, children);
}

registerSlotComponent(CardContent);
