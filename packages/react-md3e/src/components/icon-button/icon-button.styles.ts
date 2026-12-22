import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { componentValue } from '../../styles/component-value';
import { color, motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { iconButtonClasses } from './icon-button.classes';
import { iconButtonTokens } from './icon-button.tokens';

// Only actual AppBar/Toolbar/Snackbar defaults need a private fallback channel.
const contextualColors: ReadonlySet<string> = new Set([
  iconButtonTokens.iconColor,
  iconButtonTokens.standardColor,
  iconButtonTokens.standardSelectedColor,
  iconButtonTokens.tonalContainerColor,
  iconButtonTokens.tonalColor,
  iconButtonTokens.tonalSelectedContainerColor,
  iconButtonTokens.tonalSelectedColor,
  iconButtonTokens.filledUnselectedContainerColor,
  iconButtonTokens.filledUnselectedColor,
]);

function iconButtonValue(names: readonly `--md-comp-${string}`[], fallback: string): string {
  return componentValue(
    names,
    fallback,
    names.filter((name) => contextualColors.has(name)),
  );
}

const rootStyles = {
  ...nativeHidden,
  '--_height': '40px',
  '--_icon': '24px',
  '--_narrow-padding': '4px',
  '--_default-padding': '8px',
  '--_wide-padding': '14px',
  '--_padding': `var(${iconButtonTokens.defaultPaddingInline}, var(${iconButtonTokens.paddingInline}, var(--_default-padding)))`,
  '--_width': `var(${iconButtonTokens.width}, calc(var(${iconButtonTokens.iconSize}, var(--_icon)) + var(--_padding) * 2))`,
  '--_square': 'var(--md-sys-shape-corner-medium, 12px)',
  '--_pressed': 'var(--md-sys-shape-corner-small, 8px)',
  '--_radius': `var(${iconButtonTokens.borderRadius}, min(var(--md-sys-shape-corner-full, 9999px), calc(min(var(${iconButtonTokens.height}, var(--_height)), var(--_width)) / 2)))`,
  '--_outline-width': '1px',
  '--_border': iconButtonValue([iconButtonTokens.outlineColor], 'transparent'),
  '--_bg': iconButtonValue([iconButtonTokens.containerColor], color('primary')),
  '--_fg': iconButtonValue([iconButtonTokens.iconColor], color('onPrimary')),
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'flexShrink': 0,
  'verticalAlign': 'middle',
  'inlineSize': 'max(48px, var(--_width))',
  'blockSize': `max(48px, var(${iconButtonTokens.height}, var(--_height)))`,
  'padding': 0,
  'border': 0,
  'background': 'transparent',
  'color': 'var(--_fg)',
  'appearance': 'none',
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  [`&.${iconButtonClasses.widthNarrow}` as const]: {
    '--_padding': `var(${iconButtonTokens.narrowPaddingInline}, var(${iconButtonTokens.paddingInline}, var(--_narrow-padding)))`,
  },
  [`&.${iconButtonClasses.widthWide}` as const]: {
    '--_padding': `var(${iconButtonTokens.widePaddingInline}, var(${iconButtonTokens.paddingInline}, var(--_wide-padding)))`,
  },
  [`&.${iconButtonClasses.square}, &.${iconButtonClasses.round}.${iconButtonClasses.selected}` as const]: {
    '--_radius': `var(${iconButtonTokens.squareBorderRadius}, var(${iconButtonTokens.borderRadius}, var(--_square)))`,
  },
  [`&.${iconButtonClasses.square}.${iconButtonClasses.selected}` as const]: {
    '--_radius': `var(${iconButtonTokens.borderRadius}, min(var(--md-sys-shape-corner-full, 9999px), calc(min(var(${iconButtonTokens.height}, var(--_height)), var(--_width)) / 2)))`,
  },
  [`&.${iconButtonClasses.tonal}` as const]: {
    '--_bg': iconButtonValue(
      [iconButtonTokens.tonalContainerColor, iconButtonTokens.containerColor],
      color('secondaryContainer'),
    ),
    '--_fg': iconButtonValue([iconButtonTokens.tonalColor, iconButtonTokens.iconColor], color('onSecondaryContainer')),
  },
  [`&.${iconButtonClasses.outlined}` as const]: {
    '--_bg': iconButtonValue([iconButtonTokens.containerColor], 'transparent'),
    '--_fg': iconButtonValue([iconButtonTokens.iconColor], color('onSurfaceVariant')),
    '--_border': iconButtonValue([iconButtonTokens.outlineColor], color('outlineVariant')),
  },
  [`&.${iconButtonClasses.standard}` as const]: {
    '--_bg': iconButtonValue([iconButtonTokens.containerColor], 'transparent'),
    '--_fg': iconButtonValue([iconButtonTokens.standardColor, iconButtonTokens.iconColor], color('onSurfaceVariant')),
  },
  // Keep toggle color predicates at the variant rule's weight so later disabled colors win.
  [`&.${iconButtonClasses.filled}:where(.${iconButtonClasses.unselected})` as const]: {
    '--_bg': iconButtonValue(
      [iconButtonTokens.filledUnselectedContainerColor, iconButtonTokens.containerColor],
      color('surfaceContainer'),
    ),
    '--_fg': iconButtonValue(
      [iconButtonTokens.filledUnselectedColor, iconButtonTokens.iconColor],
      color('onSurfaceVariant'),
    ),
  },
  [`&.${iconButtonClasses.selected}` as const]: {
    '--_border': iconButtonValue([iconButtonTokens.selectedOutlineColor, iconButtonTokens.outlineColor], 'transparent'),
  },
  [`&.${iconButtonClasses.filled}:where(.${iconButtonClasses.selected})` as const]: {
    '--_bg': iconButtonValue(
      [iconButtonTokens.selectedContainerColor, iconButtonTokens.containerColor],
      color('primary'),
    ),
    '--_fg': iconButtonValue([iconButtonTokens.selectedIconColor, iconButtonTokens.iconColor], color('onPrimary')),
  },
  [`&.${iconButtonClasses.tonal}:where(.${iconButtonClasses.selected})` as const]: {
    '--_bg': iconButtonValue(
      [
        iconButtonTokens.tonalSelectedContainerColor,
        iconButtonTokens.selectedContainerColor,
        iconButtonTokens.containerColor,
      ],
      color('secondary'),
    ),
    '--_fg': iconButtonValue(
      [iconButtonTokens.tonalSelectedColor, iconButtonTokens.selectedIconColor, iconButtonTokens.iconColor],
      color('onSecondary'),
    ),
  },
  [`&.${iconButtonClasses.outlined}:where(.${iconButtonClasses.selected})` as const]: {
    '--_bg': iconButtonValue(
      [iconButtonTokens.selectedContainerColor, iconButtonTokens.containerColor],
      color('inverseSurface'),
    ),
    '--_fg': iconButtonValue(
      [iconButtonTokens.selectedIconColor, iconButtonTokens.iconColor],
      color('inverseOnSurface'),
    ),
    '--_border': iconButtonValue([iconButtonTokens.selectedOutlineColor, iconButtonTokens.outlineColor], 'transparent'),
  },
  [`&.${iconButtonClasses.standard}:where(.${iconButtonClasses.selected})` as const]: {
    '--_bg': iconButtonValue([iconButtonTokens.selectedContainerColor, iconButtonTokens.containerColor], 'transparent'),
    '--_fg': iconButtonValue(
      [iconButtonTokens.standardSelectedColor, iconButtonTokens.selectedIconColor, iconButtonTokens.iconColor],
      color('primary'),
    ),
  },
  [`&:active:not(.${iconButtonClasses.disabled})` as const]: {
    '--_radius': `var(${iconButtonTokens.pressedBorderRadius}, var(${iconButtonTokens.borderRadius}, var(--_pressed)))`,
  },
  '&:focus-visible': { outline: 'none' },
  [`&:focus-visible > .${iconButtonClasses.container}` as const]: {
    outline: `var(${iconButtonTokens.focusRingWidth}, 3px) solid var(${iconButtonTokens.focusRingColor}, ${color('secondary')})`,
    outlineOffset: `var(${iconButtonTokens.focusRingOffset}, 3px)`,
  },
  [`&:focus-visible > .${iconButtonClasses.container}::before, &:active:not(:has([data-md3-ripple-ink])):not(.${iconButtonClasses.disabled}) > .${iconButtonClasses.container}::before` as const]:
    {
      opacity: 0.1,
    },
  '@media (hover: hover)': {
    [`&:hover:not(.${iconButtonClasses.disabled}):not(:focus-visible) > .${iconButtonClasses.container}::before` as const]:
      { opacity: 0.08 },
    [`&:hover:active:not(:has([data-md3-ripple-ink])):not(.${iconButtonClasses.disabled}) > .${iconButtonClasses.container}::before` as const]:
      { opacity: 0.1 },
  },
  [`&.${iconButtonClasses.disabled}` as const]: {
    '--_bg': iconButtonValue(
      [iconButtonTokens.disabledContainerColor, iconButtonTokens.containerColor],
      `color-mix(in srgb, ${color('onSurface')} 10%, transparent)`,
    ),
    '--_fg': iconButtonValue(
      [iconButtonTokens.disabledIconColor, iconButtonTokens.iconColor],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
    ),
    '--_border': iconButtonValue([iconButtonTokens.disabledOutlineColor, iconButtonTokens.outlineColor], 'transparent'),
    'cursor': 'default',
  },
  [`&.${iconButtonClasses.disabled}.${iconButtonClasses.standard}, &.${iconButtonClasses.disabled}.${iconButtonClasses.outlined}` as const]:
    {
      '--_bg': iconButtonValue(
        [iconButtonTokens.disabledContainerColor, iconButtonTokens.containerColor],
        'transparent',
      ),
    },
  [`&.${iconButtonClasses.disabled}.${iconButtonClasses.outlined}` as const]: {
    '--_border': iconButtonValue(
      [iconButtonTokens.disabledOutlineColor, iconButtonTokens.outlineColor],
      color('outlineVariant'),
    ),
  },
  [`&.${iconButtonClasses.disabled}.${iconButtonClasses.outlined}.${iconButtonClasses.selected}` as const]: {
    '--_bg': iconButtonValue(
      [iconButtonTokens.disabledContainerColor, iconButtonTokens.containerColor],
      `color-mix(in srgb, ${color('onSurface')} 10%, transparent)`,
    ),
    '--_border': iconButtonValue([iconButtonTokens.disabledOutlineColor, iconButtonTokens.outlineColor], 'transparent'),
  },
  [`&.${iconButtonClasses.sizeExtraSmall}` as const]: {
    '--_height': '32px',
    '--_icon': '20px',
    '--_narrow-padding': '4px',
    '--_default-padding': '6px',
    '--_wide-padding': '10px',
  },
  [`&.${iconButtonClasses.sizeMedium}` as const]: {
    '--_height': '56px',
    '--_narrow-padding': '12px',
    '--_default-padding': '16px',
    '--_wide-padding': '24px',
    '--_square': 'var(--md-sys-shape-corner-large, 16px)',
    '--_pressed': 'var(--md-sys-shape-corner-medium, 12px)',
  },
  [`&.${iconButtonClasses.sizeLarge}` as const]: {
    '--_height': '96px',
    '--_icon': '32px',
    '--_narrow-padding': '16px',
    '--_default-padding': '32px',
    '--_wide-padding': '48px',
    '--_outline-width': '2px',
    '--_square': 'var(--md-sys-shape-corner-extra-large, 28px)',
    '--_pressed': 'var(--md-sys-shape-corner-large, 16px)',
  },
  [`&.${iconButtonClasses.sizeExtraLarge}` as const]: {
    '--_height': '136px',
    '--_icon': '40px',
    '--_narrow-padding': '32px',
    '--_default-padding': '48px',
    '--_wide-padding': '72px',
    '--_outline-width': '3px',
    '--_square': 'var(--md-sys-shape-corner-extra-large, 28px)',
    '--_pressed': 'var(--md-sys-shape-corner-large, 16px)',
  },
  '@media (forced-colors: active)': {
    '--_border': 'ButtonText',
    [`&.${iconButtonClasses.disabled}` as const]: { '--_fg': 'GrayText', '--_border': 'GrayText' },
    [`&.${iconButtonClasses.selected}:not(.${iconButtonClasses.disabled})` as const]: {
      '--_bg': 'Highlight',
      '--_fg': 'HighlightText',
    },
    [`&:focus-visible > .${iconButtonClasses.container}` as const]: { outlineColor: 'Highlight' },
  },
} satisfies StyleObject;

export const iconButtonRoot = css`
  ${rootStyles}
`;

const containerStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'inlineSize': 'var(--_width)',
  'blockSize': `var(${iconButtonTokens.height}, var(--_height))`,
  'flexShrink': 0,
  'border': `var(${iconButtonTokens.outlineWidth}, var(--_outline-width)) solid var(--_border)`,
  'borderRadius': 'var(--_radius)',
  'backgroundColor': 'var(--_bg)',
  'transition': `border-radius ${motion('spatial')}`,
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: `calc(-1 * var(${iconButtonTokens.outlineWidth}, var(--_outline-width)))`,
    borderRadius: 'inherit',
    background: 'currentColor',
    opacity: 0,
    transition: `opacity ${motion('effects')}`,
    pointerEvents: 'none',
  },
  '@media (prefers-reduced-motion: reduce)': { '&, &::before': { transition: 'none' } },
} satisfies StyleObject;

export const iconButtonContainer = css`
  ${containerStyles}
`;

const iconStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'inlineSize': `var(${iconButtonTokens.iconSize}, var(--_icon))`,
  'blockSize': `var(${iconButtonTokens.iconSize}, var(--_icon))`,
  'fontSize': `var(${iconButtonTokens.iconSize}, var(--_icon))`,
  'lineHeight': 1,
  'fill': 'currentColor',
  'pointerEvents': 'none',
  '& > svg': { display: 'block', inlineSize: '100%', blockSize: '100%' },
} satisfies StyleObject;

export const iconButtonIcon = css`
  ${iconStyles}
`;
