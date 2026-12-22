import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { switchClasses } from './switch.classes';
import { switchTokens } from './switch.tokens';

const interactionThumb = `var(${switchTokens.interactionThumbColor}, var(${switchTokens.thumbColor}, ${color('onSurfaceVariant')}))`;
const checkedInteractionThumb = `var(${switchTokens.checkedInteractionThumbColor}, var(${switchTokens.interactionThumbColor}, var(${switchTokens.checkedThumbColor}, var(${switchTokens.thumbColor}, ${color('primaryContainer')}))))`;

const rootStyles = {
  ...nativeHidden,
  '--_switch-track': `var(${switchTokens.trackColor}, ${color('surfaceContainerHighest')})`,
  '--_switch-outline': `var(${switchTokens.trackOutlineColor}, ${color('outline')})`,
  '--_switch-handle': `var(${switchTokens.thumbColor}, ${color('outline')})`,
  '--_switch-icon': `var(${switchTokens.iconColor}, ${color('surfaceContainerHighest')})`,
  '--_switch-state': `var(${switchTokens.stateLayerColor}, ${color('onSurface')})`,
  '--_switch-offset': '0px',
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'verticalAlign': 'middle',
  'flexShrink': 0,
  'inlineSize': 52,
  'blockSize': 48,
  'padding': 0,
  'margin': 0,
  'border': 0,
  'outline': 'none',
  'backgroundColor': 'transparent',
  'color': 'var(--_switch-state)',
  'cursor': 'pointer',
  'touchAction': 'pan-y',
  'userSelect': 'none',
  'WebkitTapHighlightColor': 'transparent',
  '&[data-checked]': {
    '--_switch-track': `var(${switchTokens.checkedTrackColor}, var(${switchTokens.trackColor}, ${color('primary')}))`,
    '--_switch-outline': `var(${switchTokens.checkedTrackOutlineColor}, var(${switchTokens.trackOutlineColor}, transparent))`,
    '--_switch-handle': `var(${switchTokens.checkedThumbColor}, var(${switchTokens.thumbColor}, ${color('onPrimary')}))`,
    '--_switch-icon': `var(${switchTokens.checkedIconColor}, var(${switchTokens.iconColor}, ${color('onPrimaryContainer')}))`,
    '--_switch-state': `var(${switchTokens.checkedStateLayerColor}, var(${switchTokens.stateLayerColor}, ${color('primary')}))`,
    '--_switch-offset': '20px',
  },
  '&:focus-visible:not([data-disabled]), &:active:not([data-disabled], [data-readonly])': {
    '--_switch-handle': interactionThumb,
    '&[data-checked]': { '--_switch-handle': checkedInteractionThumb },
  },
  [`&:focus-visible > .${switchClasses.switchBase}` as const]: {
    outline: `var(${switchTokens.focusOutlineWidth}, 3px) solid var(${switchTokens.focusOutlineColor}, ${color('secondary')})`,
    outlineOffset: `var(${switchTokens.focusOutlineOffset}, 2px)`,
  },
  // Ink presence belongs to the shared ripple controller; own structural parts use semantic classes.
  [`&:focus-visible > .${switchClasses.switchBase}::before, &:active:not(:has([data-md3-ripple-ink])):not([data-disabled], [data-readonly]) > .${switchClasses.switchBase}::before, &[data-dragging]:not(:has([data-md3-ripple-ink])) > .${switchClasses.switchBase}::before` as const]:
    { opacity: `var(${switchTokens.stateLayerOpacity}, 0.1)` },
  [`&:active:not([data-disabled], [data-readonly]) .${switchClasses.thumb}, &[data-dragging] .${switchClasses.thumb}` as const]:
    { inlineSize: 28, blockSize: 28 },
  '@media (hover: hover) and (forced-colors: none)': {
    '&:hover:not([data-disabled], [data-readonly], :focus-visible, :active)': {
      '--_switch-handle': interactionThumb,
      '&[data-checked]': { '--_switch-handle': checkedInteractionThumb },
      [`& > .${switchClasses.switchBase}::before` as const]: {
        opacity: `var(${switchTokens.stateLayerOpacity}, 0.08)`,
      },
    },
  },
  '&[data-dragging]': {
    '--_switch-handle': interactionThumb,
    '&[data-checked]': { '--_switch-handle': checkedInteractionThumb },
    [`& > .${switchClasses.switchBase}` as const]: { transition: 'none' },
  },
  '&[data-disabled], &[data-readonly]': { cursor: 'default' },
  '&[data-disabled]': {
    '--_switch-track': `var(${switchTokens.disabledTrackColor}, var(${switchTokens.trackColor}, color-mix(in srgb, ${color('surfaceContainerHighest')} 12%, transparent)))`,
    '--_switch-outline': `var(${switchTokens.disabledTrackOutlineColor}, var(${switchTokens.trackOutlineColor}, color-mix(in srgb, ${color('onSurface')} 12%, transparent)))`,
    '--_switch-handle': `var(${switchTokens.disabledThumbColor}, var(${switchTokens.thumbColor}, color-mix(in srgb, ${color('onSurface')} 38%, transparent)))`,
    '--_switch-icon': `var(${switchTokens.disabledIconColor}, var(${switchTokens.iconColor}, color-mix(in srgb, ${color('surfaceContainerHighest')} 38%, transparent)))`,
    '&[data-checked]': {
      '--_switch-track': `var(${switchTokens.disabledCheckedTrackColor}, var(${switchTokens.disabledTrackColor}, var(${switchTokens.trackColor}, color-mix(in srgb, ${color('onSurface')} 12%, transparent))))`,
      '--_switch-outline': `var(${switchTokens.disabledCheckedTrackOutlineColor}, var(${switchTokens.disabledTrackOutlineColor}, var(${switchTokens.trackOutlineColor}, transparent)))`,
      '--_switch-handle': `var(${switchTokens.disabledCheckedThumbColor}, var(${switchTokens.disabledThumbColor}, var(${switchTokens.thumbColor}, ${color('surface')})))`,
      '--_switch-icon': `var(${switchTokens.disabledCheckedIconColor}, var(${switchTokens.disabledIconColor}, var(${switchTokens.iconColor}, color-mix(in srgb, ${color('onSurface')} 38%, transparent))))`,
    },
  },
  '@media (forced-colors: active)': {
    '--_switch-track': 'Canvas',
    '--_switch-outline': 'ButtonText',
    '--_switch-handle': 'ButtonText',
    '--_switch-icon': 'Canvas',
    'forcedColorAdjust': 'none',
    [`&:focus-visible > .${switchClasses.switchBase}` as const]: { outlineColor: 'Highlight' },
    '&[data-checked]': {
      '--_switch-track': 'Highlight',
      '--_switch-outline': 'Highlight',
      '--_switch-handle': 'HighlightText',
      '--_switch-icon': 'Highlight',
    },
    '&[data-disabled]': {
      '--_switch-track': 'Canvas',
      '--_switch-outline': 'GrayText',
      '--_switch-handle': 'GrayText',
      '--_switch-icon': 'Canvas',
      '&[data-checked]': {
        '--_switch-track': 'GrayText',
        '--_switch-outline': 'GrayText',
        '--_switch-handle': 'Canvas',
        '--_switch-icon': 'GrayText',
      },
    },
    '&:focus-visible:not([data-disabled]), &:active:not([data-disabled], [data-readonly]), &[data-dragging]': {
      '--_switch-handle': 'ButtonText',
      '&[data-checked]': { '--_switch-handle': 'HighlightText' },
    },
  },
} satisfies StyleObject;

