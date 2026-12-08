import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { accordionDetailsTokens } from './accordion-details.tokens';

const root = {
  boxSizing: 'border-box',
  minInlineSize: 0,
  overflowWrap: 'anywhere',
  padding: `var(${accordionDetailsTokens.padding}, 0 24px 16px)`,
} satisfies StyleObject;

export const accordionDetailsRoot = css`
  ${root}
`;
