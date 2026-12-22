import { css } from '@linaria/core';
import { nativeHidden } from '../../../styles/native-hidden';
import type { StyleObject } from '../../../styles/style-object.types';
import { cardMediaTokens } from './card-media.tokens';

const mediaStyles = {
  ...nativeHidden,
  display: 'block',
  inlineSize: `var(${cardMediaTokens.width}, 100%)`,
  maxInlineSize: `var(${cardMediaTokens.maxWidth}, 100%)`,
  objectFit: `var(${cardMediaTokens.objectFit}, cover)` as NonNullable<StyleObject['objectFit']>,
} satisfies StyleObject;

export const cardMedia = css`
  ${mediaStyles}
`;
