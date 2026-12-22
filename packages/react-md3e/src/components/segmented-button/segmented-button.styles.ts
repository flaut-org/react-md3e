import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, motion, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { buttonSegmentClasses } from './button-segment/button-segment.classes';
import { buttonSegmentTokens } from './button-segment/button-segment.tokens';
import { segmentedButtonClasses } from './segmented-button.classes';
import { segmentedButtonTokens } from './segmented-button.tokens';

const rootStyles = {
  ...nativeHidden,
  'display': 'inline-grid',
  'gridAutoFlow': 'column',
  'gridAutoColumns': `minmax(var(${segmentedButtonTokens.segmentMinInlineSize}, 48px), 1fr)`,
  'inlineSize': 'max-content',
  'maxInlineSize': '100%',
  'verticalAlign': 'middle',
  'isolation': 'isolate',
  [`&.${segmentedButtonClasses.fullWidth}` as const]: { display: 'grid', inlineSize: '100%' },
  [`& > .${buttonSegmentClasses.root}:first-of-type` as const]: {
    '--_start-border': 'var(--_outline-width)',
    'borderStartStartRadius': `var(${segmentedButtonTokens.containerShape}, var(--md-sys-shape-corner-full, 9999px))`,
    'borderEndStartRadius': `var(${segmentedButtonTokens.containerShape}, var(--md-sys-shape-corner-full, 9999px))`,
  },
  [`& > .${buttonSegmentClasses.root}:last-of-type` as const]: {
    borderStartEndRadius: `var(${segmentedButtonTokens.containerShape}, var(--md-sys-shape-corner-full, 9999px))`,
    borderEndEndRadius: `var(${segmentedButtonTokens.containerShape}, var(--md-sys-shape-corner-full, 9999px))`,
  },
  // The enabled neighbor keeps a contrasting shared divider beside a disabled segment.
  [`& > .${buttonSegmentClasses.root}:disabled:has(+ .${buttonSegmentClasses.root}:not(:disabled))` as const]: {
    '--_end-border': 'var(--_outline-color)',
  },
  '@media (forced-colors: active)': {
    [`& > .${buttonSegmentClasses.root}:disabled:has(+ .${buttonSegmentClasses.root}:not(:disabled))` as const]: {
      '--_end-border': 'ButtonText',
    },
  },
} satisfies StyleObject;

export const segmentedButtonRoot = css`
  ${rootStyles}
`;

const labelTypography = typography('labelLarge');

const segmentStyles = {
  ...nativeHidden,
  'fontFamily': `var(${buttonSegmentTokens.labelFontFamily}, ${labelTypography.fontFamily})`,
  'fontSize': `var(${buttonSegmentTokens.labelFontSize}, ${labelTypography.fontSize})`,
  'lineHeight': `var(${buttonSegmentTokens.labelLineHeight}, ${labelTypography.lineHeight})`,
  'fontWeight': `var(${buttonSegmentTokens.labelFontWeight}, ${labelTypography.fontWeight})`,
  'letterSpacing': `var(${buttonSegmentTokens.labelLetterSpacing}, ${labelTypography.letterSpacing})`,
  '--_outline-width': `var(${buttonSegmentTokens.outlineWidth}, var(${segmentedButtonTokens.outlineWidth}, 1px))`,
  '--_outline-color': `var(${buttonSegmentTokens.outlineColor}, var(${segmentedButtonTokens.outlineColor}, ${color('outline')}))`,
  '--_border': 'var(--_outline-color)',
  '--_bg': `var(${buttonSegmentTokens.containerColor}, transparent)`,
  '--_fg': `var(${buttonSegmentTokens.contentColor}, ${color('onSurface')})`,
  '--_icon-size': `var(${buttonSegmentTokens.iconSize}, 18px)`,
  '--_content-gap': `var(${buttonSegmentTokens.contentGap}, 8px)`,
  '--_label-offset': 'calc(-0.5 * (var(--_icon-size) + var(--_content-gap)))',
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'minInlineSize': `var(${buttonSegmentTokens.minInlineSize}, var(${segmentedButtonTokens.segmentMinInlineSize}, 48px))`,
  'minBlockSize': `var(${buttonSegmentTokens.minBlockSize}, 48px)`,
  'padding': '4px 0',
  'border': 0,
  'borderRadius': 0,
  'background': 'transparent',
  'color': 'var(--_fg)',
  'appearance': 'none',
  'cursor': 'pointer',
  'userSelect': 'none',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  'transition': `color ${motion('effects')}`,
  '&:dir(rtl)': { '--_label-offset': 'calc(0.5 * (var(--_icon-size) + var(--_content-gap)))' },
  "&[aria-checked='true']": {
    '--_bg': `var(${buttonSegmentTokens.selectedContainerColor}, var(${buttonSegmentTokens.containerColor}, ${color('secondaryContainer')}))`,
    '--_fg': `var(${buttonSegmentTokens.selectedContentColor}, var(${buttonSegmentTokens.contentColor}, ${color('onSecondaryContainer')}))`,
  },
  '&:focus-visible': { zIndex: 2, outline: 'none' },
  [`&:focus-visible > .${buttonSegmentClasses.container}` as const]: {
    outline: `var(${buttonSegmentTokens.focusIndicatorWidth}, 3px) solid var(${buttonSegmentTokens.focusIndicatorColor}, ${color('secondary')})`,
    outlineOffset: `var(${buttonSegmentTokens.focusIndicatorOffset}, 3px)`,
  },
  [`&:focus-visible:not(:disabled) > .${buttonSegmentClasses.container}::before` as const]: {
    opacity: `var(${buttonSegmentTokens.focusStateLayerOpacity}, 0.1)`,
  },
  [`&:active:not(:has([data-md3-ripple-ink])):not(:disabled):not(.${buttonSegmentClasses.readOnly}) > .${buttonSegmentClasses.container}::before` as const]:
    {
      opacity: `var(${buttonSegmentTokens.pressedStateLayerOpacity}, 0.1)`,
    },
  '@media (hover: hover)': {
    [`&:hover:not(:disabled):not(:focus-visible) > .${buttonSegmentClasses.container}::before` as const]: {
      opacity: `var(${buttonSegmentTokens.hoverStateLayerOpacity}, 0.08)`,
    },
    [`&:hover:active:not(:has([data-md3-ripple-ink])):not(:disabled):not(.${buttonSegmentClasses.readOnly}) > .${buttonSegmentClasses.container}::before` as const]:
      {
        opacity: `var(${buttonSegmentTokens.pressedStateLayerOpacity}, 0.1)`,
      },
  },
  '&:disabled': {
    '--_fg': `var(${buttonSegmentTokens.disabledContentColor}, var(${buttonSegmentTokens.contentColor}, color-mix(in srgb, ${color('onSurface')} 38%, transparent)))`,
    '--_border': `var(${buttonSegmentTokens.disabledOutlineColor}, var(${segmentedButtonTokens.disabledOutlineColor}, var(${buttonSegmentTokens.outlineColor}, var(${segmentedButtonTokens.outlineColor}, color-mix(in srgb, ${color('onSurface')} 12%, transparent)))))`,
    'cursor': 'default',
  },
  [`&.${buttonSegmentClasses.readOnly}` as const]: { cursor: 'default' },
  [`&:not(.${buttonSegmentClasses.leadingIcon}):not(.${buttonSegmentClasses.hideSelectionIndicator}):not([aria-checked='true']) .${buttonSegmentClasses.content}` as const]:
    {
      transform: 'translateX(var(--_label-offset))',
    },
  [`&[aria-checked='true'] .${buttonSegmentClasses.selectedIcon}` as const]: { opacity: 1, transform: 'scale(1)' },
  [`&[aria-checked='true']:not(.${buttonSegmentClasses.hideSelectionIndicator}).${buttonSegmentClasses.leadingIcon} .${buttonSegmentClasses.icon}` as const]:
    {
      opacity: 0,
      transform: 'scale(0.5)',
    },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    '--_fg': 'ButtonText',
    '--_border': 'ButtonText',
    'forcedColorAdjust': 'none',
    "&[aria-checked='true']": { '--_bg': 'Highlight', '--_fg': 'HighlightText' },
    '&:disabled': { '--_fg': 'GrayText', '--_border': 'GrayText' },
    [`&:focus-visible > .${buttonSegmentClasses.container}` as const]: { outlineColor: 'Highlight' },
  },
} satisfies StyleObject;

