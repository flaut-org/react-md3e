import { createRef } from 'react';
import { Card, cardClasses, cardTokens } from '..';
import type { CardClassKey, CardTokenKey, CardSlotProps } from '..';
import { surfaceTokens } from '../../surface/surface.tokens';

export const literalRootClass: 'md3e-Card-root' = cardClasses.root;
export const literalToken: '--md-comp-card-hover-box-shadow' = cardTokens.hoverBoxShadow;
export const variantClass: CardClassKey = 'elevated';
export const stateClass: CardClassKey = 'dragged';
export const tokenKey: CardTokenKey = 'disabledContainerColor';
export const slotProps: CardSlotProps<'article'> = {
  root: ({ variant, dragged }) => ({
    className: `${cardClasses[variant]} ${dragged ? cardClasses.dragged : ''} consumer-card`,
    style: {
      [cardTokens.disabledContainerColor]: '#e5ddef',
      [cardTokens.focusOutlineColor]: 'navy',
      [cardTokens.hoverBoxShadow]: '0 3px 12px #27134a33',
      [cardTokens.elevatedHoverBoxShadow]: '0 4px 14px #27134a44',
      [cardTokens.draggedBoxShadow]: '0 8px 24px #27134a44',
      [cardTokens.elevatedDraggedBoxShadow]: '0 12px 28px #27134a55',
      [surfaceTokens.borderRadius]: '20px',
      [surfaceTokens.containerColor]: '#f2ecff',
      [surfaceTokens.boxShadow]: 'none',
      paddingInline: 16,
    },
    ref: createRef<HTMLElement>(),
    onClick: (event) => event.currentTarget.focus(),
  }),
};
export const customizedCard = (
  <Card component="article" variant="elevated" dragged slots={{ root: 'section' }} slotProps={slotProps}>
    Trip content
  </Card>
);

// @ts-expect-error no private selector/diagnostic marker is a public class key.
export const privateClass: CardClassKey = 'data-variant';
// @ts-expect-error Card delegates corner control instead of exposing an unused duplicate token.
export const duplicateToken: CardTokenKey = 'borderRadius';
// @ts-expect-error exact readonly class values cannot be changed.
cardClasses.root = 'custom-root';
// @ts-expect-error exact readonly token values cannot be changed.
cardTokens.hoverBoxShadow = '--custom-shadow';
// @ts-expect-error normal CSS property spelling remains checked alongside token declarations.
export const misspelledStyle: CardSlotProps = { root: { style: { colour: 'navy' } } };
