import { css } from '@linaria/core';
import { color, motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { searchClasses } from './search.classes';
import { searchTokens } from './search.tokens';

const rootStyles = {
  inlineSize: `var(${searchTokens.containerWidth}, 408px)`,
  maxInlineSize: '100%',
  boxSizing: 'border-box',
  [`&.${searchClasses.fullWidth}` as const]: {
    inlineSize: '100%',
    maxInlineSize: `var(${searchTokens.fullWidthMaxWidth}, 768px)`,
  },
} satisfies StyleObject;

export const searchRoot = css`
  ${rootStyles}
`;

const anchorStyles = {
  'marginInline': `var(${searchTokens.anchorMargin}, 24px)`,
  'transition': `margin ${motion('spatial', 'default')}`,
  [`&.${searchClasses.expanded}` as const]: { visibility: 'hidden' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const searchAnchor = css`
  ${anchorStyles}
`;

const portalStyles = {
  position: 'fixed',
  top: 0,
  left: 0,
  zIndex: `var(${searchTokens.zIndex}, 1400)`,
  isolation: 'isolate',
} satisfies StyleObject;

export const searchPortal = css`
  ${portalStyles}
`;

const backdropStyles = {
  'position': 'fixed',
  'inset': 0,
  'backgroundColor': `var(${searchTokens.backdropColor}, color-mix(in srgb, ${color('scrim')} 32%, transparent))`,
  'opacity': 1,
  'transition': `opacity ${motion('effects')}`,
  '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const searchBackdrop = css`
  ${backdropStyles}
`;
