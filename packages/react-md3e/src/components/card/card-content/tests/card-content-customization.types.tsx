import { createRef } from 'react';
import type { ComponentStyle } from '../../../../styles/component-style.types';
import { CardContent } from '../card-content.component';
import { cardContentClasses } from '../card-content.classes';
import type { CardContentClassKey } from '../card-content.classes';
import { cardContentTokens } from '../card-content.tokens';
import type { CardContentTokenKey } from '../card-content.tokens';

export const classKey: CardContentClassKey = 'root';
export const tokenKey: CardContentTokenKey = 'paddingInline';
export const rootClass: 'md3e-CardContent-root' = cardContentClasses.root;
export const blockToken: '--md-comp-card-content-padding-block' = cardContentTokens.paddingBlock;
export const bodyStyle: ComponentStyle = {
  [cardContentTokens.paddingBlock]: '12px 20px',
  [cardContentTokens.paddingInline]: '1.5rem',
  color: 'rebeccapurple',
};
export const customizedContent = (
  <CardContent
    slots={{ root: 'section' }}
    slotProps={{
      root: ({ children }) => ({
        'className': 'local-body',
        'style': bodyStyle,
        'ref': createRef<HTMLDivElement>(),
        'dir': 'rtl',
        'aria-label': children ? 'Journey details' : 'Empty body',
        'onClick': (event) => event.currentTarget.focus(),
      }),
    }}
  >
    Journey details
  </CardContent>
);

// @ts-expect-error Public token maps are readonly.
cardContentTokens.paddingBlock = '--consumer-padding';
// @ts-expect-error Stable class maps are readonly.
cardContentClasses.root = 'consumer-root';
// @ts-expect-error No invented state class is exported.
export const disabledClass: CardContentClassKey = 'disabled';
// @ts-expect-error Only implemented controls are exported.
export const unusedToken: CardContentTokenKey = 'lastChildPadding';
// @ts-expect-error Ordinary CSS properties remain checked.
export const invalidStyle: ComponentStyle = { paddingInlien: 20 };
