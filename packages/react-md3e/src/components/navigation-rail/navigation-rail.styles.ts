import { css } from '@linaria/core';
import { color, motion, typography } from '../../styles/theme-tokens';
import { elevationShadow } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { fabClasses } from '../fab/fab.classes';
import { extendedFabClasses } from '../extended-fab/extended-fab.classes';
import { iconButtonClasses } from '../icon-button/icon-button.classes';
import { navigationItemClasses } from '../navigation-item/navigation-item.classes';
import { navigationAnatomyClasses } from '../navigation/navigation-anatomy.classes';
import { navigationRailClasses } from './navigation-rail.classes';
import { navigationRailTokens } from './navigation-rail.tokens';

const labelLarge = typography('labelLarge');
const modalSurface = `var(${navigationRailTokens.modalContainerColor}, var(${navigationRailTokens.containerColor}, ${color('surfaceContainer')}))`;
const modalAvailableWidth = `max(0px, calc(100vw - var(${navigationRailTokens.modalViewportGap}, 56px)))`;
const root = {
  '@property --md3e-navigation-rail-expansion': { syntax: '"<number>"', inherits: 'true', initialValue: 0 },
  '--md3e-navigation-rail-expansion': '0',
  '--_nav-rail-bottom-alpha': 'max(0, calc(1 - 2 * var(--md3e-navigation-rail-expansion)))',
  '--_nav-rail-inline-alpha': 'max(0, calc(2 * var(--md3e-navigation-rail-expansion) - 1))',
  '--_nav-rail-item-inset': `var(${navigationRailTokens.itemInset}, 20px)`,
  '--_nav-item-inset': 'calc(var(--_nav-rail-item-inset) * (1 - var(--md3e-navigation-rail-expansion)))',
  '--_nav-item-align': 'flex-start',
  '--_nav-item-height': `var(${navigationRailTokens.itemMinHeight}, 64px)`,
  '--_nav-item-top': `var(${navigationRailTokens.itemPaddingBlockStart}, 6px)`,
  '--_nav-item-bottom': `var(${navigationRailTokens.itemPaddingBlockEnd}, 6px)`,
  '--_nav-surface-height': `var(${navigationRailTokens.indicatorHeight}, 32px)`,
  '--_nav-surface-min-width': `var(${navigationRailTokens.indicatorMinWidth}, 56px)`,
  '--_nav-surface-padding': `var(${navigationRailTokens.indicatorPaddingInline}, 16px)`,
  '--_nav-bottom-gap': `var(${navigationRailTokens.stackedLabelGap}, 4px)`,
  '--_nav-active-label': `var(${navigationRailTokens.selectedLabelColor}, ${color('secondary')})`,
  '--_nav-active-icon': `var(${navigationRailTokens.selectedIconColor}, ${color('onSecondaryContainer')})`,
  '--_nav-state-color': `var(${navigationRailTokens.stateLayerColor}, ${color('onSecondaryContainer')})`,
  'containerName': 'md3e-navigation-rail',
  'display': 'flex',
  'flexDirection': 'column',
  'flexShrink': 0,
  'inlineSize': `var(${navigationRailTokens.collapsedWidth}, 96px)`,
  'minInlineSize': `var(${navigationRailTokens.collapsedWidth}, 96px)`,
  'blockSize': '100%',
  'maxInlineSize': '100%',
  'minBlockSize': 0,
  'paddingBlockStart': `var(${navigationRailTokens.paddingBlockStart}, 44px)`,
  'paddingBlockEnd': `var(${navigationRailTokens.paddingBlockEnd}, 8px)`,
  'backgroundColor': `var(${navigationRailTokens.containerColor}, var(--md-navigation-rail-container-color, ${color('surface')}))`,
  'color': `var(${navigationRailTokens.color}, ${color('onSurfaceVariant')})`,
  'overflowX': 'hidden',
  'overflowY': 'auto',
  'overscrollBehavior': 'contain',
  'interpolateSize': 'allow-keywords',
  'transition': `inline-size ${motion('spatial', 'default')}, min-inline-size ${motion('spatial', 'default')}, --md3e-navigation-rail-expansion ${motion('spatial', 'default')}`,
  [`& .${navigationItemClasses.bottomLabel}` as const]: {
    alignSelf: 'flex-start',
    inlineSize: `var(${navigationRailTokens.indicatorMinWidth}, 56px)`,
    opacity: 'calc(var(--_nav-rail-bottom-alpha) * var(--_nav-rail-bottom-alpha))',
    transition: `grid-template-rows ${motion('spatial', 'default')}, margin-block-start ${motion('spatial', 'default')}`,
  },
  [`& .${navigationItemClasses.label}` as const]: {
    opacity: 'calc(var(--_nav-rail-inline-alpha) * var(--_nav-rail-inline-alpha))',
    transform: 'translateX(calc((var(--md3e-navigation-rail-expansion) - 1) * 40px))',
    transition: `grid-template-columns ${motion('spatial', 'default')}, margin-inline-start ${motion('spatial', 'default')}`,
  },
  [`& .${navigationItemClasses.label} > .${navigationAnatomyClasses.itemLabelContent}` as const]: {
    overflow: 'visible',
  },
  [`&:dir(rtl) .${navigationItemClasses.label}` as const]: {
    transform: 'translateX(calc((1 - var(--md3e-navigation-rail-expansion)) * 40px))',
  },
  [`& > .${navigationRailClasses.items}` as const]: {
    flex: '1 0 auto',
    gap: `var(${navigationRailTokens.itemsGap}, 4px)`,
  },
  [`& > .${navigationRailClasses.items} > .${navigationItemClasses.root}` as const]: {
    alignSelf: 'flex-start',
    inlineSize: 'fit-content',
    maxInlineSize: 'calc(100% - 2 * var(--_nav-rail-item-inset) * var(--md3e-navigation-rail-expansion))',
    marginInline: 'calc(var(--_nav-rail-item-inset) * var(--md3e-navigation-rail-expansion))',
    transition: `min-block-size ${motion('spatial', 'default')}, color ${motion('effects')}`,
  },
  [`&.${navigationRailClasses.indicatorFullWidth} > .${navigationRailClasses.items} > .${navigationItemClasses.root}` as const]:
    { inlineSize: 'calc(100% - 2 * var(--_nav-rail-item-inset) * var(--md3e-navigation-rail-expansion))' },
  [`& > .${navigationRailClasses.header}` as const]: {
    '--_md3e-context-fab-elevation': `var(${navigationRailTokens.headerFabElevation}, none)`,
    '--_md3e-context-fab-hover-elevation': `var(${navigationRailTokens.headerFabHoverElevation}, ${elevationShadow(1)})`,
    'display': 'flex',
    'flexDirection': 'column',
    'alignItems': 'flex-start',
    'gap': `var(${navigationRailTokens.headerGap}, 8px)`,
    'paddingInline': `var(${navigationRailTokens.headerPaddingInline}, 20px)`,
    'marginBlockEnd': `var(${navigationRailTokens.headerMarginBlockEnd}, 40px)`,
  },
  [`& > .${navigationRailClasses.header} > .${iconButtonClasses.root}` as const]: {
    marginInlineStart: `var(${navigationRailTokens.headerIconButtonInset}, 4px)`,
  },
  [`& > .${navigationRailClasses.footer}` as const]: {
    paddingInline: `var(${navigationRailTokens.footerPaddingInline}, 20px)`,
    marginBlockStart: `var(${navigationRailTokens.footerMarginBlockStart}, 8px)`,
  },
  [`&.${navigationRailClasses.alignmentCenter} > .${navigationRailClasses.items}` as const]: {
    justifyContent: 'center',
  },
  [`&.${navigationRailClasses.alignmentEnd} > .${navigationRailClasses.items}` as const]: {
    justifyContent: 'flex-end',
  },
  [`&.${navigationRailClasses.expanded}` as const]: {
    '--md3e-navigation-rail-expansion': '1',
    '--_nav-block-focus-display': 'none',
    '--_nav-inline-focus-display': 'block',
    '--_nav-focused-indicator-motion': motion('effects'),
    '--_nav-item-height': `var(${navigationRailTokens.itemMinHeight}, 56px)`,
    '--_nav-surface-height': `var(${navigationRailTokens.indicatorHeight}, 56px)`,
    '--_nav-item-top': `var(${navigationRailTokens.itemPaddingBlockStart}, 0px)`,
    '--_nav-item-bottom': `var(${navigationRailTokens.itemPaddingBlockEnd}, 0px)`,
    '--_nav-item-align': 'flex-start',
    '--_nav-inline-columns': '1fr',
    '--_nav-inline-opacity': '1',
    '--_nav-inline-gap': `var(${navigationRailTokens.inlineLabelGap}, 8px)`,
    '--_nav-bottom-rows': '0fr',
    '--_nav-bottom-opacity': '0',
    '--_nav-bottom-gap': '0px',
    '--_nav-active-label': `var(${navigationRailTokens.selectedLabelColor}, ${color('onSecondaryContainer')})`,
    '--_nav-badge-gap': `var(${navigationRailTokens.badgeGap}, 8px)`,
    'inlineSize': `var(${navigationRailTokens.expandedWidth}, var(--md-navigation-rail-expanded-width, max-content))`,
    'minInlineSize': `min(var(${navigationRailTokens.expandedMinWidth}, 220px), 100%)`,
    'maxInlineSize': `min(var(${navigationRailTokens.expandedMaxWidth}, 360px), 100%)`,
    [`& > .${navigationRailClasses.items}` as const]: { gap: `var(${navigationRailTokens.itemsGap}, 0px)` },
    [`& .${navigationItemClasses.label}` as const]: {
      '--_md3e-context-navigation-item-label-font-family': labelLarge.fontFamily,
      '--_md3e-context-navigation-item-label-font-size': labelLarge.fontSize,
      '--_md3e-context-navigation-item-label-line-height': labelLarge.lineHeight,
      '--_md3e-context-navigation-item-label-font-weight': labelLarge.fontWeight,
      '--_md3e-context-navigation-item-label-letter-spacing': labelLarge.letterSpacing,
      'fontFamily': `var(--_navigation-item-effective-label-font-family, ${labelLarge.fontFamily})`,
      'fontSize': `var(--_navigation-item-effective-label-font-size, ${labelLarge.fontSize})`,
      'lineHeight': `var(--_navigation-item-effective-label-line-height, ${labelLarge.lineHeight})`,
      'fontWeight': `var(--_navigation-item-effective-label-font-weight, ${labelLarge.fontWeight})`,
      'letterSpacing': `var(--_navigation-item-effective-label-letter-spacing, ${labelLarge.letterSpacing})`,
    },
    [`& .${navigationItemClasses.badge}` as const]: {
      position: 'relative',
      inset: 'auto',
      marginInlineStart: 'var(--_navigation-item-effective-badge-gap, var(--_nav-badge-gap))',
    },
    [`&.${navigationRailClasses.indicatorFullWidth}` as const]: { '--_nav-indicator-width': '100%' },
  },
  [`&.${navigationRailClasses.modal}` as const]: {
    '--_navigation-panel-padding-block-end': `var(${navigationRailTokens.paddingBlockEnd}, max(8px, env(safe-area-inset-bottom, 0px)))`,
    'backgroundColor': modalSurface,
  },
  '@container md3e-navigation-rail style(--md3e-navigation-rail-expansion: 1)': {
    [`&.${navigationRailClasses.expanded} .${navigationItemClasses.label} > .${navigationAnatomyClasses.itemLabelContent}` as const]:
      { whiteSpace: 'normal', overflowWrap: 'anywhere' },
  },
  [`&.${navigationRailClasses.collapsed}.${navigationRailClasses.hideWhenCollapsed}` as const]: { display: 'none' },
  [`&.${navigationRailClasses.baseline}` as const]: {
    '--_nav-rail-item-inset': `var(${navigationRailTokens.itemInset}, 12px)`,
    '--_nav-item-inset': 'var(--_nav-rail-item-inset)',
    '--_nav-item-height': `var(${navigationRailTokens.itemMinHeight}, 56px)`,
    '--_nav-item-top': `var(${navigationRailTokens.itemPaddingBlockStart}, 0px)`,
    '--_nav-item-bottom': `var(${navigationRailTokens.itemPaddingBlockEnd}, 4px)`,
    '--_nav-active-label': `var(${navigationRailTokens.selectedLabelColor}, ${color('onSurface')})`,
    '--_md3e-context-navigation-item-selected-label-font-weight': `var(${navigationRailTokens.baselineSelectedLabelFontWeight}, 700)`,
    'inlineSize': `var(${navigationRailTokens.collapsedWidth}, 80px)`,
    'minInlineSize': `var(${navigationRailTokens.collapsedWidth}, 80px)`,
    'paddingBlockStart': `var(${navigationRailTokens.paddingBlockStart}, 4px)`,
    'paddingBlockEnd': `var(${navigationRailTokens.paddingBlockEnd}, 4px)`,
    [`& > .${navigationRailClasses.header}` as const]: {
      paddingInline: `var(${navigationRailTokens.headerPaddingInline}, 12px)`,
      marginBlockEnd: `var(${navigationRailTokens.headerMarginBlockEnd}, 8px)`,
    },
    [`& .${navigationItemClasses.root}[data-selected="true"] .${navigationItemClasses.bottomLabel}` as const]: {
      fontWeight: `var(--_navigation-item-effective-selected-label-font-weight, var(${navigationRailTokens.baselineSelectedLabelFontWeight}, 700))`,
    },
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    [`& .${navigationItemClasses.label}, & .${navigationItemClasses.bottomLabel}` as const]: { transition: 'none' },
  },
  '@media (forced-colors: active)': {
    [`&, &.${navigationRailClasses.modal}` as const]: { backgroundColor: 'Canvas', color: 'CanvasText' },
    [`& > .${navigationRailClasses.header} .${fabClasses.root}, & > .${navigationRailClasses.header} .${extendedFabClasses.root}, & > .${navigationRailClasses.header} .${fabClasses.root}:hover:not(:disabled):not([aria-disabled="true"]), & > .${navigationRailClasses.header} .${extendedFabClasses.root}:hover:not(:disabled):not([aria-disabled="true"])` as const]:
      { boxShadow: 'none' },
  },
} satisfies StyleObject;

