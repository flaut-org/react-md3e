import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import { color, motion, typography } from '../../styles/theme-tokens';
import { elevationShadow, shadowColors } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { buttonClasses } from '../button/button.classes';
import { fabTokens } from '../fab/fab.tokens';
import { fabButtonClasses } from './fab-button.classes';

const styles = {
  [`&.${fabButtonClasses.root}` as const]: {
    ...shadowColors,
    ...typography('titleMedium'),
    '--_height': componentValue([fabTokens.containerSize], '56px'),
    '--_icon': componentValue([fabTokens.iconSize], '24px'),
    '--_padding': '16px',
    '--_gap': '8px',
    '--_outline-width': '0px',
    '--_radius': componentValue([fabTokens.containerShape], 'var(--md-sys-shape-corner-large, 16px)'),
    '--_pressed': 'var(--_radius)',
    '--_bg': componentValue([fabTokens.containerColor], color('primaryContainer')),
    '--_fg': componentValue([fabTokens.color], color('onPrimaryContainer')),
    '--_elevation': componentValue([fabTokens.elevation], elevationShadow(3)),
    'minInlineSize': 0,
    'inlineSize': 'max-content',
    'interpolateSize': 'allow-keywords',
    'transition': `inline-size ${motion('spatial')}, min-block-size ${motion('spatial')}, padding-inline ${motion('spatial')}, gap ${motion('spatial')}, border-radius ${motion('spatial')}, box-shadow ${motion('effects')}, background-color ${motion('effects')}, color ${motion('effects')}`,
    '&::after': { insetInline: 'min(0px, calc((100% - 48px) / 2))' },
    [`&.${fabButtonClasses.sizeSmall}` as const]: {
      '--_height': componentValue([fabTokens.containerSize], '40px'),
      '--_radius': componentValue([fabTokens.containerShape], 'var(--md-sys-shape-corner-medium, 12px)'),
    },
    [`&.${fabButtonClasses.sizeMedium}` as const]: {
      ...typography('titleLarge'),
      '--_height': componentValue([fabTokens.containerSize], '80px'),
      '--_icon': componentValue([fabTokens.iconSize], '28px'),
      '--_padding': '26px',
      '--_gap': '12px',
      '--_radius': componentValue([fabTokens.containerShape], 'var(--md-sys-shape-corner-large-increased, 20px)'),
    },
    [`&.${fabButtonClasses.sizeLarge}` as const]: {
      ...typography('headlineSmall'),
      '--_height': componentValue([fabTokens.containerSize], '96px'),
      '--_icon': componentValue([fabTokens.iconSize], '36px'),
      '--_padding': '28px',
      '--_gap': '16px',
      '--_radius': componentValue([fabTokens.containerShape], 'var(--md-sys-shape-corner-extra-large, 28px)'),
    },
    [`&.${fabButtonClasses.colorSecondaryContainer}` as const]: {
      '--_bg': componentValue([fabTokens.containerColor], color('secondaryContainer')),
      '--_fg': componentValue([fabTokens.color], color('onSecondaryContainer')),
    },
    [`&.${fabButtonClasses.colorTertiaryContainer}` as const]: {
      '--_bg': componentValue([fabTokens.containerColor], color('tertiaryContainer')),
      '--_fg': componentValue([fabTokens.color], color('onTertiaryContainer')),
    },
    [`&.${fabButtonClasses.colorPrimary}` as const]: {
      '--_bg': componentValue([fabTokens.containerColor], color('primary')),
      '--_fg': componentValue([fabTokens.color], color('onPrimary')),
    },
    [`&.${fabButtonClasses.colorSecondary}` as const]: {
      '--_bg': componentValue([fabTokens.containerColor], color('secondary')),
      '--_fg': componentValue([fabTokens.color], color('onSecondary')),
    },
    [`&.${fabButtonClasses.colorTertiary}` as const]: {
      '--_bg': componentValue([fabTokens.containerColor], color('tertiary')),
      '--_fg': componentValue([fabTokens.color], color('onTertiary')),
    },
    [`&.${fabButtonClasses.colorSurface}` as const]: {
      '--_bg': componentValue([fabTokens.containerColor], color('surfaceContainerHigh')),
      '--_fg': componentValue([fabTokens.color], color('primary')),
    },
    [`&.${fabButtonClasses.lowered}` as const]: {
      '--_elevation': componentValue([fabTokens.loweredElevation, fabTokens.elevation], elevationShadow(1)),
    },
    [`&.${fabButtonClasses.iconOnly}` as const]: { inlineSize: 'var(--_height)', paddingInline: 0, gap: 0 },
    '&:disabled, &[aria-disabled="true"]': {
      '--_bg': componentValue(
        [fabTokens.disabledContainerColor, fabTokens.containerColor],
        `color-mix(in srgb, ${color('onSurface')} 10%, transparent)`,
      ),
      '--_fg': componentValue(
        [fabTokens.disabledColor, fabTokens.color],
        `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      ),
      '--_elevation': componentValue([fabTokens.disabledElevation, fabTokens.elevation], 'none'),
    },
    [`& > .${buttonClasses.label}` as const]: { minInlineSize: 0, overflow: 'clip' },
    [`& .${fabButtonClasses.icon}` as const]: {
      display: 'grid',
      placeItems: 'center',
      inlineSize: 'var(--_icon)',
      blockSize: 'var(--_icon)',
      fontSize: 'var(--_icon)',
      lineHeight: 1,
    },
    // SVG is consumer-owned content: it intentionally does not require a library structural class.
    [`& .${fabButtonClasses.icon} > svg` as const]: {
      inlineSize: '100%',
      blockSize: '100%',
      fill: 'currentColor',
    },
    '@media (hover: hover)': {
      '&:hover:not(:active):not(:focus-visible):not(:disabled):not([aria-disabled="true"])': {
        '--_elevation': componentValue([fabTokens.hoverElevation, fabTokens.elevation], elevationShadow(4)),
      },
      [`&.${fabButtonClasses.lowered}:hover:not(:active):not(:focus-visible):not(:disabled):not([aria-disabled="true"])` as const]:
        {
          '--_elevation': componentValue(
            [
              fabTokens.loweredHoverElevation,
              fabTokens.hoverElevation,
              fabTokens.loweredElevation,
              fabTokens.elevation,
            ],
            elevationShadow(2),
          ),
        },
    },
    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
    '@media (forced-colors: active)': {
      'outline': '1px solid ButtonText',
      'outlineOffset': -1,
      'backgroundColor': 'ButtonFace',
      'color': 'ButtonText',
      '&:disabled, &[aria-disabled="true"]': { color: 'GrayText', outlineColor: 'GrayText' },
      '&:focus-visible': { outline: '3px solid Highlight', outlineOffset: 3 },
    },
  },
} satisfies StyleObject;

export const fabButton = css`
  ${styles}
`;
