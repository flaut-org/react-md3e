import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import { color, motion, motionDuration, motionEasing } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { checkboxClasses } from './checkbox.classes';
import { checkboxTokens } from './checkbox.tokens';

const rootStyles = {
  '--_selection-control-size': componentValue([checkboxTokens.touchTargetSize], '48px'),
  '--_selection-control-inset': componentValue([checkboxTokens.stateLayerInset], '4px'),
  '--_selection-control-state-color': componentValue([checkboxTokens.stateLayerColor], color('onSurface')),
  '--_selection-control-selected-state-color': componentValue(
    [checkboxTokens.selectedStateLayerColor, checkboxTokens.stateLayerColor],
    color('primary'),
  ),
  '--_selection-control-error-state-color': componentValue(
    [checkboxTokens.errorStateLayerColor, checkboxTokens.stateLayerColor],
    color('error'),
  ),
  '--_selection-control-hover-opacity': componentValue([checkboxTokens.hoverStateLayerOpacity], '0.08'),
  '--_selection-control-pressed-opacity': componentValue([checkboxTokens.pressedStateLayerOpacity], '0.1'),
  '--_selection-control-focus-color': componentValue([checkboxTokens.focusOutlineColor], color('secondary')),
  '--_selection-control-focus-width': componentValue([checkboxTokens.focusOutlineWidth], '3px'),
  '--_selection-control-focus-offset': componentValue([checkboxTokens.focusOutlineOffset], '-3px'),
  [`& > .${checkboxClasses.indicator}` as const]: {
    inlineSize: componentValue([checkboxTokens.indicatorSize], '18px'),
    blockSize: componentValue([checkboxTokens.indicatorSize], '18px'),
    borderRadius: componentValue([checkboxTokens.indicatorBorderRadius], '2px'),
    borderWidth: componentValue([checkboxTokens.indicatorOutlineWidth], '2px'),
  },
  '@media (prefers-reduced-motion: no-preference) and (forced-colors: none)': {
    [`&:not(.${checkboxClasses.checked}, .${checkboxClasses.indeterminate}) > .${checkboxClasses.indicator} > svg` as const]:
      {
        clipPath: 'inset(0 100% 0 0)',
      },
    [`&.${checkboxClasses.checked} > .${checkboxClasses.indicator}` as const]: {
      'transitionDuration': motionDuration('effects', 'default'),
      'transitionTimingFunction': motionEasing('effects', 'default'),
      '& > svg': {
        clipPath: 'inset(0)',
        transition: `clip-path ${motion('spatial', 'default')}`,
      },
    },
  },
  // The shared indicator retains system-color behavior under forced colors.
  '@media (forced-colors: none)': {
    [`& > .${checkboxClasses.indicator}` as const]: {
      '--_indicator-outline': componentValue([checkboxTokens.indicatorColor], color('onSurfaceVariant')),
      '--_indicator-active': componentValue(
        [checkboxTokens.selectedIndicatorColor, checkboxTokens.indicatorColor],
        color('primary'),
      ),
      '--_indicator-mark': componentValue([checkboxTokens.markColor], color('onPrimary')),
    },
    [`&.${checkboxClasses.error} > .${checkboxClasses.indicator}` as const]: {
      '--_indicator-outline': componentValue(
        [checkboxTokens.errorIndicatorColor, checkboxTokens.indicatorColor],
        color('error'),
      ),
      '--_indicator-active': componentValue(
        [checkboxTokens.errorIndicatorColor, checkboxTokens.indicatorColor],
        color('error'),
      ),
      '--_indicator-mark': componentValue([checkboxTokens.errorMarkColor, checkboxTokens.markColor], color('onError')),
    },
    [`&.${checkboxClasses.disabled} > .${checkboxClasses.indicator}` as const]: {
      '--_indicator-outline': componentValue(
        [checkboxTokens.disabledIndicatorColor, checkboxTokens.indicatorColor],
        `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      ),
      '--_indicator-active': componentValue(
        [checkboxTokens.disabledIndicatorColor, checkboxTokens.indicatorColor],
        `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      ),
      '--_indicator-mark': componentValue(
        [checkboxTokens.disabledMarkColor, checkboxTokens.markColor],
        color('surface'),
      ),
    },
  },
  '@media (forced-colors: active)': {
    [`& > .${checkboxClasses.indicator}, &.${checkboxClasses.error} > .${checkboxClasses.indicator}` as const]: {
      '--_indicator-outline': 'CanvasText',
      '--_indicator-active': 'var(--_selection-active, Highlight)',
      '--_indicator-mark': 'var(--_selection-mark, HighlightText)',
    },
    [`&.${checkboxClasses.disabled} > .${checkboxClasses.indicator}` as const]: {
      '--_indicator-outline': 'GrayText',
      '--_indicator-active': 'GrayText',
      '--_indicator-mark': 'Canvas',
    },
  },
} satisfies StyleObject;

export const checkboxRoot = css`
  ${rootStyles}
`;
