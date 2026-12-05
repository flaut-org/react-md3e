import { css } from '@linaria/core';
import { color, motion, typography } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { menuItemRoots } from '../../menu-item-content/menu-item-selectors';
import { menuSubmenuClasses as classes } from './menu-submenu.classes';
import { menuSubmenuTokens as tokens } from './menu-submenu.tokens';

const labelDefaults = typography('labelLarge');
const labelTypography = {
  fontFamily: `var(${tokens.fontFamily}, ${labelDefaults.fontFamily})`,
  fontSize: `var(${tokens.fontSize}, ${labelDefaults.fontSize})`,
  lineHeight: `var(${tokens.lineHeight}, ${labelDefaults.lineHeight})`,
  fontWeight: `var(${tokens.fontWeight}, ${labelDefaults.fontWeight})`,
  letterSpacing: `var(${tokens.letterSpacing}, ${labelDefaults.letterSpacing})`,
} satisfies StyleObject;
const openStateLayer = `color-mix(in srgb, var(${tokens.openStateLayerColor}, var(--_menu-state)) var(${tokens.openStateLayerOpacity}, 8%), transparent)`;

const triggerStyles = {
  ...labelTypography,
  '--_outline-width': '0px',
  '--_menu-item-effects': motion('effects'),
  '--_list-label': `var(${tokens.labelColor}, var(--_menu-label))`,
  '--_list-icon': `var(${tokens.iconColor}, var(--_menu-icon))`,
  '--_list-supporting': `var(${tokens.trailingColor}, var(--_menu-supporting))`,
  'position': 'relative',
  'display': 'flex',
  'alignItems': 'center',
  'gap': `var(${tokens.gap}, 12px)`,
  'flexShrink': 0,
  'minInlineSize': 0,
  'minBlockSize': `var(${tokens.minHeight}, var(--_menu-height))`,
  'paddingBlock': `var(${tokens.paddingBlock}, 8px)`,
  'paddingInline': `var(${tokens.paddingInline}, 16px)`,
  'boxSizing': 'border-box',
  'borderRadius': `var(${tokens.containerShape}, var(--md-sys-shape-corner-extra-small, 4px))`,
  'border': 0,
  'outline': 'none',
  'color': 'var(--_list-label)',
  'backgroundColor': `var(${tokens.containerColor}, transparent)`,
  'textDecoration': 'none',
  'overflowWrap': 'anywhere',
  'cursor': 'pointer',
  'userSelect': 'none',
  'WebkitTapHighlightColor': 'transparent',
  'transition': `background-color var(--_menu-item-effects), border-radius ${motion('spatial')}`,
  [`& .${classes.content}` as const]: { gap: `var(${tokens.gap}, 12px)` },
  [`& .${classes.labelContainer}` as const]: { ...labelTypography },
  [`& .${classes.leadingIcon}` as const]: {
    inlineSize: `var(${tokens.iconSize}, 20px)`,
    blockSize: `var(${tokens.iconSize}, 20px)`,
    fontSize: `var(${tokens.iconSize}, 20px)`,
  },
  [`& .${classes.trailing}` as const]: { ...labelTypography, color: 'var(--_list-supporting)' },
  '&:first-child': {
    borderStartStartRadius: `var(${tokens.containerShape}, var(--_menu-item-start-radius))`,
    borderStartEndRadius: `var(${tokens.containerShape}, var(--_menu-item-start-radius))`,
  },
  // Parent closes this staged mixed-kind predicate once every public row mounts its stable class.
  [`&:nth-last-child(1 of :where(${menuItemRoots}:not([hidden])))` as const]: {
    borderEndStartRadius: `var(${tokens.containerShape}, var(--_menu-item-end-radius))`,
    borderEndEndRadius: `var(${tokens.containerShape}, var(--_menu-item-end-radius))`,
  },
  '&[data-popup-open]': { backgroundImage: `linear-gradient(${openStateLayer}, ${openStateLayer})` },
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: 'opacity var(--_menu-item-effects)',
  },
  '&[data-highlighted]:not([data-disabled])::before': {
    opacity: `var(${tokens.hoverStateLayerOpacity}, 0.08)`,
  },
  // The controller owns ripple-ink presence; avoid a duplicate pressed layer while ink exists.
  '&:active:not(:has([data-md3-ripple-ink])):not([data-disabled])::before': {
    opacity: `var(${tokens.pressedStateLayerOpacity}, 0.1)`,
  },
  '&:focus-visible, &[data-focus-visible]': {
    outline: `var(${tokens.focusRingWidth}, 3px) solid var(${tokens.focusRingColor}, ${color('secondary')})`,
    outlineOffset: `var(${tokens.focusRingOffset}, -3px)`,
  },
  [`&.${classes.disabled}` as const]: {
    '--_list-label': `var(${tokens.disabledLabelColor}, var(${tokens.labelColor}, color-mix(in srgb, var(--_menu-disabled) 38%, transparent)))`,
    '--_list-icon': `var(${tokens.disabledIconColor}, var(${tokens.iconColor}, color-mix(in srgb, var(--_menu-disabled) 38%, transparent)))`,
    '--_list-supporting': `var(${tokens.disabledTrailingColor}, var(${tokens.trailingColor}, color-mix(in srgb, var(--_menu-disabled) 38%, transparent)))`,
    'backgroundColor': `var(${tokens.disabledContainerColor}, var(${tokens.containerColor}, transparent))`,
    'cursor': 'default',
  },
  '&[hidden]': { display: 'none' },
  '@media (hover: hover)': {
    '&:hover:not([data-disabled])::before': { opacity: `var(${tokens.hoverStateLayerOpacity}, 0.08)` },
  },
  '@media (prefers-reduced-motion: reduce)': { 'transition': 'none', '&::before': { transition: 'none' } },
  '@media (forced-colors: active)': {
    'forcedColorAdjust': 'none',
    'backgroundImage': 'none',
    '&[data-highlighted]:not([data-disabled])': {
      '--_menu-label': 'HighlightText',
      '--_menu-icon': 'HighlightText',
      '--_menu-supporting': 'HighlightText',
      'backgroundColor': `var(${tokens.containerColor}, Highlight)`,
    },
    '@media (hover: hover)': {
      '&:hover:not([data-disabled])': {
        '--_menu-label': 'HighlightText',
        '--_menu-icon': 'HighlightText',
        '--_menu-supporting': 'HighlightText',
        'backgroundColor': `var(${tokens.containerColor}, Highlight)`,
      },
    },
    '&:focus-visible, &[data-focus-visible]': { outlineColor: `var(${tokens.focusRingColor}, Highlight)` },
    [`&.${classes.disabled}` as const]: {
      '--_list-label': `var(${tokens.disabledLabelColor}, var(${tokens.labelColor}, GrayText))`,
      '--_list-icon': `var(${tokens.disabledIconColor}, var(${tokens.iconColor}, GrayText))`,
      '--_list-supporting': `var(${tokens.disabledTrailingColor}, var(${tokens.trailingColor}, GrayText))`,
    },
    '&::before': { display: 'none' },
  },
} satisfies StyleObject;

export const menuSubmenuTrigger = css`
  ${triggerStyles}
`;
