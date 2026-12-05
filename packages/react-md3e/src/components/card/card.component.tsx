import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { Surface } from '../surface/surface.component';
import { cardClasses } from './card.classes';
import { cardRoot } from './card.styles';
import type { SurfaceElement } from '../surface/surface.types';
import type { CardOwnerState, CardProps } from './card.types';

const colors = { filled: 'surfaceContainerHighest', elevated: 'surfaceContainerLow', outlined: 'surface' } as const;

/** A noninteractive container; compose a CardActionArea for an independently hydrated primary action. */
export function Card<C extends SurfaceElement = 'div'>({
  component,
  variant = 'filled',
  shape = 'medium',
  dragged = false,
  children,
  slots,
  slotProps,
}: CardProps<C>) {
  const ownerState: CardOwnerState = { component: component ?? 'div', variant, shape, dragged };
  const rootProps = mergeSlotProps<SurfaceElement>(
    {
      className: [cardRoot, cardClasses.root, cardClasses[variant], dragged && cardClasses.dragged]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return (
    <Surface<SurfaceElement>
      component={component}
      shape={shape}
      color={colors[variant]}
      elevation={variant === 'elevated' ? 1 : 0}
      variant={variant === 'outlined' ? 'outlined' : 'filled'}
      clip
      {...(slots ? { slots } : {})}
      slotProps={{
        root: {
          ...rootProps,
          'data-md3-card': '',
          'data-variant': variant,
          'data-dragged': dragged,
        },
      }}
    >
      {children}
    </Surface>
  );
}

registerSlotComponent(Card, 'root');
