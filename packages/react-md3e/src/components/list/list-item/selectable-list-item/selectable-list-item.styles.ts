import { css } from '@linaria/core';
import { motion, color } from '../../../../styles/theme-tokens';
import type { StyleObject } from '../../../../styles/style-object.types';
import { listItemTokens } from '../list-item.tokens';

const controlStyles = {
  'position': 'relative',
  'display': 'flex',
  'alignItems': 'inherit',
  'gap': `var(${listItemTokens.gap}, 12px)`,
  'inlineSize': '100%',
  'minBlockSize': 'inherit',
  'boxSizing': 'border-box',
  'paddingBlock': `var(${listItemTokens.paddingBlock}, 10px)`,
  'paddingInline': `var(${listItemTokens.paddingInline}, 16px)`,
  'margin': 0,
  'border': 0,
  'borderRadius': 'inherit',
  'font': 'inherit',
  'textAlign': 'start',
  'color': 'inherit',
  'background': 'transparent',
  'outline': 'none',
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    backgroundColor: `var(${listItemTokens.stateLayerColor}, ${color('onSurface')})`,
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  '&:focus-visible::before': { opacity: `var(${listItemTokens.focusStateLayerOpacity}, 0.1)` },
  '&:active:not(:has([data-md3-ripple-ink])):not(:disabled)::before': {
    opacity: `var(${listItemTokens.pressedStateLayerOpacity}, 0.1)`,
  },
  '&:disabled': { cursor: 'default' },
  '@media (hover: hover)': {
    '&:hover:not(:disabled)::before': { opacity: `var(${listItemTokens.hoverStateLayerOpacity}, 0.08)` },
    '&:hover:focus-visible::before': { opacity: `var(${listItemTokens.focusStateLayerOpacity}, 0.1)` },
    '&:hover:active:not(:has([data-md3-ripple-ink])):not(:disabled)::before': {
      opacity: `var(${listItemTokens.pressedStateLayerOpacity}, 0.1)`,
    },
  },
  '@media (prefers-reduced-motion: reduce)': { '&::before': { transition: 'none' } },
} satisfies StyleObject;

export const listControl = css`
  ${controlStyles}
`;