export const switchRoot = css`
  ${rootStyles}
`;

const trackStyles = {
  'position': 'absolute',
  'insetInline': 0,
  'insetBlockStart': 8,
  'blockSize': 32,
  'boxSizing': 'border-box',
  'border': `var(${switchTokens.trackOutlineWidth}, 2px) solid var(--_switch-outline)`,
  'borderRadius': `var(${switchTokens.trackBorderRadius}, var(--md-sys-shape-corner-full, 9999px))`,
  'backgroundColor': 'var(--_switch-track)',
  'pointerEvents': 'none',
  'transition': `background-color ${motion('effects')}, border-color ${motion('effects')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const switchTrack = css`
  ${trackStyles}
`;

const handlePositionStyles = {
  'position': 'absolute',
  'insetInlineStart': 'calc(-4px + var(--_switch-drag-offset, var(--_switch-offset)))',
  'insetBlockStart': 4,
  'inlineSize': 40,
  'blockSize': 40,
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'borderRadius': '50%',
  'pointerEvents': 'none',
  'transition': `inset-inline-start ${motion('spatial')}`,
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    transition: `opacity ${motion('effects')}`,
  },
  '@media (prefers-reduced-motion: reduce)': { '&, &::before': { transition: 'none' } },
  '@media (forced-colors: active)': { '&::before': { display: 'none' } },
} satisfies StyleObject;

export const switchHandlePosition = css`
  ${handlePositionStyles}
`;

const handleStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'inlineSize': 16,
  'blockSize': 16,
  'borderRadius': `var(${switchTokens.thumbBorderRadius}, var(--md-sys-shape-corner-full, 9999px))`,
  'backgroundColor': 'var(--_switch-handle)',
  'color': 'var(--_switch-icon)',
  'transition': `inline-size ${motion('spatial')}, block-size ${motion('spatial')}, background-color ${motion('effects')}, color ${motion('effects')}`,
  "&[data-checked], &[data-has-icon='true']": { inlineSize: 24, blockSize: 24 },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const switchHandle = css`
  ${handleStyles}
`;

const rippleStyles = { inset: 0, borderRadius: '50%' } satisfies StyleObject;

export const switchRipple = css`
  ${rippleStyles}
`;

const iconStyles = {
  'display': 'inline-flex',
  'inlineSize': `var(${switchTokens.iconSize}, 16px)`,
  'blockSize': `var(${switchTokens.iconSize}, 16px)`,
  'fontSize': `var(${switchTokens.iconSize}, 16px)`,
  'lineHeight': 1,
  'fill': 'currentColor',
  '& > svg': { display: 'block', inlineSize: '100%', blockSize: '100%' },
} satisfies StyleObject;

export const switchIcon = css`
  ${iconStyles}
`;
