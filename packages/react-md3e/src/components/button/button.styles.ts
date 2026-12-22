import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { componentValue } from '../../styles/component-value';
import type { StyleObject } from '../../styles/style-object.types';

import { color, motion } from '../../styles/theme-tokens';
import { buttonClasses } from './button.classes';
import { buttonTokens } from './button.tokens';

// Existing Toolbar/Snackbar compositions supply these colors, not hypothetical geometry channels.
const contextualColors: ReadonlySet<string> = new Set([
  buttonTokens.textColor,
  buttonTokens.tonalContainerColor,
  buttonTokens.tonalColor,
  buttonTokens.tonalSelectedContainerColor,
  buttonTokens.tonalSelectedColor,
  buttonTokens.filledUnselectedContainerColor,
  buttonTokens.filledUnselectedColor,
  buttonTokens.disabledLabelColor,
]);

function buttonValue(names: readonly `--md-comp-${string}`[], fallback: string): string {
  return componentValue(
    names,
    fallback,
    names.filter((name) => contextualColors.has(name)),
  );
}

const buttonRootStyles = {
  '--_height': buttonValue([buttonTokens.height], '40px'),
  '--_padding': buttonValue([buttonTokens.paddingInline], '16px'),
  '--_icon': buttonValue([buttonTokens.iconSize], '20px'),
  '--_gap': buttonValue([buttonTokens.contentGap], '8px'),
  '--_outline-width': buttonValue([buttonTokens.outlineWidth], '1px'),
  '--_square': buttonValue([buttonTokens.squareShape], 'var(--md-sys-shape-corner-medium, 12px)'),
  '--_pressed': buttonValue(
    [buttonTokens.pressedShape, buttonTokens.containerShape],
    'var(--md-sys-shape-corner-small, 8px)',
  ),
  '--_radius': buttonValue(
    [buttonTokens.containerShape],
    'min(var(--md-sys-shape-corner-full, 9999px), calc(var(--_height) / 2))',
  ),
  '--_font': buttonValue(
    [buttonTokens.labelFontFamily],
    'var(--md-sys-typescale-label-large-font, Roboto, system-ui, sans-serif)',
  ),
  '--_font-size': buttonValue([buttonTokens.labelFontSize], 'var(--md-sys-typescale-label-large-size, 0.875rem)'),
  '--_line': buttonValue([buttonTokens.labelLineHeight], 'var(--md-sys-typescale-label-large-line-height, 1.25rem)'),
  '--_weight': buttonValue([buttonTokens.labelFontWeight], 'var(--md-sys-typescale-label-large-weight, 500)'),
  '--_tracking': buttonValue(
    [buttonTokens.labelLetterSpacing],
    'var(--md-sys-typescale-label-large-tracking, 0.00625rem)',
  ),
  '--_bg': buttonValue([buttonTokens.containerColor], color('primary')),
  '--_fg': buttonValue([buttonTokens.labelColor], color('onPrimary')),
  '--_border': buttonValue([buttonTokens.outlineColor], 'transparent'),
  '--_elevation': buttonValue([buttonTokens.elevation], 'none'),
  'position': 'relative',
  'display': 'inline-flex',
  ...nativeHidden,
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'verticalAlign': 'middle',
  'isolation': 'isolate',
  'minInlineSize': buttonValue([buttonTokens.minWidth], '48px'),
  'minBlockSize': 'var(--_height)',
  'blockSize': 'fit-content',
  'paddingBlock': '4px',
  'paddingInline': 'var(--_padding)',
  'gap': 'var(--_gap)',
  'border': 'var(--_outline-width) solid var(--_border)',
  'borderRadius': 'var(--_radius)',
  'appearance': 'none',
  'backgroundColor': 'var(--_bg)',
  'color': 'var(--_fg)',
  'boxShadow': 'var(--_elevation)',
  'fontFamily': 'var(--_font)',
  'fontSize': 'var(--_font-size)',
  'lineHeight': 'var(--_line)',
  'fontWeight': 'var(--_weight)',
  'letterSpacing': 'var(--_tracking)',
  'textAlign': 'center',
  'textDecoration': 'none',
  'whiteSpace': 'normal',
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  'transition': `border-radius ${motion('spatial')}, box-shadow ${motion('effects')}`,
  [`&.${buttonClasses.fullWidth}` as const]: { inlineSize: '100%' },
  [`&:not(:has(> .${buttonClasses.startIcon}, > .${buttonClasses.endIcon})) > .${buttonClasses.label}` as const]: {
    flexShrink: 0,
    maxInlineSize: 'max(100%, min(5em, 100% + var(--_padding)))',
  },
  [`&.${buttonClasses.loading} > .${buttonClasses.startIcon}, &.${buttonClasses.loading} > .${buttonClasses.endIcon}, &.${buttonClasses.loading} > .${buttonClasses.label}` as const]:
    { opacity: 0 },
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 'calc(-1 * var(--_outline-width))',
    borderRadius: 'inherit',
    background: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  // Expand the hit area to 48px without changing the specified visual height.
  '&::after': {
    content: "''",
    position: 'absolute',
    insetInline: 0,
    insetBlock: 'min(0px, calc((100% - 48px) / 2))',
  },
  [`&.${buttonClasses.square}` as const]: {
    '--_radius': buttonValue([buttonTokens.containerShape], 'var(--_square)'),
  },
  [`&.${buttonClasses.selected}.${buttonClasses.round}` as const]: {
    '--_radius': buttonValue([buttonTokens.containerShape], 'var(--_square)'),
  },
  [`&.${buttonClasses.selected}.${buttonClasses.square}` as const]: {
    '--_radius': buttonValue(
      [buttonTokens.containerShape],
      'min(var(--md-sys-shape-corner-full, 9999px), calc(var(--_height) / 2))',
    ),
  },
  [`&.${buttonClasses.tonal}` as const]: {
    '--_bg': buttonValue([buttonTokens.tonalContainerColor, buttonTokens.containerColor], color('secondaryContainer')),
    '--_fg': buttonValue([buttonTokens.tonalColor, buttonTokens.labelColor], color('onSecondaryContainer')),
  },
  [`&.${buttonClasses.outlined}` as const]: {
    '--_bg': buttonValue([buttonTokens.containerColor], 'transparent'),
    '--_fg': buttonValue([buttonTokens.labelColor], color('onSurfaceVariant')),
    '--_border': buttonValue([buttonTokens.outlineColor], color('outlineVariant')),
  },
  [`&.${buttonClasses.text}` as const]: {
    '--_bg': buttonValue([buttonTokens.containerColor], 'transparent'),
    '--_fg': buttonValue([buttonTokens.textColor, buttonTokens.labelColor], color('primary')),
  },
  [`&.${buttonClasses.elevated}` as const]: {
    '--_bg': buttonValue([buttonTokens.containerColor], color('surfaceContainerLow')),
    '--_fg': buttonValue([buttonTokens.labelColor], color('primary')),
    '--_elevation': buttonValue(
      [buttonTokens.elevation],
      `0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 1px 3px color-mix(in srgb, ${color('shadow')} 15%, transparent)`,
    ),
  },
  [`&.${buttonClasses.filled}:where(.${buttonClasses.unselected})` as const]: {
    '--_bg': buttonValue(
      [buttonTokens.filledUnselectedContainerColor, buttonTokens.containerColor],
      color('surfaceContainer'),
    ),
    '--_fg': buttonValue([buttonTokens.filledUnselectedColor, buttonTokens.labelColor], color('onSurfaceVariant')),
  },
  [`&.${buttonClasses.tonal}:where(.${buttonClasses.selected})` as const]: {
    '--_bg': buttonValue([buttonTokens.tonalSelectedContainerColor, buttonTokens.containerColor], color('secondary')),
    '--_fg': buttonValue([buttonTokens.tonalSelectedColor, buttonTokens.labelColor], color('onSecondary')),
  },
  [`&.${buttonClasses.elevated}:where(.${buttonClasses.selected})` as const]: {
    '--_bg': buttonValue([buttonTokens.containerColor], color('primary')),
    '--_fg': buttonValue([buttonTokens.labelColor], color('onPrimary')),
  },
  [`&.${buttonClasses.outlined}:where(.${buttonClasses.selected})` as const]: {
    '--_bg': buttonValue([buttonTokens.containerColor], color('inverseSurface')),
    '--_fg': buttonValue([buttonTokens.labelColor], color('inverseOnSurface')),
    '--_border': buttonValue([buttonTokens.outlineColor], 'transparent'),
  },
  '&:focus-visible': {
    outline: `${buttonValue([buttonTokens.focusIndicatorWidth], '3px')} solid ${buttonValue([buttonTokens.focusIndicatorColor], color('secondary'))}`,
    outlineOffset: buttonValue([buttonTokens.focusIndicatorOffset], '3px'),
  },
  '&:focus-visible::before': {
    opacity: 0.1,
  },
  "&:active:not(:disabled):not([aria-disabled='true'])": {
    borderRadius: 'var(--_pressed)',
  },
  "&:active:not(:has([data-md3-ripple-ink])):not(:disabled):not([aria-disabled='true'])::before": {
    opacity: 0.1,
  },
  "&:disabled, &[aria-disabled='true']": {
    '--_bg': buttonValue(
      [buttonTokens.disabledContainerColor, buttonTokens.containerColor],
      `color-mix(in srgb, ${color('onSurface')} 10%, transparent)`,
    ),
    '--_fg': buttonValue(
      [buttonTokens.disabledLabelColor, buttonTokens.labelColor],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
    ),
    '--_border': buttonValue([buttonTokens.disabledOutlineColor, buttonTokens.outlineColor], 'transparent'),
    '--_elevation': buttonValue([buttonTokens.elevation], 'none'),
    'cursor': 'default',
  },
  [`&:disabled.${buttonClasses.text}, &:disabled.${buttonClasses.outlined}, &[aria-disabled='true'].${buttonClasses.text}, &[aria-disabled='true'].${buttonClasses.outlined}` as const]:
    {
      '--_bg': buttonValue([buttonTokens.disabledContainerColor, buttonTokens.containerColor], 'transparent'),
    },
  [`&:disabled.${buttonClasses.outlined}, &[aria-disabled='true'].${buttonClasses.outlined}` as const]: {
    '--_border': buttonValue(
      [buttonTokens.disabledOutlineColor, buttonTokens.outlineColor],
      `color-mix(in srgb, ${color('onSurface')} 10%, transparent)`,
    ),
  },
  '@media (hover: hover)': {
    [`&.${buttonClasses.elevated}:hover:not(:disabled):not([aria-disabled='true'])` as const]: {
      '--_elevation': buttonValue(
        [buttonTokens.elevation],
        `0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 2px 6px color-mix(in srgb, ${color('shadow')} 15%, transparent)`,
      ),
    },
    "&:hover:not(:disabled):not([aria-disabled='true']):not(:focus-visible)::before": {
      opacity: 0.08,
    },
    "&:active:not(:has([data-md3-ripple-ink])):not(:disabled):not([aria-disabled='true'])::before": {
      opacity: 0.1,
    },
  },
  [`&.${buttonClasses.sizeExtraSmall}` as const]: {
    '--_height': buttonValue([buttonTokens.height], '32px'),
  },
  [`&.${buttonClasses.sizeMedium}` as const]: {
    '--_height': buttonValue([buttonTokens.height], '56px'),
    '--_padding': buttonValue([buttonTokens.paddingInline], '24px'),
    '--_icon': buttonValue([buttonTokens.iconSize], '24px'),
    '--_square': buttonValue([buttonTokens.squareShape], 'var(--md-sys-shape-corner-large, 16px)'),
    '--_pressed': buttonValue(
      [buttonTokens.pressedShape, buttonTokens.containerShape],
      'var(--md-sys-shape-corner-medium, 12px)',
    ),
    '--_font': buttonValue(
      [buttonTokens.labelFontFamily],
      'var(--md-sys-typescale-title-medium-font, Roboto, system-ui, sans-serif)',
    ),
    '--_font-size': buttonValue([buttonTokens.labelFontSize], 'var(--md-sys-typescale-title-medium-size, 1rem)'),
    '--_line': buttonValue([buttonTokens.labelLineHeight], 'var(--md-sys-typescale-title-medium-line-height, 1.5rem)'),
    '--_weight': buttonValue([buttonTokens.labelFontWeight], 'var(--md-sys-typescale-title-medium-weight, 500)'),
    '--_tracking': buttonValue(
      [buttonTokens.labelLetterSpacing],
      'var(--md-sys-typescale-title-medium-tracking, 0.0125rem)',
    ),
  },
  [`&.${buttonClasses.sizeLarge}` as const]: {
    '--_height': buttonValue([buttonTokens.height], '96px'),
    '--_padding': buttonValue([buttonTokens.paddingInline], '48px'),
    '--_icon': buttonValue([buttonTokens.iconSize], '32px'),
    '--_gap': buttonValue([buttonTokens.contentGap], '12px'),
    '--_outline-width': buttonValue([buttonTokens.outlineWidth], '2px'),
    '--_square': buttonValue([buttonTokens.squareShape], 'var(--md-sys-shape-corner-extra-large, 28px)'),
    '--_pressed': buttonValue(
      [buttonTokens.pressedShape, buttonTokens.containerShape],
      'var(--md-sys-shape-corner-large, 16px)',
    ),
    '--_font': buttonValue(
      [buttonTokens.labelFontFamily],
      'var(--md-sys-typescale-headline-small-font, Roboto, system-ui, sans-serif)',
    ),
    '--_font-size': buttonValue([buttonTokens.labelFontSize], 'var(--md-sys-typescale-headline-small-size, 1.5rem)'),
    '--_line': buttonValue([buttonTokens.labelLineHeight], 'var(--md-sys-typescale-headline-small-line-height, 2rem)'),
    '--_weight': buttonValue([buttonTokens.labelFontWeight], 'var(--md-sys-typescale-headline-small-weight, 400)'),
    '--_tracking': buttonValue(
      [buttonTokens.labelLetterSpacing],
      'var(--md-sys-typescale-headline-small-tracking, 0rem)',
    ),
  },
  [`&.${buttonClasses.sizeExtraLarge}` as const]: {
    '--_height': buttonValue([buttonTokens.height], '136px'),
    '--_padding': buttonValue([buttonTokens.paddingInline], '64px'),
    '--_icon': buttonValue([buttonTokens.iconSize], '40px'),
    '--_gap': buttonValue([buttonTokens.contentGap], '16px'),
    '--_outline-width': buttonValue([buttonTokens.outlineWidth], '3px'),
    '--_square': buttonValue([buttonTokens.squareShape], 'var(--md-sys-shape-corner-extra-large, 28px)'),
    '--_pressed': buttonValue(
      [buttonTokens.pressedShape, buttonTokens.containerShape],
      'var(--md-sys-shape-corner-large, 16px)',
    ),
    '--_font': buttonValue(
      [buttonTokens.labelFontFamily],
      'var(--md-sys-typescale-headline-large-font, Roboto, system-ui, sans-serif)',
    ),
    '--_font-size': buttonValue([buttonTokens.labelFontSize], 'var(--md-sys-typescale-headline-large-size, 2rem)'),
    '--_line': buttonValue(
      [buttonTokens.labelLineHeight],
      'var(--md-sys-typescale-headline-large-line-height, 2.5rem)',
    ),
    '--_weight': buttonValue([buttonTokens.labelFontWeight], 'var(--md-sys-typescale-headline-large-weight, 400)'),
    '--_tracking': buttonValue(
      [buttonTokens.labelLetterSpacing],
      'var(--md-sys-typescale-headline-large-tracking, 0rem)',
    ),
  },
  '@media (prefers-reduced-motion: reduce)': {
    '&, &::before': {
      transition: 'none',
    },
  },
  '@media (forced-colors: active)': {
    'borderColor': 'ButtonText',
    'backgroundColor': 'ButtonFace',
    'color': 'ButtonText',
    "&:disabled, &[aria-disabled='true']": {
      color: 'GrayText',
      borderColor: 'GrayText',
    },
    '&:focus-visible': {
      outlineColor: 'Highlight',
    },
    [`&.${buttonClasses.selected}:not(:disabled):not([aria-disabled='true'])` as const]: {
      // These paired system colors already honor the user's palette; UA text backplates can obscure nested labels.
      forcedColorAdjust: 'none',
      background: 'Highlight',
      color: 'HighlightText',
      boxShadow: 'none',
    },
  },
} satisfies StyleObject;

export const buttonRoot = css`
  ${buttonRootStyles}
`;

const buttonIconStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'flex': '0 0 auto',
  'inlineSize': 'var(--_icon)',
  'blockSize': 'var(--_icon)',
  'pointerEvents': 'none',
  '& > svg': {
    inlineSize: '100%',
    blockSize: '100%',
    fill: 'currentColor',
  },
} satisfies StyleObject;

export const buttonIcon = css`
  ${buttonIconStyles}
`;

const buttonLabelStyles = {
  position: 'relative',
  pointerEvents: 'none',
  overflowWrap: 'anywhere',
  textWrap: 'balance',
} satisfies StyleObject;

export const buttonLabel = css`
  ${buttonLabelStyles}
`;
