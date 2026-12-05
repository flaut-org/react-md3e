import { css } from '@linaria/core';
import { color, motion } from '../../../../styles/theme-tokens';
import type { StyleObject } from '../../../../styles/style-object.types';
import { componentValue } from '../../../../styles/component-value';
import { iconButtonClasses } from '../../../icon-button/icon-button.classes';
import { listClasses } from '../../list.classes';
import { listItemClasses } from '../list-item.classes';
import { listItemTokens } from '../list-item.tokens';

const rowStyles = {
  display: 'flex',
  alignItems: 'center',
  minInlineSize: 0,
  minBlockSize: 'inherit',
  borderRadius: 'inherit',
  [`&.${listItemClasses.lines3}` as const]: {
    alignItems: 'flex-start',
    [`& > .${listItemClasses.action}` as const]: { alignItems: 'flex-start' },
  },
} satisfies StyleObject;
const actionStyles = {
  'position': 'relative',
  'display': 'flex',
  'alignItems': 'center',
  'alignSelf': 'stretch',
  'flex': '1 1 0%',
  'gap': `var(${listItemTokens.gap}, 12px)`,
  'minInlineSize': 0,
  'minBlockSize': 'inherit',
  'boxSizing': 'border-box',
  'paddingBlock': `var(${listItemTokens.paddingBlock}, 10px)`,
  'paddingInline': `var(${listItemTokens.paddingInline}, 16px)`,
  'margin': 0,
  'border': 0,
  'borderRadius': 'inherit',
  'font': 'inherit',
  'textAlign': 'start',
  'textDecoration': 'none',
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
  '&:focus-visible': {
    outline: `var(${listItemTokens.focusIndicatorWidth}, 3px) solid var(${listItemTokens.focusIndicatorColor}, ${color('secondary')})`,
    outlineOffset: `calc(-1 * var(${listItemTokens.focusIndicatorWidth}, 3px))`,
  },
  '&:focus-visible::before': { opacity: `var(${listItemTokens.focusStateLayerOpacity}, 0.1)` },
  '&:active:not(:has([data-md3-ripple-ink]))::before': {
    opacity: `var(${listItemTokens.pressedStateLayerOpacity}, 0.1)`,
  },
  '&:disabled, &[aria-disabled="true"]': { cursor: 'default' },
  '&:disabled::before, &[aria-disabled="true"]::before': { opacity: 0 },
  [`&:has(~ .${listItemClasses.secondaryAction})` as const]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
  '&:not(:first-child)': {
    paddingInlineStart: `var(${listItemTokens.gap}, 12px)`,
    borderStartStartRadius: 0,
    borderEndStartRadius: 0,
  },
  [`&:has(+ .${listItemClasses.secondaryAction})` as const]: {
    paddingInlineEnd: `var(${listItemTokens.gap}, 12px)`,
  },
  [`&[aria-expanded="true"] .${listItemClasses.expansionIndicator}` as const]: {
    'backgroundColor': componentValue(
      [listItemTokens.expandedExpansionIndicatorContainerColor, listItemTokens.expansionIndicatorContainerColor],
      color('surfaceContainer'),
      [],
    ),
    'color': componentValue(
      [listItemTokens.expandedExpansionIndicatorColor, listItemTokens.expansionIndicatorColor],
      'var(--_list-label)',
      [],
    ),
    '& > svg': { transform: 'rotate(180deg)' },
  },
  [`&:disabled .${listItemClasses.expansionIndicator}` as const]: {
    backgroundColor: 'transparent',
    color: 'var(--_list-label)',
  },
  '@media (hover: hover)': {
    '&:hover:not(:disabled):not([aria-disabled="true"])::before': {
      opacity: `var(${listItemTokens.hoverStateLayerOpacity}, 0.08)`,
    },
    '&:hover:focus-visible::before': { opacity: `var(${listItemTokens.focusStateLayerOpacity}, 0.1)` },
    '&:hover:active:not(:has([data-md3-ripple-ink])):not(:disabled):not([aria-disabled="true"])::before': {
      opacity: `var(${listItemTokens.pressedStateLayerOpacity}, 0.1)`,
    },
  },
  '@media (prefers-reduced-motion: reduce)': { '&::before': { transition: 'none' } },
  '@media (forced-colors: active)': {
    '&:focus-visible': { outlineColor: 'Highlight' },
  },
} satisfies StyleObject;
const slotStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  alignSelf: 'stretch',
  flexShrink: 0,
  minInlineSize: `var(${listItemTokens.supplementaryActionMinSize}, 48px)`,
  minBlockSize: `var(${listItemTokens.supplementaryActionMinSize}, 48px)`,
  gap: `var(${listItemTokens.gap}, 12px)`,
  paddingInline: `var(${listItemTokens.supplementaryActionPaddingInline}, 8px)`,
  color: 'var(--_list-icon)',
  boxSizing: 'border-box',
  [`& > .${iconButtonClasses.root}` as const]: { alignSelf: 'stretch', blockSize: 'auto' },
} satisfies StyleObject;
const iconStyles = {
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'inlineSize': `var(${listItemTokens.expansionIndicatorSize}, 40px)`,
  'blockSize': `var(${listItemTokens.expansionIndicatorSize}, 40px)`,
  'borderRadius': `var(${listItemTokens.expansionIndicatorShape}, var(--md-sys-shape-corner-full, 9999px))`,
  'backgroundColor': `var(${listItemTokens.expansionIndicatorContainerColor}, ${color('surface')})`,
  'color': `var(${listItemTokens.expansionIndicatorColor}, var(--_list-label))`,
  'fill': 'currentColor',
  'transition': `background-color ${motion('effects')}`,
  '& > svg': {
    inlineSize: `var(${listItemTokens.expansionIndicatorIconSize}, 20px)`,
    blockSize: `var(${listItemTokens.expansionIndicatorIconSize}, 20px)`,
    transition: `transform ${motion('spatial')}`,
  },
  '@media (prefers-reduced-motion: reduce)': { 'transition': 'none', '& > svg': { transition: 'none' } },
} satisfies StyleObject;
const panelStyles = {
  'height': 'var(--collapsible-panel-height)',
  'overflow': 'hidden',
  'transition': `height ${motion('spatial', 'default')}`,
  '&[data-starting-style], &[data-ending-style]': { height: 0 },
  '&[hidden]': { display: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const contentStyles = {
  display: 'flow-root',
  paddingBlockStart: 0,
  paddingBlockEnd: `var(${listItemTokens.expansionContentPaddingBlockEnd}, 10px)`,
  paddingInline: `var(${listItemTokens.expansionContentPaddingInline}, 16px)`,
  color: `var(${listItemTokens.expansionContentColor}, ${color('onSurface')})`,
  [`& > .${listClasses.root}` as const]: { paddingBlock: 0 },
} satisfies StyleObject;

export const listActionRow = css`
  ${rowStyles}
`;
export const listAction = css`
  ${actionStyles}
`;
export const listActionSlot = css`
  ${slotStyles}
`;
export const listExpandIcon = css`
  ${iconStyles}
`;
export const listExpandPanel = css`
  ${panelStyles}
`;
export const listExpandContent = css`
  ${contentStyles}
`;