// Only Rail CSS reads Rail tokens. Shared modal CSS consumes private fallback-only channels.
const portal = {
  '--_navigation-panel-z-index': `var(${navigationRailTokens.modalZIndex}, 1200)`,
} satisfies StyleObject;
const backdrop = {
  '--_navigation-panel-backdrop-color': `var(${navigationRailTokens.modalBackdropColor}, color-mix(in srgb, ${color('scrim')} 32%, transparent))`,
} satisfies StyleObject;
const paper = {
  '--_navigation-panel-width': `var(${navigationRailTokens.expandedWidth}, var(--md-navigation-rail-expanded-width, max-content))`,
  '--_navigation-panel-min-width': `min(var(${navigationRailTokens.expandedMinWidth}, 220px), ${modalAvailableWidth})`,
  '--_navigation-panel-max-width': `min(var(${navigationRailTokens.expandedMaxWidth}, 360px), ${modalAvailableWidth})`,
  '--_navigation-panel-container-color': modalSurface,
  '--_navigation-panel-color': `var(${navigationRailTokens.modalColor}, var(${navigationRailTokens.color}, ${color('onSurface')}))`,
  '--_navigation-panel-shape': `var(${navigationRailTokens.modalShape}, var(--md-sys-shape-corner-large, 16px))`,
  '--_navigation-panel-elevation': `var(${navigationRailTokens.modalElevation}, 0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 2px 6px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
  '@media (forced-colors: active)': {
    '--_navigation-panel-container-color': 'Canvas',
    '--_navigation-panel-elevation': 'none',
  },
} satisfies StyleObject;

export const navigationRail = css`
  ${root}
`;
export const navigationRailPortal = css`
  ${portal}
`;
export const navigationRailBackdrop = css`
  ${backdrop}
`;
export const navigationRailPaper = css`
  ${paper}
`;
