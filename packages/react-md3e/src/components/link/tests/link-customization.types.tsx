import { createRef } from 'react';
import { Link, linkClasses, linkTokens } from '..';
import type { LinkClassKey, LinkTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const rootClass: 'md3e-Link-root' = linkClasses.root;
export const underlineClass: 'md3e-Link-underlineHover' = linkClasses.underlineHover;
export const colorToken: '--md-comp-link-color' = linkTokens.color;
export const classKey: LinkClassKey = 'underlineNone';
export const tokenKey: LinkTokenKey = 'focusOutlineOffset';
export const style: ComponentStyle = {
  [linkTokens.color]: '#123456',
  [linkTokens.focusOutlineWidth]: '4px',
  [linkTokens.disabledOpacity]: 0.5,
  textDecorationStyle: 'dashed',
};
export const customized = (
  <Link
    underline="hover"
    slotProps={{
      root: {
        href: '/trips',
        className: linkClasses.root,
        style,
        ref: createRef<HTMLAnchorElement>(),
      },
    }}
  >
    Trips
  </Link>
);
export const inlineTokenStyle = (
  <Link slotProps={{ root: { style: { [linkTokens.underlineThickness]: '2px', [linkTokens.disabledOpacity]: 0.6 } } }}>
    Trips
  </Link>
);
export const callbackTokenStyle = (
  <Link
    slotProps={{ root: (state) => ({ style: { [linkTokens.color]: state.color === 'inherit' ? 'inherit' : 'red' } }) }}
  >
    Trips
  </Link>
);

// @ts-expect-error The exported semantic class keys are finite.
export const unknownClass: LinkClassKey = 'disabled';
// @ts-expect-error The exported component token keys are finite.
export const unknownToken: LinkTokenKey = 'privateColor';
// @ts-expect-error A readonly public class map cannot be changed to a generated class name.
linkClasses.root = 'private-hash';
// @ts-expect-error A readonly public token map cannot be changed by consumers.
linkTokens.color = '--other-color';
// @ts-expect-error Reusable ComponentStyle still validates ordinary CSS property names.
export const invalidStyle: ComponentStyle = { colro: 'red' };
