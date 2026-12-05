import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import { color, motion, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { navigationAnatomyClasses } from '../navigation/navigation-anatomy.classes';
import { navigationItemClasses } from './navigation-item.classes';
import { navigationItemTokens } from './navigation-item.tokens';

const labelMedium = typography('labelMedium');
const labelSmall = typography('labelSmall');
const iconSize = componentValue([navigationItemTokens.iconSize], '24px', []);
const surfacePadding = componentValue([navigationItemTokens.indicatorPaddingInline], 'var(--_nav-surface-padding)', []);
const surfaceShape = componentValue(
  [navigationItemTokens.indicatorShape],
  'var(--md-sys-shape-corner-full, 9999px)',
  [],
);
const focusWidth = componentValue([navigationItemTokens.focusWidth], '3px', []);
const focusColor = componentValue([navigationItemTokens.focusColor], color('secondary'), []);

const item = {
  ...labelMedium,
  '--_navigation-item-effective-color': componentValue([navigationItemTokens.color], color('onSurfaceVariant')),
  'position': 'relative',
  'display': 'flex',
  'flexDirection': 'column',
  'alignItems': 'var(--_nav-item-align)',
  'justifyContent': 'flex-start',
  'boxSizing': 'border-box',
  'isolation': 'isolate',
  'minInlineSize': 48,
  'minBlockSize': `max(48px, ${componentValue([navigationItemTokens.minHeight], 'var(--_nav-item-height)', [])})`,
  'paddingBlockStart': componentValue([navigationItemTokens.paddingBlockStart], 'var(--_nav-item-top)', []),
  'paddingBlockEnd': componentValue([navigationItemTokens.paddingBlockEnd], 'var(--_nav-item-bottom)', []),
  'paddingInline': componentValue([navigationItemTokens.paddingInline], 'var(--_nav-item-inset)', []),
  'border': 0,
  'borderRadius': 0,
  'appearance': 'none',
  'background': 'transparent',
  'color': 'var(--_navigation-item-effective-color)',
  'textDecoration': 'none',
  'textAlign': 'center',
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'userSelect': 'none',
  'WebkitTapHighlightColor': 'transparent',
  'transition': `min-block-size ${motion('spatial', 'default')}, padding ${motion('spatial', 'default')}, color ${motion('effects')}`,
  '&[hidden]': { display: 'none' },
  [`&:not(.${navigationItemClasses.withLabel})` as const]: { justifyContent: 'center', paddingBlock: 0 },
  [`&.${navigationItemClasses.selected}` as const]: {
    '--_navigation-item-effective-color': componentValue(
      [navigationItemTokens.selectedColor, navigationItemTokens.color],
      'var(--_nav-active-label)',
      [],
    ),
  },
  '&:focus-visible': { outline: 'none' },
  [`&:focus-visible > .${navigationItemClasses.focusRing}` as const]: {
    display: 'var(--_nav-block-focus-display, block)',
  },
  [`&:focus-visible .${navigationItemClasses.inlineFocusRing}` as const]: {
    display: 'var(--_nav-inline-focus-display, none)',
  },
  [`&:is(:focus-visible, :active:not(:has([data-md3-ripple-ink]))):not(:disabled):not([aria-disabled="true"]) > .${navigationItemClasses.surface}::before` as const]:
    {
      opacity: 0.1,
    },
  '@media (hover: hover)': {
    [`&:hover:not(:disabled):not([aria-disabled="true"]) > .${navigationItemClasses.surface}::before` as const]: {
      opacity: 0.08,
    },
    [`&:is(:focus-visible, :active:not(:has([data-md3-ripple-ink]))):hover:not(:disabled):not([aria-disabled="true"]) > .${navigationItemClasses.surface}::before` as const]:
      { opacity: 0.1 },
  },
  '&:disabled, &[aria-disabled="true"]': {
    '--_navigation-item-effective-color': componentValue(
      [navigationItemTokens.disabledColor, navigationItemTokens.color],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      [],
    ),
    'cursor': 'default',
    [`& .${navigationItemClasses.icon}` as const]: {
      '--_navigation-item-effective-icon-color': componentValue(
        [navigationItemTokens.disabledIconColor, navigationItemTokens.iconColor],
        'currentColor',
        [],
      ),
    },
    [`& .${navigationItemClasses.indicator}` as const]: { opacity: 0 },
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    'color': 'ButtonText',
    [`&.${navigationItemClasses.selected}` as const]: { color: 'Highlight' },
    '&:disabled, &[aria-disabled="true"]': { color: 'GrayText' },
    [`& .${navigationItemClasses.surface}::before` as const]: { display: 'none' },
    [`&.${navigationItemClasses.selected} .${navigationItemClasses.icon}, &.${navigationItemClasses.selected} .${navigationItemClasses.label}` as const]:
      { color: 'HighlightText', forcedColorAdjust: 'none' },
    [`&:disabled .${navigationItemClasses.icon}, &[aria-disabled="true"] .${navigationItemClasses.icon}, &:disabled .${navigationItemClasses.label}, &[aria-disabled="true"] .${navigationItemClasses.label}` as const]:
      { color: 'GrayText' },
  },
} satisfies StyleObject;
const surface = {
  '--_navigation-item-effective-state-layer-color': componentValue(
    [navigationItemTokens.stateLayerColor],
    'var(--_nav-state-color)',
    [],
  ),
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'flex-start',
  'boxSizing': 'border-box',
  'flex': '0 0 auto',
  'inlineSize': 'var(--_nav-indicator-width)',
  'maxInlineSize': '100%',
  'minInlineSize': componentValue([navigationItemTokens.indicatorMinWidth], 'var(--_nav-surface-min-width)', []),
  'minBlockSize': componentValue([navigationItemTokens.indicatorHeight], 'var(--_nav-surface-height)', []),
  'paddingInline': surfacePadding,
  'borderRadius': surfaceShape,
  'transition': `min-block-size ${motion('spatial', 'default')}, padding ${motion('spatial', 'default')}`,
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    pointerEvents: 'none',
    backgroundColor: 'var(--_navigation-item-effective-state-layer-color)',
    opacity: 0,
    transition: `opacity ${motion('effects')}`,
  },
  [`&:is(.${navigationItemClasses.selected} *)` as const]: {
    '--_navigation-item-effective-state-layer-color': componentValue(
      [navigationItemTokens.selectedStateLayerColor, navigationItemTokens.stateLayerColor],
      'var(--_nav-state-color)',
      [],
    ),
  },
  '@media (prefers-reduced-motion: reduce)': { '&, &::before': { transition: 'none' } },
} satisfies StyleObject;
const indicator = {
  'position': 'absolute',
  'inset': 0,
  'borderRadius': 'inherit',
  'pointerEvents': 'none',
  'zIndex': -1,
  'backgroundColor': componentValue([navigationItemTokens.indicatorColor], color('secondaryContainer'), []),
  'opacity': 0,
  'transform': 'scaleX(var(--_nav-indicator-off-scale, 0))',
  'transition': `transform ${motion('spatial')}, opacity ${motion('effects')}`,
  [`&:is(.${navigationItemClasses.selected} *)` as const]: { opacity: 1, transform: 'scaleX(1)' },
  '&:is(:focus-visible *)': {
    transition: `transform var(--_nav-focused-indicator-motion, ${motion('spatial')}), opacity ${motion('effects')}`,
  },
  '@media (prefers-reduced-motion: reduce)': { '&, &:is(:focus-visible *)': { transition: 'none' } },
  '@media (forced-colors: active)': { backgroundColor: 'Highlight', forcedColorAdjust: 'none' },
} satisfies StyleObject;
const icon = {
  '--_navigation-item-effective-icon-color': componentValue(
    [navigationItemTokens.iconColor],
    color('onSurfaceVariant'),
  ),
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'flex': `0 0 ${iconSize}`,
  'inlineSize': iconSize,
  'blockSize': iconSize,
  'color': 'var(--_navigation-item-effective-icon-color)',
  'transition': `color ${motion('effects')}`,
  '& > svg': { inlineSize: '100%', blockSize: '100%', fill: 'currentColor' },
  [`&:is(.${navigationItemClasses.selected} *)` as const]: {
    '--_navigation-item-effective-icon-color': componentValue(
      [navigationItemTokens.selectedIconColor, navigationItemTokens.iconColor],
      'var(--_nav-active-icon)',
      [],
    ),
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const inlineLabel = {
  '--_navigation-item-effective-label-font-family': componentValue(
    [navigationItemTokens.labelFontFamily],
    labelMedium.fontFamily,
  ),
  '--_navigation-item-effective-label-font-size': componentValue(
    [navigationItemTokens.labelFontSize],
    labelMedium.fontSize,
  ),
  '--_navigation-item-effective-label-line-height': componentValue(
    [navigationItemTokens.labelLineHeight],
    labelMedium.lineHeight,
  ),
  '--_navigation-item-effective-label-font-weight': componentValue(
    [navigationItemTokens.labelFontWeight],
    labelMedium.fontWeight,
  ),
  '--_navigation-item-effective-label-letter-spacing': componentValue(
    [navigationItemTokens.labelLetterSpacing],
    labelMedium.letterSpacing,
  ),
  'fontFamily': 'var(--_navigation-item-effective-label-font-family)',
  'fontSize': 'var(--_navigation-item-effective-label-font-size)',
  'lineHeight': 'var(--_navigation-item-effective-label-line-height)',
  'fontWeight': 'var(--_navigation-item-effective-label-font-weight)',
  'letterSpacing': 'var(--_navigation-item-effective-label-letter-spacing)',
  'position': 'relative',
  'display': 'grid',
  'gridTemplateColumns': 'var(--_nav-inline-columns)',
  'marginInlineStart': componentValue([navigationItemTokens.inlineLabelGap], 'var(--_nav-inline-gap)', []),
  'minInlineSize': 0,
  'opacity': 'var(--_nav-inline-opacity)',
  'textAlign': 'start',
  'transition': `grid-template-columns ${motion('spatial', 'default')}, margin-inline-start ${motion('spatial', 'default')}, opacity ${motion('effects')}`,
  [`& > .${navigationAnatomyClasses.itemLabelContent}` as const]: {
    minInlineSize: 0,
    overflow: 'hidden',
    whiteSpace: 'nowrap',
  },
  [`&:is(.${navigationItemClasses.selected} *)` as const]: {
    // Baseline's selected-weight context belongs to the stacked label, not this hidden copy.
    '--_navigation-item-effective-label-font-weight': componentValue(
      [navigationItemTokens.selectedLabelFontWeight, navigationItemTokens.labelFontWeight],
      labelMedium.fontWeight,
      [navigationItemTokens.labelFontWeight],
    ),
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const bottomLabel = {
  '--_navigation-item-effective-selected-label-font-weight': componentValue(
    [navigationItemTokens.selectedLabelFontWeight, navigationItemTokens.labelFontWeight],
    labelMedium.fontWeight,
    [navigationItemTokens.selectedLabelFontWeight],
  ),
  'fontFamily': componentValue([navigationItemTokens.labelFontFamily], labelMedium.fontFamily, []),
  'fontSize': componentValue([navigationItemTokens.labelFontSize], labelMedium.fontSize, []),
  'lineHeight': componentValue([navigationItemTokens.labelLineHeight], labelMedium.lineHeight, []),
  'fontWeight': componentValue([navigationItemTokens.labelFontWeight], labelMedium.fontWeight, []),
  'letterSpacing': componentValue([navigationItemTokens.labelLetterSpacing], labelMedium.letterSpacing, []),
  'display': 'grid',
  'gridTemplateRows': 'var(--_nav-bottom-rows)',
  'position': 'relative',
  'opacity': 'var(--_nav-bottom-opacity)',
  'marginBlockStart': componentValue([navigationItemTokens.bottomLabelGap], 'var(--_nav-bottom-gap)', []),
  'maxInlineSize': '100%',
  'transition': `grid-template-rows ${motion('spatial', 'default')}, margin-block-start ${motion('spatial', 'default')}, opacity ${motion('effects')}`,
  [`&:is(.${navigationItemClasses.selected} *)` as const]: {
    fontWeight: 'var(--_navigation-item-effective-selected-label-font-weight)',
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const badge = {
  '--_navigation-item-effective-badge-font-family': componentValue(
    [navigationItemTokens.badgeFontFamily, navigationItemTokens.labelFontFamily],
    labelSmall.fontFamily,
    [navigationItemTokens.badgeFontFamily],
  ),
  '--_navigation-item-effective-badge-font-size': componentValue(
    [navigationItemTokens.badgeFontSize, navigationItemTokens.labelFontSize],
    labelSmall.fontSize,
    [navigationItemTokens.badgeFontSize],
  ),
  '--_navigation-item-effective-badge-line-height': componentValue(
    [navigationItemTokens.badgeLineHeight, navigationItemTokens.labelLineHeight],
    labelSmall.lineHeight,
    [navigationItemTokens.badgeLineHeight],
  ),
  '--_navigation-item-effective-badge-font-weight': componentValue(
    [navigationItemTokens.badgeFontWeight, navigationItemTokens.labelFontWeight],
    labelSmall.fontWeight,
    [navigationItemTokens.badgeFontWeight],
  ),
  '--_navigation-item-effective-badge-letter-spacing': componentValue(
    [navigationItemTokens.badgeLetterSpacing, navigationItemTokens.labelLetterSpacing],
    labelSmall.letterSpacing,
    [navigationItemTokens.badgeLetterSpacing],
  ),
  '--_navigation-item-effective-badge-gap': componentValue(
    [navigationItemTokens.badgeGap],
    'var(--_nav-badge-gap)',
    [],
  ),
  'fontFamily': 'var(--_navigation-item-effective-badge-font-family)',
  'fontSize': 'var(--_navigation-item-effective-badge-font-size)',
  'lineHeight': 'var(--_navigation-item-effective-badge-line-height)',
  'fontWeight': 'var(--_navigation-item-effective-badge-font-weight)',
  'letterSpacing': 'var(--_navigation-item-effective-badge-letter-spacing)',
  'position': 'absolute',
  'insetBlockStart': 0,
  'insetInlineStart': `calc(${surfacePadding} + ${iconSize} * 0.75)`,
  'zIndex': 1,
  'whiteSpace': 'nowrap',
} satisfies StyleObject;
const focus = {
  'display': 'none',
  'position': 'absolute',
  'inset': 0,
  'boxSizing': 'border-box',
  'border': `${focusWidth} solid ${focusColor}`,
  'borderRadius': componentValue([navigationItemTokens.focusShape], 'var(--md-sys-shape-corner-medium, 12px)', []),
  'pointerEvents': 'none',
  'zIndex': 2,
  'animation': 'md3e-navigation-focus-pulse 500ms ease',
  '@keyframes md3e-navigation-focus-pulse': {
    'from': { borderWidth: focusWidth },
    '50%': { borderWidth: `calc(${focusWidth} * 2)` },
    'to': { borderWidth: focusWidth },
  },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  '@media (forced-colors: active)': { borderColor: 'Highlight', forcedColorAdjust: 'none' },
} satisfies StyleObject;
const inlineFocus = {
  ...focus,
  'inset': 0,
  'border': 0,
  'borderRadius': surfaceShape,
  'outline': `${focusWidth} solid ${focusColor}`,
  'outlineOffset': componentValue([navigationItemTokens.inlineFocusOffset], '2px', []),
  'animation': 'md3e-navigation-focus-outward-pulse 500ms ease',
  '@keyframes md3e-navigation-focus-outward-pulse': {
    'from': { outlineWidth: focusWidth },
    '50%': { outlineWidth: `calc(${focusWidth} * 2)` },
    'to': { outlineWidth: focusWidth },
  },
  '@media (forced-colors: active)': { outlineColor: 'Highlight', forcedColorAdjust: 'none' },
} satisfies StyleObject;

export const navigationItem = css`
  ${item}
`;
export const navigationItemSurface = css`
  ${surface}
`;
export const navigationItemIndicator = css`
  ${indicator}
`;
export const navigationItemIcon = css`
  ${icon}
`;
export const navigationItemInlineLabel = css`
  ${inlineLabel}
`;
export const navigationItemBottomLabel = css`
  ${bottomLabel}
`;
export const navigationItemBottomLabelContent = css`
  ${{ minBlockSize: 0, overflow: 'hidden', overflowWrap: 'anywhere' } satisfies StyleObject}
`;
export const navigationItemBadge = css`
  ${badge}
`;
export const navigationItemFocus = css`
  ${focus}
`;
export const navigationItemInlineFocus = css`
  ${inlineFocus}
`;
