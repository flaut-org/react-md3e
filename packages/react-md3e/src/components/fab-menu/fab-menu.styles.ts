import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import { color, motion, motionDuration, motionEasing, typography } from '../../styles/theme-tokens';
import { elevationShadow, shadowColors } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { fabTokens } from '../fab/fab.tokens';
import { fabButtonClasses } from '../fab-button/fab-button.classes';
import { fabMenuClasses } from './fab-menu.classes';
import { fabMenuTokens } from './fab-menu.tokens';
import { fabMenuItemClasses } from './fab-menu-item/fab-menu-item.classes';
import { fabMenuItemTokens } from './fab-menu-item/fab-menu-item.tokens';
import { fabMenuStaggerStyles } from './fab-menu-motion';

const rootStyles = {
  '--_fab-menu-size': componentValue([fabMenuTokens.reservedSize, fabTokens.containerSize], '56px'),
  'position': 'relative',
  'display': 'inline-flex',
  'justifyContent': 'flex-end',
  'alignItems': 'flex-start',
  'inlineSize': 'var(--_fab-menu-size)',
  'blockSize': 'var(--_fab-menu-size)',
  'verticalAlign': 'middle',
  [`&.${fabMenuClasses.sizeMedium}` as const]: {
    '--_fab-menu-size': componentValue([fabMenuTokens.reservedSize, fabTokens.containerSize], '80px'),
  },
  [`&.${fabMenuClasses.sizeLarge}` as const]: {
    '--_fab-menu-size': componentValue([fabMenuTokens.reservedSize, fabTokens.containerSize], '96px'),
  },
  [`&.${fabMenuClasses.open}` as const]: { zIndex: componentValue([fabMenuTokens.openZIndex], '1401') },
} satisfies StyleObject;

export const fabMenuRoot = css`
  ${rootStyles}
`;

const toggleStyles = {
  [`&.${fabMenuClasses.fab}.${fabButtonClasses.root}` as const]: {
    '--_fab-menu-close-bg': color('primary'),
    '--_fab-menu-close-fg': color('onPrimary'),
    [`&.${fabMenuClasses.colorSecondary}` as const]: {
      '--_fab-menu-close-bg': color('secondary'),
      '--_fab-menu-close-fg': color('onSecondary'),
    },
    [`&.${fabMenuClasses.colorTertiary}` as const]: {
      '--_fab-menu-close-bg': color('tertiary'),
      '--_fab-menu-close-fg': color('onTertiary'),
    },
    [`& .${fabButtonClasses.icon}` as const]: {
      transition: `inline-size ${motion('spatial')}, block-size ${motion('spatial')}`,
    },
    [`&.${fabMenuClasses.open}` as const]: {
      '--_height': componentValue([fabMenuTokens.openContainerSize, fabTokens.containerSize], '56px'),
      '--_icon': componentValue([fabMenuTokens.openIconSize, fabTokens.iconSize], '20px'),
      '--_radius': componentValue(
        [fabMenuTokens.openContainerShape, fabTokens.containerShape],
        'min(var(--md-sys-shape-corner-full, 9999px), calc(var(--_height) / 2))',
      ),
      '--_bg': componentValue(
        [fabMenuTokens.openContainerColor, fabTokens.containerColor],
        'var(--_fab-menu-close-bg)',
      ),
      '--_fg': componentValue([fabMenuTokens.openColor, fabTokens.color], 'var(--_fab-menu-close-fg)'),
      '--_elevation': componentValue([fabMenuTokens.openElevation, fabTokens.elevation], elevationShadow(3)),
      'backgroundImage': 'none',
      [`& .${fabMenuClasses.icon}` as const]: { opacity: 0, transform: 'rotate(90deg) scale(0.5)' },
      [`& .${fabMenuClasses.openIcon}` as const]: { opacity: 1, transform: 'rotate(0deg) scale(1)' },
      [`&.${fabMenuClasses.lowered}` as const]: {
        '--_elevation': componentValue(
          [fabMenuTokens.openElevation, fabTokens.loweredElevation, fabTokens.elevation],
          elevationShadow(3),
        ),
      },
    },
    '@media (hover: hover)': {
      [`&.${fabMenuClasses.open}:hover:not(:disabled):not([aria-disabled="true"])` as const]: {
        '--_elevation': componentValue(
          [
            fabMenuTokens.openHoverElevation,
            fabTokens.hoverElevation,
            fabMenuTokens.openElevation,
            fabTokens.elevation,
          ],
          elevationShadow(4),
        ),
      },
      [`&.${fabMenuClasses.open}.${fabMenuClasses.lowered}:hover:not(:disabled):not([aria-disabled="true"])` as const]:
        {
          '--_elevation': componentValue(
            [
              fabMenuTokens.openHoverElevation,
              fabTokens.loweredHoverElevation,
              fabTokens.hoverElevation,
              fabMenuTokens.openElevation,
              fabTokens.loweredElevation,
              fabTokens.elevation,
            ],
            elevationShadow(4),
          ),
        },
    },
    '@media (prefers-reduced-motion: reduce)': {
      [`& .${fabButtonClasses.icon}` as const]: { transition: 'none' },
    },
  },
} satisfies StyleObject;

