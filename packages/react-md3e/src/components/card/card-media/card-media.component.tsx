import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { cardMediaClasses } from './card-media.classes';
import { cardMedia } from './card-media.styles';
import type { CardMediaOwnerState, CardMediaProps } from './card-media.types';

export function CardMedia({ alt, src, srcSet, slots, slotProps }: CardMediaProps) {
  const ownerState: CardMediaOwnerState = { alt, src, srcSet };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);

  return createSlotElement(slots?.root ?? 'img', {
    ...mergeSlotProps<'img'>({ className: `${cardMedia} ${cardMediaClasses.root}` }, rootProps),
    alt,
    ...(src !== undefined ? { src } : {}),
    ...(srcSet !== undefined ? { srcSet } : {}),
    'data-md3-card-media': '',
  });
}

registerSlotComponent(CardMedia);
