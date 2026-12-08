import { css } from '@linaria/core';
import { color, motion, typography } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { rippleInk } from '../../../internal/ripple/ripple.styles';
import { accordionTokens } from '../accordion.tokens';
import { accordionSummaryClasses } from './accordion-summary.classes';
import { accordionSummaryTokens } from './accordion-summary.tokens';

const root = {
  ...typography('titleMedium'),
  '--_outline-width': '0px',
  'position': 'relative',
  'isolation': 'isolate',
  'display': 'flex',
  'alignItems': 'center',
  'boxSizing': 'border-box',
  'inlineSize': '100%',
  'minInlineSize': 0,
  'minBlockSize': `var(${accordionSummaryTokens.minHeight}, 48px)`,
  'paddingBlock': '12px',
  'paddingInline': `var(${accordionSummaryTokens.paddingInline}, 24px)`,
  'gap': `var(${accordionSummaryTokens.gap}, 8px)`,
  'border': 0,
  'borderRadius': 'inherit',
  'background': 'transparent',
  'color': 'inherit',
  'textAlign': 'start',
  'cursor': 'pointer',
  'WebkitTapHighlightColor': 'transparent',
  'transition': `min-block-size var(${accordionTokens.heightTransition}, ${motion('spatial', 'default')})`,
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  '@media (hover: hover)': {
    [`&:hover:not(:disabled):not(.${accordionSummaryClasses.expanded})::before` as const]: {
      opacity: 'var(--md-sys-state-hover-opacity, 0.08)',
    },
  },
  [`&:active:not(:disabled):not(:has(.${rippleInk}))::before` as const]: {
    opacity: 'var(--md-sys-state-pressed-opacity, 0.1)',
  },
  '&:focus-visible': { outline: `3px solid ${color('primary')}`, outlineOffset: '-3px' },
  [`&.${accordionSummaryClasses.expanded}.${accordionSummaryClasses.gutters}` as const]: {
    minBlockSize: `var(${accordionSummaryTokens.expandedMinHeight}, 64px)`,
  },
  [`&.${accordionSummaryClasses.disabled}` as const]: {
    cursor: 'default',
    color: `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
  },
  '@media (prefers-reduced-motion: reduce)': { 'transition': 'none', '&::before': { transition: 'none' } },
  '@media (forced-colors: active)': {
    '&:focus-visible': { outlineColor: 'Highlight' },
    [`&.${accordionSummaryClasses.disabled}` as const]: { color: 'GrayText' },
  },
} satisfies StyleObject;
const content = {
  display: 'block',
  flex: '1 1 auto',
  minInlineSize: 0,
  overflowWrap: 'anywhere',
} satisfies StyleObject;
const icon = {
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'flex': '0 0 auto',
  'inlineSize': `var(${accordionSummaryTokens.iconSize}, 24px)`,
  'blockSize': `var(${accordionSummaryTokens.iconSize}, 24px)`,
  'fontSize': `var(${accordionSummaryTokens.iconSize}, 24px)`,
  'transition': `transform var(${accordionTokens.heightTransition}, ${motion('spatial', 'default')})`,
  '& > svg': { inlineSize: '1em', blockSize: '1em' },
  [`&.${accordionSummaryClasses.expanded}` as const]: { transform: 'rotate(180deg)' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const accordionSummaryRoot = css`
  ${root}
`;
export const accordionSummaryContent = css`
  ${content}
`;
export const accordionSummaryIcon = css`
  ${icon}
`;
