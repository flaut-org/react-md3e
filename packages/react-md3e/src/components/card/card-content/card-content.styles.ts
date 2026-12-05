import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { cardContentTokens } from './card-content.tokens';

const contentStyles = {
  paddingBlock: `var(${cardContentTokens.paddingBlock}, 16px)`,
  paddingInline: `var(${cardContentTokens.paddingInline}, 16px)`,
  minInlineSize: 0,
  overflowWrap: 'anywhere',
} satisfies StyleObject;

export const cardContent = css`
  ${contentStyles}
`;
