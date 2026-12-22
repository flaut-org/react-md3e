import { css } from '@linaria/core';
import { color, motion, typography } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { menuItemFocus, menuItemRoots } from '../../menu-item-content/menu-item-selectors';
import { menuItemClasses as classes } from './menu-item.classes';
import { menuItemTokens as tokens } from './menu-item.tokens';

const labelDefaults = typography('labelLarge');
const supportingDefaults = typography('bodySmall');
const labelTypography = {
  fontFamily: `var(${tokens.fontFamily}, ${labelDefaults.fontFamily})`,
  fontSize: `var(${tokens.fontSize}, ${labelDefaults.fontSize})`,
  lineHeight: `var(${tokens.lineHeight}, ${labelDefaults.lineHeight})`,
  fontWeight: `var(${tokens.fontWeight}, ${labelDefaults.fontWeight})`,
  letterSpacing: `var(${tokens.letterSpacing}, ${labelDefaults.letterSpacing})`,
} satisfies StyleObject;

const itemStyles = {
  ...labelTypography,
  '--_outline-width': '0px',
  '--_menu-item-effects': motion('effects'),
  '--_list-label': `var(${tokens.labelColor}, var(--_menu-label))`,
  '--_list-icon': `var(${tokens.iconColor}, var(--_menu-icon))`,
  '--_list-supporting': `var(${tokens.supportingTextColor}, var(--_menu-supporting))`,
  '--_menu-item-trailing': `var(${tokens.trailingColor}, var(--_menu-supporting))`,
  '--_menu-item-highlight-background': `var(${tokens.containerColor}, Highlight)`,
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
  [`& .${classes.supportingTextContainer}` as const]: {
    fontFamily: `var(${tokens.supportingTextFontFamily}, var(${tokens.fontFamily}, ${supportingDefaults.fontFamily}))`,
    fontSize: `var(${tokens.supportingTextFontSize}, var(${tokens.fontSize}, ${supportingDefaults.fontSize}))`,
    lineHeight: `var(${tokens.supportingTextLineHeight}, var(${tokens.lineHeight}, ${supportingDefaults.lineHeight}))`,
    fontWeight: `var(${tokens.supportingTextFontWeight}, var(${tokens.fontWeight}, ${supportingDefaults.fontWeight}))`,
    letterSpacing: `var(${tokens.supportingTextLetterSpacing}, var(${tokens.letterSpacing}, ${supportingDefaults.letterSpacing}))`,
  },
  [`& .${classes.leadingIcon}` as const]: {
    inlineSize: `var(${tokens.iconSize}, 20px)`,
    blockSize: `var(${tokens.iconSize}, 20px)`,
    fontSize: `var(${tokens.iconSize}, 20px)`,
  },
  [`& .${classes.trailing}` as const]: { ...labelTypography, color: 'var(--_menu-item-trailing)' },
  '&:first-child': {
    borderStartStartRadius: `var(${tokens.containerShape}, var(--_menu-item-start-radius))`,
    borderStartEndRadius: `var(${tokens.containerShape}, var(--_menu-item-start-radius))`,
  },
  // Count actual visual row kinds, not appended portal anchors or focus guards.
  [`&:nth-last-child(1 of :where(${menuItemRoots}:not([hidden])))` as const]: {
    borderEndStartRadius: `var(${tokens.containerShape}, var(--_menu-item-end-radius))`,
    borderEndEndRadius: `var(${tokens.containerShape}, var(--_menu-item-end-radius))`,
  },
  [`&.${classes.selected}` as const]: {
    '--_list-label': `var(${tokens.selectedLabelColor}, var(${tokens.labelColor}, var(--_menu-on-selected)))`,
    '--_list-icon': `var(${tokens.selectedIconColor}, var(${tokens.iconColor}, var(--_menu-on-selected)))`,
    '--_list-supporting': `var(${tokens.selectedSupportingTextColor}, var(${tokens.supportingTextColor}, var(--_menu-on-selected)))`,
    '--_menu-item-trailing': `var(${tokens.selectedTrailingColor}, var(${tokens.trailingColor}, var(--_menu-on-selected)))`,
    '--_menu-focus-color': 'currentColor',
    '--_menu-item-highlight-background': `var(${tokens.selectedContainerColor}, var(${tokens.containerColor}, Highlight))`,
    'backgroundColor': `var(${tokens.selectedContainerColor}, var(${tokens.containerColor}, var(--_menu-selected)))`,
    'borderRadius': `var(${tokens.selectedContainerShape}, var(${tokens.containerShape}, var(--md-sys-shape-corner-medium, 12px)))`,
  },
  '&[data-popup-open]': {
    backgroundImage:
      'linear-gradient(color-mix(in srgb, var(--_menu-state) 8%, transparent), color-mix(in srgb, var(--_menu-state) 8%, transparent))',
  },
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
  // The ripple controller owns ink presence; this predicate prevents a duplicate pressed layer.
  '&:active:not(:has([data-md3-ripple-ink])):not([data-disabled])::before': {
    opacity: `var(${tokens.pressedStateLayerOpacity}, 0.1)`,
  },
  [menuItemFocus]: {
    outline: `var(${tokens.focusRingWidth}, 3px) solid var(${tokens.focusRingColor}, var(--_menu-focus-color, ${color('secondary')}))`,
    outlineOffset: `var(${tokens.focusRingOffset}, -3px)`,
  },
  [`&.${classes.disabled}` as const]: {
    '--_list-label': `var(${tokens.disabledLabelColor}, var(${tokens.labelColor}, color-mix(in srgb, var(--_menu-disabled) 38%, transparent)))`,
    '--_list-icon': `var(${tokens.disabledIconColor}, var(${tokens.iconColor}, color-mix(in srgb, var(--_menu-disabled) 38%, transparent)))`,
    '--_list-supporting': `var(${tokens.disabledSupportingTextColor}, var(${tokens.supportingTextColor}, color-mix(in srgb, var(--_menu-disabled) 38%, transparent)))`,
    '--_menu-item-trailing': `var(${tokens.disabledTrailingColor}, var(${tokens.trailingColor}, color-mix(in srgb, var(--_menu-disabled) 38%, transparent)))`,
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
      '--_menu-on-selected': 'HighlightText',
      'backgroundColor': 'var(--_menu-item-highlight-background)',
    },
    '@media (hover: hover)': {
      '&:hover:not([data-disabled])': {
        '--_menu-label': 'HighlightText',
        '--_menu-icon': 'HighlightText',
        '--_menu-supporting': 'HighlightText',
        '--_menu-on-selected': 'HighlightText',
        'backgroundColor': 'var(--_menu-item-highlight-background)',
      },
    },
    [menuItemFocus]: { outlineColor: `var(${tokens.focusRingColor}, currentColor)` },
    [`&.${classes.disabled}` as const]: {
      '--_list-label': `var(${tokens.disabledLabelColor}, var(${tokens.labelColor}, GrayText))`,
      '--_list-icon': `var(${tokens.disabledIconColor}, var(${tokens.iconColor}, GrayText))`,
      '--_list-supporting': `var(${tokens.disabledSupportingTextColor}, var(${tokens.supportingTextColor}, GrayText))`,
      '--_menu-item-trailing': `var(${tokens.disabledTrailingColor}, var(${tokens.trailingColor}, GrayText))`,
    },
    '&::before': { display: 'none' },
  },
} satisfies StyleObject;

export const menuItemAction = css`
  ${itemStyles}
`;