export const fabMenuToggle = css`
  ${toggleStyles}
`;

const iconStyles = {
  'position': 'relative',
  'display': 'block',
  'inlineSize': '100%',
  'blockSize': '100%',
  [`& .${fabMenuClasses.icon}, & .${fabMenuClasses.openIcon}` as const]: {
    position: 'absolute',
    inset: 0,
    display: 'grid',
    placeItems: 'center',
    inlineSize: '100%',
    blockSize: '100%',
    fill: 'currentColor',
    transition: `transform ${motion('spatial')}, opacity ${motion('effects')}`,
  },
  // SVG nested inside the supplied action icon is consumer-owned, not a library structural slot.
  [`& .${fabMenuClasses.icon} > svg, & .${fabMenuClasses.openIcon} > svg` as const]: {
    inlineSize: '100%',
    blockSize: '100%',
    fill: 'currentColor',
  },
  [`& .${fabMenuClasses.openIcon}` as const]: { opacity: 0, transform: 'rotate(-90deg) scale(0.5)' },
  '@media (prefers-reduced-motion: reduce)': {
    [`& .${fabMenuClasses.icon}, & .${fabMenuClasses.openIcon}` as const]: { transition: 'none' },
  },
} satisfies StyleObject;

export const fabMenuIcons = css`
  ${iconStyles}
`;

const positionerStyles = {
  '&:not([hidden])': {
    display: 'flex',
    justifyContent: 'flex-end',
    inlineSize: 'var(--_fab-menu-content-width, 0px)',
  },
} satisfies StyleObject;

export const fabMenuPositioner = css`
  ${positionerStyles}
`;

const popupStyles = {
  [`&.${fabMenuClasses.actions}` as const]: {
    ...shadowColors,
    ...fabMenuStaggerStyles(),
    '--md3e-menu-scale': '1',
    '--_menu-item-start-radius': 'var(--md-sys-shape-corner-full, 9999px)',
    '--_menu-item-end-radius': 'var(--md-sys-shape-corner-full, 9999px)',
    '--_fab-menu-item-bg': color('primaryContainer'),
    '--_menu-label': color('onPrimaryContainer'),
    '--_menu-icon': color('onPrimaryContainer'),
    '--_menu-state': color('onPrimaryContainer'),
    'alignItems': 'flex-end',
    'flexShrink': 0,
    'gap': componentValue([fabMenuTokens.actionsGap], '4px'),
    'minInlineSize': 0,
    'inlineSize': 'max-content',
    'maxInlineSize': 'var(--available-width)',
    'maxBlockSize': 'var(--available-height)',
    'padding': 0,
    'border': 0,
    'borderRadius': 0,
    'backgroundColor': 'transparent',
    'boxShadow': 'none',
    'filter': componentValue(
      [fabMenuTokens.actionsFilter],
      'drop-shadow(0 1px 3px var(--_shadow-key)) drop-shadow(0 4px 8px var(--_shadow-ambient))',
    ),
    'transform': 'none',
    'opacity': 1,
    'visibility': 'visible',
    'interpolateSize': 'allow-keywords',
    'scrollbarWidth': 'none',
    'scrollPaddingBlock': 0,
    // Base UI observes the Popup's own transitions. Visibility retains it for all item exits.
    'transition': `visibility calc(max(${motionDuration('spatial')}, ${motionDuration('effects')}) + var(--_fab-menu-stagger-end, 0ms)) linear`,
    [`&.${fabMenuClasses.colorSecondary}` as const]: {
      '--_fab-menu-item-bg': color('secondaryContainer'),
      '--_menu-label': color('onSecondaryContainer'),
      '--_menu-icon': color('onSecondaryContainer'),
      '--_menu-state': color('onSecondaryContainer'),
    },
    [`&.${fabMenuClasses.colorTertiary}` as const]: {
      '--_fab-menu-item-bg': color('tertiaryContainer'),
      '--_menu-label': color('onTertiaryContainer'),
      '--_menu-icon': color('onTertiaryContainer'),
      '--_menu-state': color('onTertiaryContainer'),
    },
    '&[data-starting-style], &[data-ending-style]': {
      '--md3e-menu-scale': '1',
      'opacity': 1,
      [`& .${fabMenuItemClasses.root}` as const]: { inlineSize: 0, opacity: 0 },
    },
    '&[data-ending-style]': { visibility: 'hidden', pointerEvents: 'none' },
    [`&[data-ending-style] .${fabMenuItemClasses.root}` as const]: {
      transitionDelay: 'var(--_fab-menu-close-delay), var(--_fab-menu-close-delay)',
    },
    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
    '@media (forced-colors: active)': {
      '--_fab-menu-item-bg': 'Canvas',
      '--_menu-label': 'CanvasText',
      '--_menu-icon': 'CanvasText',
      'backgroundColor': 'transparent',
      'filter': 'none',
      [`&.${fabMenuClasses.colorPrimary}, &.${fabMenuClasses.colorSecondary}, &.${fabMenuClasses.colorTertiary}` as const]:
        {
          '--_fab-menu-item-bg': 'Canvas',
          '--_menu-label': 'CanvasText',
          '--_menu-icon': 'CanvasText',
        },
    },
  },
} satisfies StyleObject;

