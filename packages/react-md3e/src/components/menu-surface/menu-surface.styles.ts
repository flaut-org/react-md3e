import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import { color, motion, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { elevationShadow, shadowColors } from '../../styles/elevation';
import { menuClasses } from '../menu/menu.classes';
import { menuTokens } from '../menu/menu.tokens';

// No composition declares md3e-context Menu defaults; keep legacy private fallbacks without
// duplicating hypothetical context chains in the shared Autocomplete surface asset.
function menuValue(names: readonly `--md-comp-${string}`[], fallback: string): string {
  return componentValue(names, fallback, []);
}

const popupStyles = {
  ...typography('labelLarge'),
  ...shadowColors,
  '@property --md3e-menu-scale': { syntax: '"<number>"', inherits: 'true', initialValue: '1' },
  '--md3e-menu-scale': '1',
  '--_menu-radius': 'var(--md-sys-shape-corner-large, 16px)',
  '--_menu-container': color('surfaceContainerLow'),
  '--_menu-item-start-radius': 'max(4px, calc(var(--_menu-radius) - 4px))',
  '--_menu-item-end-radius': 'max(4px, calc(var(--_menu-radius) - 4px))',
  '--_menu-label': color('onSurface'),
  '--_menu-icon': color('onSurfaceVariant'),
  '--_menu-supporting': color('onSurfaceVariant'),
  '--_menu-state': color('onSurface'),
  '--_menu-selected': color('tertiaryContainer'),
  '--_menu-on-selected': color('onTertiaryContainer'),
  '--_menu-height': '48px',
  '--_menu-arrow-transform': 'none',
  '--_menu-disabled': color('onSurface'),
  'position': 'relative',
  'display': 'flex',
  'flexDirection': 'column',
  'gap': 2,
  'boxSizing': 'border-box',
  'minInlineSize': 'min(112px, var(--available-width))',
  'maxInlineSize': 'min(280px, var(--available-width))',
  'maxBlockSize': 'min(480px, var(--available-height))',
  'overflowY': 'auto',
  'overscrollBehavior': 'contain',
  'scrollbarWidth': 'thin',
  'scrollbarColor': `${color('onSurfaceVariant')} transparent`,
  'scrollPaddingBlock': 4,
  'padding': 4,
  'borderRadius': 'var(--_menu-radius)',
  'outline': 'none',
  'backgroundColor': 'var(--_menu-container)',
  'color': 'var(--_menu-label)',
  'boxShadow': elevationShadow(3),
  'opacity': 1,
  'transform': 'scaleY(clamp(0.001, var(--md3e-menu-scale), 1.05))',
  'transformOrigin': 'var(--transform-origin)',
  'transition': `opacity ${motion('effects')}, --md3e-menu-scale ${motion('spatial')}, border-radius ${motion('spatial')}`,
  '&[hidden]': { display: 'none' },
  '&[dir="rtl"]': { '--_menu-arrow-transform': 'scaleX(-1)' },
  "&[data-variant='vibrant']": {
    '--_menu-container': color('tertiaryContainer'),
    '--_menu-label': color('onTertiaryContainer'),
    '--_menu-icon': color('onTertiaryContainer'),
    '--_menu-supporting': color('onTertiaryContainer'),
    '--_menu-state': color('onTertiaryContainer'),
    '--_menu-selected': color('tertiary'),
    '--_menu-on-selected': color('onTertiary'),
    '--_menu-disabled': color('onTertiaryContainer'),
  },
  "&[data-layout='grouped']": { padding: 0, backgroundColor: 'transparent', boxShadow: 'none', borderRadius: 0 },
  "&[data-density='-1']": { '--_menu-height': '44px' },
  "&[data-density='-2']": { '--_menu-height': '40px' },
  "&[data-density='-3']": { '--_menu-height': '36px' },
  '&[data-starting-style], &[data-ending-style]': { '--md3e-menu-scale': '0', 'opacity': 0 },
  '@media (pointer: coarse)': { '&[data-density]': { '--_menu-height': '48px' } },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    '--_menu-label': 'CanvasText',
    '--_menu-icon': 'CanvasText',
    '--_menu-supporting': 'CanvasText',
    '--_menu-selected': 'Highlight',
    '--_menu-on-selected': 'HighlightText',
    '--_menu-disabled': 'GrayText',
    '--_menu-container': 'Canvas',
    'border': '1px solid CanvasText',
    'backgroundColor': 'Canvas',
    'boxShadow': 'none',
    "&[data-variant='vibrant']": {
      '--_menu-label': 'CanvasText',
      '--_menu-icon': 'CanvasText',
      '--_menu-supporting': 'CanvasText',
      '--_menu-selected': 'Highlight',
      '--_menu-on-selected': 'HighlightText',
      '--_menu-disabled': 'GrayText',
      '--_menu-container': 'Canvas',
      'backgroundColor': 'Canvas',
    },
    "&[data-layout='grouped']": { backgroundColor: 'transparent', border: 0 },
  },
  // Menu-specific reads are scoped to its actual popup. Passive Autocomplete/private surfaces
  // retain the shared defaults above; :where preserves the base surface's selector weight.
  [`&:where(.${menuClasses.paper})` as const]: {
    '--_menu-effective-radius': menuValue([menuTokens.containerShape], 'var(--_menu-radius)'),
    '--_menu-item-start-radius': 'max(4px, calc(var(--_menu-effective-radius) - 4px))',
    '--_menu-item-end-radius': 'max(4px, calc(var(--_menu-effective-radius) - 4px))',
    'minInlineSize': menuValue([menuTokens.minWidth], 'min(112px, var(--available-width))'),
    'maxInlineSize': menuValue([menuTokens.maxWidth], 'min(280px, var(--available-width))'),
    'maxBlockSize': menuValue([menuTokens.maxHeight], 'min(480px, var(--available-height))'),
    'gap': menuValue([menuTokens.gap], '2px'),
    'padding': menuValue([menuTokens.padding], '4px'),
    'borderRadius': 'var(--_menu-effective-radius)',
    'backgroundColor': menuValue([menuTokens.containerColor], 'var(--_menu-container)'),
    'boxShadow': menuValue([menuTokens.boxShadow], elevationShadow(3)),
    [`&.${menuClasses.layoutGrouped}` as const]: {
      gap: menuValue([menuTokens.groupedGap, menuTokens.gap], '2px'),
      padding: menuValue([menuTokens.groupedPadding, menuTokens.padding], '0px'),
      borderRadius: menuValue([menuTokens.groupedContainerShape, menuTokens.containerShape], '0px'),
      backgroundColor: menuValue([menuTokens.groupedContainerColor, menuTokens.containerColor], 'transparent'),
      boxShadow: menuValue([menuTokens.groupedBoxShadow, menuTokens.boxShadow], 'none'),
    },
    '@media (forced-colors: active)': {
      backgroundColor: menuValue([menuTokens.containerColor], 'Canvas'),
      boxShadow: menuValue([menuTokens.boxShadow], 'none'),
      [`&.${menuClasses.variantVibrant}` as const]: {
        backgroundColor: menuValue([menuTokens.containerColor], 'Canvas'),
      },
      [`&.${menuClasses.layoutGrouped}` as const]: {
        backgroundColor: menuValue([menuTokens.groupedContainerColor, menuTokens.containerColor], 'transparent'),
      },
    },
  },
} satisfies StyleObject;

export const menuSurface = css`
  ${popupStyles}
`;