export const buttonSegmentRoot = css`
  ${segmentStyles}
`;

const containerStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'inlineSize': '100%',
  'minBlockSize': `var(${buttonSegmentTokens.containerMinBlockSize}, 40px)`,
  'paddingBlock': `var(${buttonSegmentTokens.containerPaddingBlock}, 9px)`,
  'paddingInline': `var(${buttonSegmentTokens.containerPaddingInline}, 12px)`,
  'border': 'var(--_outline-width) solid var(--_border)',
  'borderInlineStartWidth': 'var(--_start-border, 0px)',
  'borderInlineEndColor': 'var(--_end-border, var(--_border))',
  'borderRadius': 'inherit',
  'backgroundColor': 'var(--_bg)',
  'transition': `background-color ${motion('effects')}`,
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 'calc(-1 * var(--_outline-width))',
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  '@media (prefers-reduced-motion: reduce)': { '&, &::before': { transition: 'none' } },
} satisfies StyleObject;

export const buttonSegmentContainer = css`
  ${containerStyles}
`;

const contentStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'gap': 'var(--_content-gap)',
  'minInlineSize': 0,
  'maxInlineSize': '100%',
  'transform': 'translateX(0)',
  'pointerEvents': 'none',
  'transition': `transform ${motion('spatial')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const buttonSegmentContent = css`
  ${contentStyles}
`;

const iconStyles = {
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'flexShrink': 0,
  'inlineSize': 'var(--_icon-size)',
  'blockSize': 'var(--_icon-size)',
  'fontSize': 'var(--_icon-size)',
  'lineHeight': 1,
  'fill': 'currentColor',
  '& > svg': { display: 'block', inlineSize: '100%', blockSize: '100%' },
} satisfies StyleObject;

export const buttonSegmentIcon = css`
  ${iconStyles}
`;

const slotStyles = { ...iconStyles, position: 'relative' } satisfies StyleObject;

export const buttonSegmentIconSlot = css`
  ${slotStyles}
`;

const selectedIconStyles = {
  ...iconStyles,
  'position': 'absolute',
  'inset': 0,
  'opacity': 0,
  'transform': 'scale(0.5)',
  'transition': `opacity ${motion('effects')}, transform ${motion('spatial')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const buttonSegmentSelectedIcon = css`
  ${selectedIconStyles}
`;

const unselectedIconStyles = {
  ...iconStyles,
  'opacity': 1,
  'transform': 'scale(1)',
  'transition': `opacity ${motion('effects')}, transform ${motion('spatial')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const buttonSegmentUnselectedIcon = css`
  ${unselectedIconStyles}
`;

const labelStyles = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } satisfies StyleObject;

export const buttonSegmentLabel = css`
  ${labelStyles}
`;
