import { css } from '@linaria/core';
import { color, motion } from '../../styles/theme-tokens';
import { createBreakpointQueries } from '../../theme/create-breakpoints';
import defaultTheme from '../../theme/default-theme.generated.json';
import type { StyleObject } from '../../styles/style-object.types';
import { navigationItemClasses } from '../navigation-item/navigation-item.classes';
import { navigationBarClasses } from './navigation-bar.classes';
import { navigationBarTokens } from './navigation-bar.tokens';

const queries = createBreakpointQueries(defaultTheme.breakpoints);
const mediumWindow = `@media ${queries.up.sm}` as const;
const inline = {
  '--_nav-block-focus-display': 'none',
  '--_nav-inline-focus-display': 'block',
  '--_nav-focused-indicator-motion': motion('effects'),
  '--_nav-surface-height': `var(${navigationBarTokens.indicatorHeight}, 40px)`,
  '--_nav-surface-padding': `var(${navigationBarTokens.indicatorPaddingInline}, 20px)`,
  '--_nav-inline-columns': '1fr',
  '--_nav-inline-opacity': '1',
  '--_nav-inline-gap': `var(${navigationBarTokens.inlineLabelGap}, 4px)`,
  '--_nav-bottom-rows': '0fr',
  '--_nav-bottom-opacity': '0',
  '--_nav-bottom-gap': '0px',
  '--_nav-item-top': `var(${navigationBarTokens.itemPaddingBlockStart}, 12px)`,
  '--_nav-item-bottom': `var(${navigationBarTokens.itemPaddingBlockEnd}, 12px)`,
  '--_nav-item-inset': `var(${navigationBarTokens.itemPaddingInline}, 8px)`,
  '--_nav-active-label': `var(${navigationBarTokens.selectedLabelColor}, ${color('onSecondaryContainer')})`,
  [`& > .${navigationBarClasses.items}` as const]: { justifyContent: 'safe center' },
  [`& > .${navigationBarClasses.items} > .${navigationItemClasses.root}` as const]: { flex: '0 1 auto' },
} satisfies StyleObject;
const responsive: Readonly<Partial<Record<`@media ${string}`, StyleObject>>> = {
  [mediumWindow]: { [`&.${navigationBarClasses.iconPositionAuto}` as const]: inline } satisfies StyleObject,
};
const root = {
  '--_nav-item-height': `var(${navigationBarTokens.itemMinHeight}, 64px)`,
  '--_nav-item-top': `var(${navigationBarTokens.itemPaddingBlockStart}, 6px)`,
  '--_nav-item-bottom': `var(${navigationBarTokens.itemPaddingBlockEnd}, 6px)`,
  '--_nav-item-inset': `var(${navigationBarTokens.itemPaddingInline}, 0px)`,
  '--_nav-surface-min-width': `var(${navigationBarTokens.indicatorMinWidth}, 56px)`,
  '--_nav-surface-height': `var(${navigationBarTokens.indicatorHeight}, 32px)`,
  '--_nav-surface-padding': `var(${navigationBarTokens.indicatorPaddingInline}, 16px)`,
  '--_nav-bottom-gap': `var(${navigationBarTokens.stackedLabelGap}, 4px)`,
  '--_nav-active-label': `var(${navigationBarTokens.selectedLabelColor}, ${color('secondary')})`,
  '--_nav-active-icon': `var(${navigationBarTokens.selectedIconColor}, ${color('onSecondaryContainer')})`,
  '--_nav-state-color': `var(${navigationBarTokens.stateLayerColor}, ${color('onSecondaryContainer')})`,
  'display': 'flex',
  'flexDirection': 'row',
  'inlineSize': `var(${navigationBarTokens.width}, 100%)`,
  'minBlockSize': `calc(var(${navigationBarTokens.minHeight}, 64px) + var(${navigationBarTokens.paddingBlockEnd}, env(safe-area-inset-bottom, 0px)))`,
  'paddingBlockEnd': `var(${navigationBarTokens.paddingBlockEnd}, env(safe-area-inset-bottom, 0px))`,
  'overflowX': 'auto',
  'backgroundColor': `var(${navigationBarTokens.containerColor}, ${color('surfaceContainer')})`,
  'color': `var(${navigationBarTokens.color}, ${color('onSurfaceVariant')})`,
  [`& > .${navigationBarClasses.items} > .${navigationItemClasses.root}` as const]: {
    flex: '1 1 0',
    minInlineSize: 'max-content',
  },
  [`& .${navigationItemClasses.bottomLabel}` as const]: { whiteSpace: 'nowrap' },
  [`&.${navigationBarClasses.iconPositionStart}` as const]: inline,
  ...responsive,
  [`&.${navigationBarClasses.baseline}` as const]: {
    '--_md3e-context-navigation-item-selected-label-font-weight': `var(${navigationBarTokens.baselineSelectedLabelFontWeight}, 700)`,
    '--_nav-item-height': `var(${navigationBarTokens.itemMinHeight}, 80px)`,
    '--_nav-item-top': `var(${navigationBarTokens.itemPaddingBlockStart}, 12px)`,
    '--_nav-item-bottom': `var(${navigationBarTokens.itemPaddingBlockEnd}, 16px)`,
    '--_nav-surface-min-width': `var(${navigationBarTokens.indicatorMinWidth}, 64px)`,
    '--_nav-surface-padding': `var(${navigationBarTokens.indicatorPaddingInline}, 20px)`,
    '--_nav-active-label': `var(${navigationBarTokens.selectedLabelColor}, ${color('onSurface')})`,
    'minBlockSize': `calc(var(${navigationBarTokens.minHeight}, 80px) + var(${navigationBarTokens.paddingBlockEnd}, env(safe-area-inset-bottom, 0px)))`,
    [`& .${navigationItemClasses.root}[data-selected="true"] .${navigationItemClasses.bottomLabel}` as const]: {
      fontWeight: `var(--_navigation-item-effective-selected-label-font-weight, var(${navigationBarTokens.baselineSelectedLabelFontWeight}, 700))`,
    },
  },
  [`&.${navigationBarClasses.positionFixed}` as const]: {
    position: 'fixed',
    insetInline: 0,
    insetBlockEnd: 0,
    zIndex: `var(${navigationBarTokens.zIndex}, 1100)`,
  },
  [`&.${navigationBarClasses.positionSticky}` as const]: {
    position: 'sticky',
    insetBlockEnd: 0,
    zIndex: `var(${navigationBarTokens.zIndex}, 1100)`,
  },
  '@media (forced-colors: active)': { backgroundColor: 'Canvas', color: 'CanvasText' },
} satisfies StyleObject;

export const navigationBar = css`
  ${root}
`;
