import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { componentValue } from '../../styles/component-value';
import { color, motion, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { tabsClasses } from './tabs.classes';
import { tabsTokens } from './tabs.tokens';
import { tabClasses } from './tab/tab.classes';
import { tabTokens } from './tab/tab.tokens';
import { tabListClasses } from './tab-list/tab-list.classes';
import { tabListTokens } from './tab-list/tab-list.tokens';
import { tabPanelTokens } from './tab-panel/tab-panel.tokens';

const rootStyles = {
  '--_md3-tab-active-color': `var(${tabsTokens.activeColor}, ${color('primary')})`,
  '--_md3-tab-direction': 'column',
  '--_md3-tab-overflow': 'visible',
  '--_md3-tab-stack-height': '64px',
  '--_md3-tab-indicator-color': `var(${tabsTokens.indicatorColor}, ${color('primary')})`,
  '--_md3-tab-indicator-height': `var(${tabsTokens.indicatorHeight}, 3px)`,
  '--_md3-tab-indicator-radius': `var(${tabsTokens.indicatorShape}, 3px 3px 0 0)`,
  '--_md3-tab-indicator-full': '0',
  '--_md3-tab-fallback-width': '24px',
  '--_md3-tab-badge-start': 'calc(50% + 6px)',
  'minInlineSize': 0,
  [`&.${tabsClasses.secondary}` as const]: {
    '--_md3-tab-active-color': `var(${tabsTokens.activeColor}, ${color('onSurface')})`,
    '--_md3-tab-direction': 'row',
    '--_md3-tab-overflow': 'clip',
    '--_md3-tab-stack-height': '48px',
    '--_md3-tab-indicator-height': `var(${tabsTokens.indicatorHeight}, 2px)`,
    '--_md3-tab-indicator-radius': `var(${tabsTokens.indicatorShape}, 0px)`,
    '--_md3-tab-indicator-full': '1',
    '--_md3-tab-fallback-width': '100%',
    '--_md3-tab-badge-start': 'calc(100% + 4px)',
  },
} satisfies StyleObject;

export const tabsRoot = css`
  ${rootStyles}
`;

const listStyles = {
  ...nativeHidden,
  'position': 'relative',
  'display': 'flex',
  'alignItems': 'stretch',
  'boxSizing': 'border-box',
  'isolation': 'isolate',
  'overflowX': 'var(--_md3-tab-overflow)' as NonNullable<StyleObject['overflowX']>,
  'minBlockSize': 48,
  'maxInlineSize': '100%',
  'backgroundColor': componentValue([tabListTokens.containerColor, tabsTokens.containerColor], color('surface'), []),
  'boxShadow': `inset 0 -1px ${componentValue([tabListTokens.dividerColor, tabsTokens.dividerColor], color('outlineVariant'), [])}`,
  [`& > .${tabClasses.root}` as const]: { flex: '1 1 0' },
  [`&:has(> .${tabClasses.root}.${tabClasses.withIcon}.${tabClasses.withLabel}:not(.${tabClasses.iconPositionStart}))` as const]:
    {
      minBlockSize: 'var(--_md3-tab-stack-height)',
    },
  [`&:has(> .${tabClasses.root}.${tabClasses.withIcon}.${tabClasses.withLabel}.${tabClasses.iconPositionTop})` as const]:
    {
      minBlockSize: 64,
    },
  [`&.${tabListClasses.scrollable}` as const]: {
    'overflowX': 'auto',
    'overscrollBehaviorX': 'contain',
    'scrollbarWidth': 'none',
    'paddingInlineStart': 52,
    '&::-webkit-scrollbar': { display: 'none' },
    [`& > .${tabClasses.root}` as const]: { flex: '0 0 auto', minInlineSize: 90 },
  },
  // A static selected underline is present in SSR; the shared moving indicator replaces it after measurement.
  [`&:has(> .${tabListClasses.indicator}:not([hidden])) > .${tabClasses.root}::after` as const]: { display: 'none' },
  '@media (forced-colors: active)': { boxShadow: 'inset 0 -1px CanvasText' },
} satisfies StyleObject;

export const tabList = css`
  ${listStyles}
`;

const tabTypography = typography('titleSmall');
const tabStyles = {
  ...nativeHidden,
  'fontFamily': `var(${tabTokens.labelFontFamily}, ${tabTypography.fontFamily})`,
  'fontSize': `var(${tabTokens.labelFontSize}, ${tabTypography.fontSize})`,
  'lineHeight': `var(${tabTokens.labelLineHeight}, ${tabTypography.lineHeight})`,
  'fontWeight': `var(${tabTokens.labelFontWeight}, ${tabTypography.fontWeight})`,
  'letterSpacing': `var(${tabTokens.labelLetterSpacing}, ${tabTypography.letterSpacing})`,
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'minInlineSize': 48,
  'minBlockSize': 48,
  'paddingBlock': `var(${tabTokens.paddingBlock}, 9px)`,
  'paddingInline': `var(${tabTokens.paddingInline}, 16px)`,
  'border': 0,
  'borderRadius': 0,
  'background': 'transparent',
  'color': `var(${tabTokens.color}, ${color('onSurfaceVariant')})`,
  'appearance': 'none',
  'cursor': 'pointer',
  'userSelect': 'none',
  'WebkitTapHighlightColor': 'transparent',
  'transition': `color ${motion('effects')}`,
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 0,
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  "&[aria-selected='true']": {
    color: componentValue(
      [tabTokens.selectedColor, tabTokens.color, tabsTokens.activeColor],
      'var(--_md3-tab-active-color)',
      [],
    ),
  },
  "&[aria-selected='true']::after": {
    content: "''",
    position: 'absolute',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    inlineSize: 'var(--_md3-tab-fallback-width)',
    blockSize: 'var(--_md3-tab-indicator-height)',
    borderRadius: 'var(--_md3-tab-indicator-radius)',
    backgroundColor: 'var(--_md3-tab-indicator-color)',
  },
  '&:focus-visible': { outline: 'none' },
  [`&:focus-visible > .${tabClasses.focusRing}` as const]: { display: 'block' },
  [`&[aria-selected="true"] > .${tabClasses.focusRing}` as const]: {
    insetBlockEnd: 'calc(var(--_md3-tab-indicator-height) + 1px)',
  },
  '&:focus-visible:not(:disabled, [aria-disabled="true"])::before, &:active:not(:has([data-md3-ripple-ink])):not(:disabled, [aria-disabled="true"])::before':
    { opacity: 0.1 },
  '&:not([aria-selected="true"]):is(:focus-visible, :active):not(:disabled, [aria-disabled="true"])': {
    color: `var(${tabTokens.color}, ${color('onSurface')})`,
  },
  '@media (hover: hover)': {
    '&:hover:not(:disabled, [aria-disabled="true"])::before': { opacity: 0.08 },
    '&:hover:active:not(:has([data-md3-ripple-ink])):not(:disabled, [aria-disabled="true"])::before': { opacity: 0.1 },
    '&:hover:not([aria-selected="true"]):not(:disabled, [aria-disabled="true"])': {
      color: `var(${tabTokens.color}, ${color('onSurface')})`,
    },
  },
  "&:disabled, &[aria-disabled='true']": {
    color: componentValue(
      [tabTokens.disabledColor, tabTokens.color],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      [],
    ),
    cursor: 'default',
  },
  [`&.${tabClasses.iconPositionStart}` as const]: {
    '--_md3-tab-direction': 'row',
    '--_md3-tab-badge-start': 'calc(100% + 4px)',
  },
  [`&.${tabClasses.iconPositionTop}` as const]: {
    '--_md3-tab-direction': 'column',
    '--_md3-tab-badge-start': 'calc(50% + 6px)',
  },
  [`&:not(.${tabClasses.withIcon})` as const]: { '--_md3-tab-badge-start': 'calc(100% + 4px)' },
  '@media (prefers-reduced-motion: reduce)': { '&, &::before': { transition: 'none' } },
  '@media (forced-colors: active)': {
    'color': 'ButtonText',
    'forcedColorAdjust': 'none',
    "&[aria-selected='true']": { color: 'Highlight' },
    "&:disabled, &[aria-disabled='true']": { color: 'GrayText' },
    '&::before': { display: 'none' },
    "&[aria-selected='true']::after": { backgroundColor: 'Highlight' },
    '&:not([aria-selected="true"]):is(:hover, :focus-visible, :active):not(:disabled, [aria-disabled="true"])': {
      color: 'ButtonText',
    },
  },
} satisfies StyleObject;

export const tabRoot = css`
  ${tabStyles}
`;

// The requested reference has a single inward emphasis pulse, with fixed outer edges.
// Its 500ms cycle matches the recorded M3E focus ring, independently of indicator springs.
const focusRingStyles = {
  'display': 'none',
  'position': 'absolute',
  'inset': 0,
  'zIndex': 1,
  'boxSizing': 'border-box',
  'pointerEvents': 'none',
  'border': `3px solid var(${tabTokens.focusRingColor}, ${color('secondary')})`,
  'borderRadius': `var(${tabTokens.focusRingShape}, var(--md-sys-shape-corner-large, 16px))`,
  'animation': 'md3e-tab-focus-pulse 500ms ease',
  '@keyframes md3e-tab-focus-pulse': {
    'from': { borderWidth: 3 },
    '50%': { borderWidth: 6 },
    'to': { borderWidth: 3 },
  },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  '@media (forced-colors: active)': { borderColor: 'Highlight', forcedColorAdjust: 'none' },
} satisfies StyleObject;

export const tabFocusRing = css`
  ${focusRingStyles}
`;

const contentStyles = {
  position: 'relative',
  display: 'inline-flex',
  flexFlow: 'var(--_md3-tab-direction) nowrap',
  alignItems: 'center',
  justifyContent: 'center',
  rowGap: `var(${tabTokens.stackedGap}, 2px)`,
  columnGap: `var(${tabTokens.inlineGap}, 8px)`,
  maxInlineSize: '100%',
  minInlineSize: 0,
} satisfies StyleObject;

export const tabContent = css`
  ${contentStyles}
`;

const labelStyles = {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  maxInlineSize: '100%',
} satisfies StyleObject;

export const tabLabel = css`
  ${labelStyles}
`;

const iconStyles = {
  'display': 'inline-flex',
  'flexShrink': 0,
  'inlineSize': `var(${tabTokens.iconSize}, 24px)`,
  'blockSize': `var(${tabTokens.iconSize}, 24px)`,
  'fontSize': `var(${tabTokens.iconSize}, 24px)`,
  '& > svg': { inlineSize: '100%', blockSize: '100%' },
} satisfies StyleObject;

export const tabIcon = css`
  ${iconStyles}
`;

const badgeStyles = {
  position: 'absolute',
  insetInlineStart: 'var(--_md3-tab-badge-start)',
  insetBlockStart: 0,
} satisfies StyleObject;

export const tabBadge = css`
  ${badgeStyles}
`;

const indicatorStyles = {
  '--_md3-tab-indicator-width':
    'max(min(var(--active-tab-width), var(--_md3-tab-label-width, 24px)), calc(var(--active-tab-width) * var(--_md3-tab-indicator-full)))',
  'position': 'absolute',
  'pointerEvents': 'none',
  'bottom': 0,
  'left': 0,
  'inlineSize': 'var(--_md3-tab-indicator-width)',
  'blockSize': 'var(--_md3-tab-indicator-height)',
  'transform':
    'translateX(calc(var(--active-tab-left) + (var(--active-tab-width) - var(--_md3-tab-indicator-width)) / 2))',
  'borderRadius': 'var(--_md3-tab-indicator-radius)',
  'backgroundColor': 'var(--_md3-tab-indicator-color)',
  'transition': `transform ${motion('spatial')}, inline-size ${motion('spatial')}`,
  '&[hidden]': { display: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': { backgroundColor: 'Highlight', forcedColorAdjust: 'none' },
} satisfies StyleObject;

export const tabIndicator = css`
  ${indicatorStyles}
`;

const panelStyles = {
  'minInlineSize': 0,
  '&[hidden], &[inert]': { display: 'none' },
  '&:focus-visible': {
    outline: `var(${tabPanelTokens.focusOutlineWidth}, 3px) solid var(${tabPanelTokens.focusOutlineColor}, ${color('secondary')})`,
    outlineOffset: `var(${tabPanelTokens.focusOutlineOffset}, -3px)`,
  },
  '@media (forced-colors: active)': { '&:focus-visible': { outlineColor: 'Highlight' } },
} satisfies StyleObject;

export const tabPanel = css`
  ${panelStyles}
`;
