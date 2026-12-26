import { css } from '@linaria/core';
import { boundedEasing, builtInMotion, conditionalMotion } from '../../styles/bounded-motion';
import { componentValue } from '../../styles/component-value';
import { color, motion, motionDuration, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { sliderClasses } from './slider.classes';
import { sliderTokens } from './slider.tokens';

const rootStyles = {
  '--_track-size': componentValue([sliderTokens.trackSize], '16px'),
  '--_handle-size': componentValue([sliderTokens.handleSize], '44px'),
  '--_track-radius': componentValue([sliderTokens.trackShape], 'var(--md-sys-shape-corner-small, 8px)'),
  '--_target-size': componentValue([sliderTokens.targetSize], '48px'),
  '--_handle-thickness': componentValue([sliderTokens.handleThickness], '4px'),
  '--_active-handle-thickness': componentValue([sliderTokens.activeHandleThickness], '2px'),
  '--_mark-size': componentValue([sliderTokens.markSize], '4px'),
  '--_label-gap': componentValue([sliderTokens.labelGap], '8px'),
  '--_value-label-offset': componentValue([sliderTokens.valueLabelOffset], '12px'),
  '--_icon-size': '24px',
  '--_gap': `calc(${componentValue([sliderTokens.handleGap], '6px')} + var(--_handle-thickness) / 2)`,
  '--_value-origin': '50% calc(100% + 6px)',
  '--_active': componentValue([sliderTokens.activeColor], color('primary')),
  '--_handle': componentValue([sliderTokens.handleColor, sliderTokens.activeColor], color('primary')),
  '--_inactive': componentValue([sliderTokens.inactiveColor], color('secondaryContainer')),
  '--_active-stop': componentValue([sliderTokens.activeMarkColor], color('onPrimary')),
  '--_inactive-stop': componentValue([sliderTokens.inactiveMarkColor], color('onSecondaryContainer')),
  'display': 'inline-flex',
  'flexDirection': 'column',
  'boxSizing': 'border-box',
  'inlineSize': '100%',
  'minInlineSize': 120,
  'paddingInline': 'calc(var(--_target-size) / 2)',
  'verticalAlign': 'middle',
  'touchAction': 'pan-y',
  'WebkitTapHighlightColor': 'transparent',
  [`&.${sliderClasses.sizeSmall}` as const]: { '--_track-size': componentValue([sliderTokens.trackSize], '24px') },
  [`&.${sliderClasses.sizeMedium}` as const]: {
    '--_track-size': componentValue([sliderTokens.trackSize], '40px'),
    '--_handle-size': componentValue([sliderTokens.handleSize], '52px'),
    '--_track-radius': componentValue([sliderTokens.trackShape], 'var(--md-sys-shape-corner-medium, 12px)'),
  },
  [`&.${sliderClasses.sizeLarge}` as const]: {
    '--_track-size': componentValue([sliderTokens.trackSize], '56px'),
    '--_handle-size': componentValue([sliderTokens.handleSize], '68px'),
    '--_track-radius': componentValue([sliderTokens.trackShape], 'var(--md-sys-shape-corner-large, 16px)'),
  },
  [`&.${sliderClasses.sizeExtraLarge}` as const]: {
    '--_track-size': componentValue([sliderTokens.trackSize], '96px'),
    '--_handle-size': componentValue([sliderTokens.handleSize], '108px'),
    '--_track-radius': componentValue([sliderTokens.trackShape], 'var(--md-sys-shape-corner-extra-large, 28px)'),
    '--_icon-size': '32px',
  },
  [`&.${sliderClasses.vertical}` as const]: {
    '--_value-origin': '-6px 50%',
    'inlineSize': 'max(var(--_target-size), var(--_handle-size))',
    'minInlineSize': 0,
    'blockSize': 240,
    'minBlockSize': 120,
    'paddingInline': 0,
    'paddingBlock': 'calc(var(--_target-size) / 2)',
    'touchAction': 'pan-x',
  },
  [`&.${sliderClasses.vertical}.${sliderClasses.rtl}` as const]: {
    '--_value-origin': 'calc(100% + 6px) 50%',
  },
  [`&.${sliderClasses.disabled}` as const]: {
    '--_active': componentValue(
      [sliderTokens.disabledActiveColor, sliderTokens.activeColor],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
    ),
    '--_handle': componentValue(
      [
        sliderTokens.disabledHandleColor,
        sliderTokens.disabledActiveColor,
        sliderTokens.handleColor,
        sliderTokens.activeColor,
      ],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
    ),
    '--_inactive': componentValue(
      [sliderTokens.disabledInactiveColor, sliderTokens.inactiveColor],
      `color-mix(in srgb, ${color('onSurface')} 12%, transparent)`,
    ),
    '--_active-stop': componentValue(
      [sliderTokens.disabledActiveMarkColor, sliderTokens.activeMarkColor],
      color('inverseOnSurface'),
    ),
    '--_inactive-stop': componentValue(
      [sliderTokens.disabledInactiveMarkColor, sliderTokens.inactiveMarkColor],
      color('onSurface'),
    ),
  },
  [`&.${sliderClasses.marked}.${sliderClasses.horizontal}` as const]: { paddingBlockEnd: 24 },
  [`&.${sliderClasses.marked}.${sliderClasses.vertical}` as const]: { marginInlineEnd: 48 },
  '&[hidden]': { display: 'none' },
  '@media (forced-colors: active)': {
    '--_active': 'Highlight',
    '--_handle': 'Highlight',
    '--_inactive': 'Canvas',
    '--_active-stop': 'HighlightText',
    '--_inactive-stop': 'ButtonText',
    'forcedColorAdjust': 'none',
    [`&.${sliderClasses.disabled}` as const]: {
      '--_active': 'GrayText',
      '--_handle': 'GrayText',
      '--_active-stop': 'Canvas',
      '--_inactive-stop': 'GrayText',
    },
  },
} satisfies StyleObject;

export const sliderRoot = css`
  ${rootStyles}
`;

const defaultValueLabelTypography = typography('labelLarge');
const valueLabelTypography = {
  fontFamily: componentValue([sliderTokens.valueLabelFontFamily], defaultValueLabelTypography.fontFamily),
  fontSize: componentValue([sliderTokens.valueLabelFontSize], defaultValueLabelTypography.fontSize),
  lineHeight: componentValue([sliderTokens.valueLabelLineHeight], defaultValueLabelTypography.lineHeight),
  fontWeight: componentValue([sliderTokens.valueLabelFontWeight], defaultValueLabelTypography.fontWeight),
  letterSpacing: componentValue([sliderTokens.valueLabelLetterSpacing], defaultValueLabelTypography.letterSpacing),
};
const valueLabelMinBlockSize = componentValue([sliderTokens.valueLabelMinBlockSize], '44px');
const valueLabelPaddingBlock = componentValue([sliderTokens.valueLabelPaddingBlock], '8px');
const valueLabelBlockSize = `max(${valueLabelMinBlockSize}, calc(${valueLabelTypography.lineHeight} + ${valueLabelPaddingBlock} * 2))`;

const labelStyles = {
  ...typography('labelLarge'),
  'color': componentValue([sliderTokens.labelColor], color('onSurface')),
  'marginBlockEnd': 'var(--_label-gap)',
  // Reserve the full value-pill envelope before focus so automatic feedback never covers its own label.
  [`&:is(.${sliderClasses.root}.${sliderClasses.horizontal} > .${sliderClasses.label}):has(+ .${sliderClasses.control} .${sliderClasses.valueLabel})` as const]:
    {
      marginBlockEnd: `calc(${valueLabelBlockSize} + var(--_value-label-offset) + var(--_label-gap) + (var(--_handle-size) - max(var(--_target-size), var(--_handle-size))) / 2)`,
    },
  '@media (forced-colors: active)': { color: 'CanvasText' },
} satisfies StyleObject;

export const sliderLabel = css`
  ${labelStyles}
`;

const controlStyles = {
  'position': 'relative',
  'inlineSize': '100%',
  'minBlockSize': 'max(var(--_target-size), var(--_handle-size))',
  'cursor': 'pointer',
  'userSelect': 'none',
  'touchAction': 'pan-y',
  '&[data-orientation="vertical"]': {
    inlineSize: '100%',
    blockSize: '100%',
    minBlockSize: 0,
    flex: '1 1 0',
    touchAction: 'pan-x',
  },
  '&[data-disabled]': { cursor: 'default' },
} satisfies StyleObject;

export const sliderControl = css`
  ${controlStyles}
`;

const trackStyles = {
  position: 'absolute',
  zIndex: 0,
  inset: 0,
  margin: 'auto',
  inlineSize: '100%',
  blockSize: 'var(--_track-size)',
  pointerEvents: 'none',
  [`&:is(.${sliderClasses.vertical} .${sliderClasses.trackContainer})` as const]: {
    inlineSize: 'var(--_track-size)',
    blockSize: '100%',
  },
} satisfies StyleObject;

export const sliderTrack = css`
  ${trackStyles}
`;

const segmentStyles = {
  'position': 'absolute',
  'insetInlineStart': 'calc(var(--_from) + var(--_gap-start))',
  'inlineSize': 'max(0px, calc(var(--_to) - var(--_from) - var(--_gap-start) - var(--_gap-end)))',
  'blockSize': '100%',
  'borderStartStartRadius': 'var(--_start-radius)',
  'borderEndStartRadius': 'var(--_start-radius)',
  'borderStartEndRadius': 'var(--_end-radius)',
  'borderEndEndRadius': 'var(--_end-radius)',
  'backgroundColor': 'var(--_inactive)',
  'boxSizing': 'border-box',
  'transition': `background-color ${motion('effects')}`,
  "&[data-active='true']": {
    zIndex: 1,
    backgroundColor: 'var(--_active)',
    containerType: 'size',
    containerName: 'md3-slider-active',
  },
  [`&:is(.${sliderClasses.vertical} :is(.${sliderClasses.rail}, .${sliderClasses.track}))` as const]: {
    insetInlineStart: 0,
    insetBlockEnd: 'calc(var(--_from) + var(--_gap-start))',
    inlineSize: '100%',
    blockSize: 'max(0px, calc(var(--_to) - var(--_from) - var(--_gap-start) - var(--_gap-end)))',
    borderStartStartRadius: 'var(--_end-radius)',
    borderStartEndRadius: 'var(--_end-radius)',
    borderEndStartRadius: 'var(--_start-radius)',
    borderEndEndRadius: 'var(--_start-radius)',
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': { outline: '1px solid var(--_inactive-stop)', outlineOffset: -1 },
} satisfies StyleObject;

export const sliderTrackSegment = css`
  ${segmentStyles}
`;

const stopsStyles = {
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  borderRadius: 'inherit',
} satisfies StyleObject;

export const sliderStops = css`
  ${stopsStyles}
`;

const stopStyles = {
  '--_stop-offset': 'calc(var(--_mark-fraction) * (100% + var(--_gap-start) + var(--_gap-end)) - var(--_gap-start))',
  'position': 'absolute',
  'insetInlineStart': 'var(--_stop-offset)',
  'insetBlockStart': '50%',
  'marginInlineStart': 'calc(var(--_mark-size) / -2)',
  'translate': '0 -50%',
  'inlineSize': 'var(--_mark-size)',
  'blockSize': 'var(--_mark-size)',
  'borderRadius': '50%',
  'backgroundColor': 'var(--_inactive-stop)',
  "&[data-active='true']": { backgroundColor: 'var(--_active-stop)' },
  "&[data-at-start='true']": { '--_stop-offset': 'calc(8px - var(--_gap-start))' },
  "&[data-at-end='true']": { '--_stop-offset': 'calc(100% + var(--_gap-end) - 8px)' },
  "&[data-hidden='true']": { visibility: 'hidden' },
  [`&:is(.${sliderClasses.vertical} .${sliderClasses.mark})` as const]: {
    insetInlineStart: '50%',
    insetBlockStart: 'auto',
    insetBlockEnd: 'var(--_stop-offset)',
    translate: '0 50%',
  },
} satisfies StyleObject;

export const sliderStop = css`
  ${stopStyles}
`;

const thumbStyles = {
  'translate': '0 -50%',
  'marginInlineStart': 'calc(var(--_target-size) / -2)',
  'zIndex': 1,
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'inlineSize': 'var(--_target-size)',
  'blockSize': 'max(var(--_target-size), var(--_handle-size))',
  'cursor': 'grab',
  'touchAction': 'pan-y',
  'outline': 'none',
  [`&:has(.${sliderClasses.input}:focus-visible) > .${sliderClasses.handle}` as const]: {
    outline: `3px solid ${color('secondary')}`,
    outlineOffset: 3,
  },
  [`&[data-active-thumb='true'] > .${sliderClasses.handle}, &:has(.${sliderClasses.input}:focus-visible) > .${sliderClasses.handle}, &[data-dragging]:not([data-disabled]):has(.${sliderClasses.input}:focus) > .${sliderClasses.handle}` as const]:
    {
      inlineSize: 'var(--_active-handle-thickness)',
    },
  '&[data-dragging]': { cursor: 'grabbing' },
  '&[data-disabled]': { cursor: 'default' },
  '&[data-orientation="vertical"]': {
    inlineSize: 'max(var(--_target-size), var(--_handle-size))',
    blockSize: 'var(--_target-size)',
    touchAction: 'pan-x',
    translate: '-50% 50%',
    marginInlineStart: 0,
  },
  [`&[data-orientation="vertical"] > .${sliderClasses.handle}` as const]: {
    inlineSize: 'var(--_handle-size)',
    blockSize: 'var(--_handle-thickness)',
  },
  [`&[data-orientation="vertical"][data-active-thumb="true"] > .${sliderClasses.handle}, &[data-orientation="vertical"]:has(.${sliderClasses.input}:focus-visible) > .${sliderClasses.handle}, &[data-orientation="vertical"][data-dragging]:not([data-disabled]):has(.${sliderClasses.input}:focus) > .${sliderClasses.handle}` as const]:
    { inlineSize: 'var(--_handle-size)', blockSize: 'var(--_active-handle-thickness)' },
  '@media (forced-colors: active)': {
    [`&:has(.${sliderClasses.input}:focus-visible) > .${sliderClasses.handle}` as const]: { outlineColor: 'Highlight' },
  },
} satisfies StyleObject;

export const sliderThumb = css`
  ${thumbStyles}
`;

const handleStyles = {
  'display': 'block',
  'inlineSize': 'var(--_handle-thickness)',
  'blockSize': 'var(--_handle-size)',
  'borderRadius': '9999px',
  'backgroundColor': 'var(--_handle)',
  'pointerEvents': 'none',
  'transition': `width ${motion('spatial')}, height ${motion('spatial')}, background-color ${motion('effects')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const sliderHandle = css`
  ${handleStyles}
`;

const valueStyles = {
  ...valueLabelTypography,
  '@property --md3e-slider-value-scale': { syntax: '"<number>"', inherits: 'false', initialValue: 0 },
  '--md3e-slider-value-scale': '0',
  'position': 'absolute',
  'insetBlockEnd': 'calc(50% + var(--_handle-size) / 2 + var(--_value-label-offset))',
  'left': '50%',
  'translate': '-50% 0',
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'minInlineSize': 48,
  'minBlockSize': valueLabelMinBlockSize,
  'paddingBlock': valueLabelPaddingBlock,
  'paddingInline': componentValue([sliderTokens.valueLabelPaddingInline], '12px'),
  'borderRadius': '9999px',
  'backgroundColor': componentValue([sliderTokens.valueLabelContainerColor], color('inverseSurface')),
  'color': componentValue([sliderTokens.valueLabelColor], color('inverseOnSurface')),
  'whiteSpace': 'nowrap',
  'opacity': 0,
  'visibility': 'hidden',
  'transform': 'scale(clamp(0, var(--md3e-slider-value-scale), 1))',
  'transformOrigin': 'var(--_value-origin)',
  'pointerEvents': 'none',
  "&[data-auto='true']": {
    animation: `md3e-slider-value-grow ${motion('spatial')} both paused`,
    [conditionalMotion]: {
      animation: builtInMotion(
        'fast-spatial',
        `md3e-slider-value-transform ${motionDuration('spatial')} ${boundedEasing('fast')} both paused`,
        `md3e-slider-value-grow ${motion('spatial')} both paused`,
      ),
    },
  },
  '@keyframes :global(md3e-slider-value-transform)': {
    from: { transform: 'scale(0)' },
    to: { transform: 'scale(1)' },
  },
  "&[data-open='true']": { '--md3e-slider-value-scale': '1', 'opacity': 1, 'visibility': 'visible' },
  "&[data-present='true']": { opacity: 1, visibility: 'visible' },
  '@keyframes :global(md3e-slider-value-grow)': {
    from: { '--md3e-slider-value-scale': '0' },
    to: { '--md3e-slider-value-scale': '1' },
  },
  [`&:is(.${sliderClasses.vertical} .${sliderClasses.valueLabel})` as const]: {
    insetBlockEnd: 'auto',
    insetBlockStart: '50%',
    insetInlineStart: 'calc(50% + var(--_handle-size) / 2 + var(--_value-label-offset))',
    left: 'auto',
    translate: '0 -50%',
  },
  '@media (prefers-reduced-motion: reduce)': { "&[data-auto='true']": { animation: 'none' } },
  '@media (forced-colors: active)': { backgroundColor: 'CanvasText', color: 'Canvas' },
} satisfies StyleObject;

export const sliderValueLabel = css`
  ${valueStyles}
`;

const iconStyles = {
  'position': 'absolute',
  'display': 'flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'inlineSize': 'var(--_icon-size)',
  'blockSize': 'var(--_icon-size)',
  'fontSize': 'var(--_icon-size)',
  'insetInlineStart': 12,
  'insetBlockStart': '50%',
  'translate': '0 -50%',
  'color': color('onPrimary'),
  'fill': 'currentColor',
  '& > svg': { inlineSize: '100%', blockSize: '100%' },
  "&[data-placement='inactive']": {
    insetInlineStart: 'calc(100% + var(--_gap) * 2 + 12px)',
    color: color('onSecondaryContainer'),
    visibility: 'hidden',
  },
  "&[data-orientation='vertical']": {
    insetInlineStart: '50%',
    insetBlockStart: 'auto',
    insetBlockEnd: 12,
    translate: 'none',
    marginInlineStart: 'calc(var(--_icon-size) / -2)',
  },
  "&[data-orientation='vertical'][data-placement='inactive']": { insetBlockEnd: 'calc(100% + var(--_gap) * 2 + 12px)' },
  '@container md3-slider-active (width < 48px)': {
    "&[data-orientation='horizontal'][data-placement='active']": { visibility: 'hidden' },
    "&[data-orientation='horizontal'][data-placement='inactive']": { visibility: 'visible' },
  },
  '@container md3-slider-active (width < 56px)': {
    [`&:is(.${sliderClasses.sizeExtraLarge} .${sliderClasses.insetIcon})[data-orientation='horizontal'][data-placement='active']` as const]:
      { visibility: 'hidden' },
    [`&:is(.${sliderClasses.sizeExtraLarge} .${sliderClasses.insetIcon})[data-orientation='horizontal'][data-placement='inactive']` as const]:
      { visibility: 'visible' },
  },
  '@container md3-slider-active (height < 48px)': {
    "&[data-orientation='vertical'][data-placement='active']": { visibility: 'hidden' },
    "&[data-orientation='vertical'][data-placement='inactive']": { visibility: 'visible' },
  },
  '@container md3-slider-active (height < 56px)': {
    [`&:is(.${sliderClasses.sizeExtraLarge} .${sliderClasses.insetIcon})[data-orientation='vertical'][data-placement='active']` as const]:
      { visibility: 'hidden' },
    [`&:is(.${sliderClasses.sizeExtraLarge} .${sliderClasses.insetIcon})[data-orientation='vertical'][data-placement='inactive']` as const]:
      { visibility: 'visible' },
  },
  '@media (forced-colors: active)': {
    'color': 'HighlightText',
    "&[data-placement='inactive']": { color: 'ButtonText' },
  },
} satisfies StyleObject;

export const sliderInsetIcon = css`
  ${iconStyles}
`;

const markLabelStyles = {
  ...typography('bodySmall'),
  'position': 'absolute',
  'insetInlineStart': 'var(--_mark-position)',
  'insetBlockStart': 'calc(50% + var(--_handle-size) / 2 + 4px)',
  'inlineSize': 0,
  'color': componentValue([sliderTokens.markLabelColor], color('onSurfaceVariant')),
  'whiteSpace': 'nowrap',
  [`& > .${sliderClasses.markLabelContent}` as const]: {
    position: 'absolute',
    left: 0,
    inlineSize: 'max-content',
    transform: 'translateX(-50%)',
  },
  [`&:is(.${sliderClasses.vertical} .${sliderClasses.markLabel})` as const]: {
    insetInlineStart: 'calc(50% + var(--_handle-size) / 2 + 4px)',
    insetBlockStart: 'auto',
    insetBlockEnd: 'var(--_mark-position)',
    translate: '0 50%',
    inlineSize: 'max-content',
    [`& > .${sliderClasses.markLabelContent}` as const]: { position: 'static', transform: 'none' },
  },
  '@media (forced-colors: active)': { color: 'CanvasText' },
} satisfies StyleObject;

export const sliderMarkLabel = css`
  ${markLabelStyles}
`;
