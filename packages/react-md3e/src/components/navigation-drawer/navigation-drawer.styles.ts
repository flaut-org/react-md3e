import { css } from '@linaria/core';
import { color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { navigationItemClasses } from '../navigation-item/navigation-item.classes';
import { navigationAnatomyClasses } from '../navigation/navigation-anatomy.classes';
import { navigationDrawerClasses } from './navigation-drawer.classes';
import { navigationDrawerTokens } from './navigation-drawer.tokens';

const labelLarge = typography('labelLarge');
const titleSmall = typography('titleSmall');
const modalSurface = `var(${navigationDrawerTokens.modalContainerColor}, var(${navigationDrawerTokens.containerColor}, ${color('surfaceContainerLow')}))`;
const shape = `var(${navigationDrawerTokens.shape}, var(--md-sys-shape-corner-large, 16px))`;
const modalShape = `var(${navigationDrawerTokens.modalShape}, ${shape})`;
const unselectedInteractiveColor = `var(${navigationDrawerTokens.unselectedInteractiveColor}, ${color('onSurface')})`;
const root = {
  '--_nav-block-focus-display': 'none',
  '--_nav-inline-focus-display': 'block',
  '--_nav-indicator-off-scale': '1',
  '--_nav-item-height': `var(${navigationDrawerTokens.itemMinHeight}, 56px)`,
  '--_nav-surface-height': `var(${navigationDrawerTokens.indicatorHeight}, 56px)`,
  '--_nav-surface-min-width': `var(${navigationDrawerTokens.indicatorMinWidth}, 56px)`,
  '--_nav-surface-padding': `var(${navigationDrawerTokens.indicatorPaddingInline}, 16px)`,
  '--_nav-item-top': '0px',
  '--_nav-item-bottom': '0px',
  '--_nav-item-inset': `var(${navigationDrawerTokens.itemInset}, 12px)`,
  '--_nav-inline-columns': '1fr',
  '--_nav-inline-opacity': '1',
  '--_nav-inline-gap': `var(${navigationDrawerTokens.inlineLabelGap}, 12px)`,
  '--_nav-bottom-rows': '0fr',
  '--_nav-bottom-opacity': '0',
  '--_nav-bottom-gap': '0px',
  '--_nav-indicator-width': '100%',
  '--_nav-active-label': `var(${navigationDrawerTokens.selectedLabelColor}, ${color('onSecondaryContainer')})`,
  '--_nav-active-icon': `var(${navigationDrawerTokens.selectedIconColor}, ${color('onSecondaryContainer')})`,
  '--_nav-state-color': `var(${navigationDrawerTokens.stateLayerColor}, ${color('onSurface')})`,
  '--_nav-badge-gap': `var(${navigationDrawerTokens.badgeGap}, 12px)`,
  'display': 'flex',
  'flexDirection': 'column',
  'flexShrink': 0,
  'inlineSize': `var(${navigationDrawerTokens.width}, var(--md-navigation-drawer-width, 360px))`,
  'blockSize': '100%',
  'minBlockSize': 0,
  'maxInlineSize': '100%',
  'paddingBlockStart': `var(${navigationDrawerTokens.paddingBlockStart}, var(${navigationDrawerTokens.paddingBlock}, 12px))`,
  'paddingBlockEnd': `var(${navigationDrawerTokens.paddingBlockEnd}, var(${navigationDrawerTokens.paddingBlock}, 12px))`,
  'borderStartEndRadius': shape,
  'borderEndEndRadius': shape,
  'backgroundColor': `var(${navigationDrawerTokens.containerColor}, ${color('surface')})`,
  'color': `var(${navigationDrawerTokens.color}, ${color('onSurfaceVariant')})`,
  'overflowY': 'auto',
  'overscrollBehavior': 'contain',
  [`&.${navigationDrawerClasses.modal}` as const]: {
    '--_navigation-panel-padding-block-end': `var(${navigationDrawerTokens.paddingBlockEnd}, var(${navigationDrawerTokens.paddingBlock}, max(8px, env(safe-area-inset-bottom, 0px))))`,
    'backgroundColor': modalSurface,
    'borderStartEndRadius': modalShape,
    'borderEndEndRadius': modalShape,
  },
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
  [`& .${navigationItemClasses.label} > .${navigationAnatomyClasses.itemLabelContent}` as const]: {
    whiteSpace: 'normal',
    overflowWrap: 'anywhere',
  },
  [`& .${navigationItemClasses.root}[data-selected="true"]` as const]: {
    '--_nav-state-color': `var(${navigationDrawerTokens.selectedStateLayerColor}, var(${navigationDrawerTokens.stateLayerColor}, ${color('onSecondaryContainer')}))`,
  },
  [`& .${navigationItemClasses.root}:not([data-selected="true"]):is(:hover, :focus-visible, :active):not(:disabled):not([aria-disabled="true"])` as const]:
    {
      '--_md3e-context-navigation-item-color': unselectedInteractiveColor,
      'color': `var(--_navigation-item-effective-color, ${unselectedInteractiveColor})`,
      [`& .${navigationItemClasses.icon}` as const]: {
        '--_md3e-context-navigation-item-icon-color': 'currentColor',
        'color': 'var(--_navigation-item-effective-icon-color, inherit)',
      },
    },
  [`& .${navigationItemClasses.root}[data-with-icon="false"]` as const]: { '--_nav-inline-gap': '0px' },
  [`& .${navigationItemClasses.badge}` as const]: {
    '--_md3e-context-navigation-item-badge-font-family': labelLarge.fontFamily,
    '--_md3e-context-navigation-item-badge-font-size': labelLarge.fontSize,
    '--_md3e-context-navigation-item-badge-line-height': labelLarge.lineHeight,
    '--_md3e-context-navigation-item-badge-font-weight': labelLarge.fontWeight,
    '--_md3e-context-navigation-item-badge-letter-spacing': labelLarge.letterSpacing,
    'fontFamily': `var(--_navigation-item-effective-badge-font-family, ${labelLarge.fontFamily})`,
    'fontSize': `var(--_navigation-item-effective-badge-font-size, ${labelLarge.fontSize})`,
    'lineHeight': `var(--_navigation-item-effective-badge-line-height, ${labelLarge.lineHeight})`,
    'fontWeight': `var(--_navigation-item-effective-badge-font-weight, ${labelLarge.fontWeight})`,
    'letterSpacing': `var(--_navigation-item-effective-badge-letter-spacing, ${labelLarge.letterSpacing})`,
    'position': 'relative',
    'inset': 'auto',
    'marginInlineStart': 'auto',
    'paddingInlineStart': 'var(--_navigation-item-effective-badge-gap, var(--_nav-badge-gap))',
  },
  [`& > .${navigationDrawerClasses.items}` as const]: {
    flex: '1 0 auto',
    gap: `var(${navigationDrawerTokens.itemsGap}, 0px)`,
  },
  [`& > .${navigationDrawerClasses.header}` as const]: {
    fontFamily: `var(${navigationDrawerTokens.headerFontFamily}, ${titleSmall.fontFamily})`,
    fontSize: `var(${navigationDrawerTokens.headerFontSize}, ${titleSmall.fontSize})`,
    lineHeight: `var(${navigationDrawerTokens.headerLineHeight}, ${titleSmall.lineHeight})`,
    fontWeight: `var(${navigationDrawerTokens.headerFontWeight}, ${titleSmall.fontWeight})`,
    letterSpacing: `var(${navigationDrawerTokens.headerLetterSpacing}, ${titleSmall.letterSpacing})`,
    display: 'flex',
    alignItems: 'center',
    minBlockSize: `var(${navigationDrawerTokens.headerMinHeight}, 56px)`,
    paddingInline: `var(${navigationDrawerTokens.headerPaddingInline}, 28px)`,
  },
  [`& > .${navigationDrawerClasses.footer}` as const]: {
    paddingInline: `var(${navigationDrawerTokens.footerPaddingInline}, 28px)`,
    paddingBlock: `var(${navigationDrawerTokens.footerPaddingBlock}, 16px)`,
  },
  '@media (forced-colors: active)': {
    backgroundColor: 'Canvas',
    color: 'CanvasText',
    borderInlineEnd: '1px solid CanvasText',
    [`&.${navigationDrawerClasses.modal}` as const]: { backgroundColor: 'Canvas' },
    [`& .${navigationItemClasses.root}:not([data-selected="true"]):is(:hover, :focus-visible, :active):not(:disabled):not([aria-disabled="true"])` as const]:
      { '--_md3e-context-navigation-item-color': 'ButtonText', 'color': 'ButtonText' },
  },
} satisfies StyleObject;

// Drawer controls stay in this skin; shared modal CSS consumes only private fallback channels.
const portal = {
  '--_navigation-panel-z-index': `var(${navigationDrawerTokens.modalZIndex}, 1200)`,
} satisfies StyleObject;
const backdrop = {
  '--_navigation-panel-backdrop-color': `var(${navigationDrawerTokens.modalBackdropColor}, color-mix(in srgb, ${color('scrim')} 32%, transparent))`,
} satisfies StyleObject;
const paper = {
  '--_navigation-panel-width': `var(${navigationDrawerTokens.width}, var(--md-navigation-drawer-width, 360px))`,
  '--_navigation-panel-max-width': `max(0px, calc(100vw - var(${navigationDrawerTokens.modalViewportGap}, 56px)))`,
  '--_navigation-panel-container-color': modalSurface,
  '--_navigation-panel-color': `var(${navigationDrawerTokens.modalColor}, var(${navigationDrawerTokens.color}, ${color('onSurface')}))`,
  '--_navigation-panel-shape': modalShape,
  '--_navigation-panel-elevation': `var(${navigationDrawerTokens.modalElevation}, 0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 1px 3px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
  '@media (forced-colors: active)': {
    '--_navigation-panel-container-color': 'Canvas',
    '--_navigation-panel-elevation': 'none',
  },
} satisfies StyleObject;

export const navigationDrawer = css`
  ${root}
`;
export const navigationDrawerPortal = css`
  ${portal}
`;
export const navigationDrawerBackdrop = css`
  ${backdrop}
`;
export const navigationDrawerPaper = css`
  ${paper}
`;
