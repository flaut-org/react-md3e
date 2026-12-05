import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { avatarTokens } from '../avatar.tokens';

const fallbackStyles = {
  position: 'absolute',
  inset: 0,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
} satisfies StyleObject;

export const avatarFallback = css`
  ${fallbackStyles}
`;

const imageStyles = {
  'position': 'absolute',
  'inset': 0,
  'inlineSize': '100%',
  'blockSize': '100%',
  // csstype's closed keyword union omits valid CSS custom-property references.
  'objectFit': `var(${avatarTokens.imageObjectFit}, cover)` as NonNullable<StyleObject['objectFit']>,
  '&[data-loading], &[data-error]': { visibility: 'hidden' },
} satisfies StyleObject;

export const avatarImage = css`
  ${imageStyles}
`;
