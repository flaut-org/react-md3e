import { css } from '@linaria/core';
import { motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { collapsibleTokens } from './collapsible.tokens';

const panel = {
  'height': 'var(--collapsible-panel-height)',
  'opacity': 1,
  'overflow': `var(${collapsibleTokens.overflow}, hidden)`,
  'transition': `height var(${collapsibleTokens.heightTransition}, ${motion('spatial', 'default')}), opacity var(${collapsibleTokens.opacityTransition}, ${motion('effects')})`,
  '&[hidden]': { display: 'none' },
  '&[data-starting-style], &[data-ending-style]': { height: 0, opacity: 0 },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const content = { display: 'flow-root', minBlockSize: 0 } satisfies StyleObject;

export const collapsiblePanel = css`
  ${panel}
`;
export const collapsibleContent = css`
  ${content}
`;