export const fabMenuPopup = css`
  ${popupStyles}
`;

const itemStyles = {
  [`&.${fabMenuItemClasses.root}` as const]: {
    '--_fab-menu-item-min-height': componentValue([fabMenuItemTokens.minHeight], '56px'),
    '--_fab-menu-item-shape': componentValue(
      [fabMenuItemTokens.containerShape],
      'min(var(--md-sys-shape-corner-full, 9999px), calc(var(--_fab-menu-item-min-height) / 2))',
    ),
    '--_menu-item-start-radius': 'var(--_fab-menu-item-shape)',
    '--_menu-item-end-radius': 'var(--_fab-menu-item-shape)',
    'inlineSize': 'max-content',
    'maxInlineSize': '100%',
    'minBlockSize': 'var(--_fab-menu-item-min-height)',
    'padding': 0,
    'borderRadius': 'var(--_fab-menu-item-shape)',
    'backgroundColor': componentValue([fabMenuItemTokens.containerColor], 'var(--_fab-menu-item-bg)'),
    'boxShadow': 'none',
    'overflow': 'clip',
    'opacity': 1,
    'interpolateSize': 'allow-keywords',
    'transitionProperty': 'inline-size, opacity',
    'transitionDuration': `${motionDuration('spatial')}, ${motionDuration('effects')}`,
    'transitionTimingFunction': `${motionEasing('spatial')}, ${motionEasing('effects')}`,
    'transitionDelay': 'var(--_fab-menu-open-delay, 0ms), var(--_fab-menu-open-delay, 0ms)',
    [`& .${fabMenuItemClasses.content}` as const]: {
      inlineSize: 'max-content',
      maxInlineSize: 'var(--available-width)',
      minBlockSize: componentValue([fabMenuItemTokens.minHeight], '56px'),
      minInlineSize: componentValue([fabMenuItemTokens.minWidth], '56px'),
      boxSizing: 'border-box',
      flexShrink: 0,
      paddingBlock: componentValue([fabMenuItemTokens.paddingBlock], '16px'),
      paddingInline: componentValue([fabMenuItemTokens.paddingInline], '24px'),
      gap: componentValue([fabMenuItemTokens.contentGap], '8px'),
      transform: 'none',
    },
    [`& .${fabMenuItemClasses.leadingIcon}` as const]: {
      inlineSize: componentValue([fabMenuItemTokens.iconSize], '24px'),
      blockSize: componentValue([fabMenuItemTokens.iconSize], '24px'),
      fontSize: componentValue([fabMenuItemTokens.iconSize], '24px'),
    },
    // Preserve the existing primary-wrapper typography and replacement labels' native inheritance.
    [`& :has(> .${fabMenuItemClasses.label})` as const]: {
      fontFamily: componentValue([fabMenuItemTokens.labelFontFamily], typography('titleMedium').fontFamily),
      fontSize: componentValue([fabMenuItemTokens.labelFontSize], typography('titleMedium').fontSize),
      lineHeight: componentValue([fabMenuItemTokens.labelLineHeight], typography('titleMedium').lineHeight),
      fontWeight: componentValue([fabMenuItemTokens.labelFontWeight], typography('titleMedium').fontWeight),
      letterSpacing: componentValue([fabMenuItemTokens.labelLetterSpacing], typography('titleMedium').letterSpacing),
      whiteSpace: 'normal',
    },
    '&[data-disabled]': {
      backgroundColor: componentValue(
        [fabMenuItemTokens.disabledContainerColor, fabMenuItemTokens.containerColor],
        `color-mix(in srgb, ${color('onSurface')} 10%, transparent)`,
      ),
      boxShadow: 'none',
    },
    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
    '@media (forced-colors: active)': {
      'outline': '1px solid CanvasText',
      'outlineOffset': -1,
      '&[data-highlighted]:not([data-disabled])': {
        backgroundColor: componentValue([fabMenuItemTokens.containerColor], 'Highlight'),
      },
      '&:focus-visible, &[data-focus-visible]': { outline: '3px solid Highlight', outlineOffset: -3 },
      '&[data-disabled]': {
        backgroundColor: componentValue(
          [fabMenuItemTokens.disabledContainerColor, fabMenuItemTokens.containerColor],
          'Canvas',
        ),
        outlineColor: 'GrayText',
      },
    },
  },
} satisfies StyleObject;

export const fabMenuItem = css`
  ${itemStyles}
`;
