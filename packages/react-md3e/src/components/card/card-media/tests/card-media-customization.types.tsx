import { createRef } from 'react';
import type { ComponentStyle } from '../../../../styles/component-style.types';
import { CardMedia } from '../card-media.component';
import { cardMediaClasses } from '../card-media.classes';
import type { CardMediaClassKey } from '../card-media.classes';
import { cardMediaTokens } from '../card-media.tokens';
import type { CardMediaTokenKey } from '../card-media.tokens';

export const classKey: CardMediaClassKey = 'root';
export const tokenKey: CardMediaTokenKey = 'objectFit';
export const rootClass: 'md3e-CardMedia-root' = cardMediaClasses.root;
export const widthToken: '--md-comp-card-media-width' = cardMediaTokens.width;
export const mediaStyle: ComponentStyle = {
  [cardMediaTokens.width]: '80%',
  [cardMediaTokens.maxWidth]: '32rem',
  [cardMediaTokens.objectFit]: 'contain',
  objectPosition: 'top',
};
export const customizedMedia = (
  <CardMedia
    alt="Mountain lake"
    slotProps={{
      root: ({ alt }) => ({
        'className': `local-image ${cardMediaClasses.root}`,
        'style': mediaStyle,
        'ref': createRef<HTMLImageElement>(),
        'onLoad': (event) => event.currentTarget.naturalWidth.toFixed(),
        'data-alt': alt,
      }),
    }}
  />
);

// @ts-expect-error Component token maps are readonly.
cardMediaTokens.width = '--consumer-width';
// @ts-expect-error Stable class maps are readonly.
cardMediaClasses.root = 'consumer-root';
// @ts-expect-error There is no invented image-state class.
export const disabledClass: CardMediaClassKey = 'disabled';
// @ts-expect-error Only implemented controls are exported.
export const unusedToken: CardMediaTokenKey = 'backgroundImage';
// @ts-expect-error Ordinary CSS properties remain checked.
export const invalidStyle: ComponentStyle = { objectFti: 'cover' };
