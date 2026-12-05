import { createRef } from 'react';
import { CardActionArea, cardActionAreaClasses, cardActionAreaTokens } from '../..';
import type { CardActionAreaClassKey, CardActionAreaTokenKey, CardActionAreaSlotProps } from '../..';

export const literalClass: 'md3e-CardActionArea-root' = cardActionAreaClasses.root;
export const literalToken: '--md-comp-card-action-area-focus-outline-width' = cardActionAreaTokens.focusOutlineWidth;
export const classKey: CardActionAreaClassKey = 'ripple';
export const tokenKey: CardActionAreaTokenKey = 'disabledContainerColor';
export const buttonSlots: CardActionAreaSlotProps = {
  root: ({ disabled }) => ({
    'className': `${cardActionAreaClasses.root} local-action`,
    'style': {
      [cardActionAreaTokens.minHeight]: '64px',
      [cardActionAreaTokens.stateLayerColor]: 'navy',
      [cardActionAreaTokens.hoverStateLayerOpacity]: 0.2,
      [cardActionAreaTokens.focusStateLayerOpacity]: 0.3,
      [cardActionAreaTokens.pressedStateLayerOpacity]: 0.4,
      [cardActionAreaTokens.focusOutlineColor]: 'purple',
      [cardActionAreaTokens.focusOutlineWidth]: '5px',
      [cardActionAreaTokens.disabledContainerColor]: 'beige',
      [cardActionAreaTokens.disabledColor]: 'gray',
      [cardActionAreaTokens.disabledMediaOpacity]: disabled ? 0.4 : 0.6,
      paddingInline: 12,
    },
    'aria-label': 'Open trip',
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
  ripple: { className: cardActionAreaClasses.ripple, ref: createRef<HTMLSpanElement>() },
};
export const customizedButton = <CardActionArea slotProps={buttonSlots}>Open trip</CardActionArea>;
export const linkSlots: CardActionAreaSlotProps<'a'> = {
  root: {
    className: 'trip-link',
    style: { [cardActionAreaTokens.minHeight]: '56px' },
    target: '_blank',
    rel: 'noopener',
    ref: createRef<HTMLAnchorElement>(),
    onClick: (event) => event.currentTarget.href,
  },
};
export const customizedLink = (
  <CardActionArea href="/trip" slotProps={linkSlots}>
    Read trip
  </CardActionArea>
);

// @ts-expect-error Focus is browser-owned, not a mirrored render class.
export const absentClass: CardActionAreaClassKey = 'focused';
// @ts-expect-error CardActionArea delegates container elevation to Card/Surface.
export const absentToken: CardActionAreaTokenKey = 'boxShadow';
// @ts-expect-error Stable classes are readonly literals.
cardActionAreaClasses.root = 'custom-root';
// @ts-expect-error Token names are readonly literals.
cardActionAreaTokens.focusOutlineWidth = '--custom-width';
// @ts-expect-error Ordinary CSS property names stay checked beside custom properties.
export const misspelledStyle: CardActionAreaSlotProps = { root: { style: { colour: 'navy' } } };
// @ts-expect-error Button-mode native refs do not become anchor refs through styling.
export const invalidRef: CardActionAreaSlotProps = { root: { ref: createRef<HTMLAnchorElement>() } };
