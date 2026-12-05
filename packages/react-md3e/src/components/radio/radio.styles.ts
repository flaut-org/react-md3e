import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import { color } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { radioClasses } from './radio.classes';
import { radioTokens } from './radio.tokens';

// The public root qualification keeps Radio geometry above the shared indicator's variant rules.
const indicatorSelector = `&.${radioClasses.root} > .${radioClasses.indicator}` as const;

const rootStyles = {
  '--_selection-control-size': componentValue([radioTokens.touchTargetSize], '48px'),
  '--_selection-control-inset': componentValue([radioTokens.stateLayerInset], '4px'),
  '--_selection-control-state-color': componentValue([radioTokens.stateLayerColor], color('onSurface')),
  '--_selection-control-selected-state-color': componentValue(
    [radioTokens.selectedStateLayerColor, radioTokens.stateLayerColor],
    color('primary'),
  ),
  '--_selection-control-error-state-color': componentValue(
    [radioTokens.errorStateLayerColor, radioTokens.stateLayerColor],
    color('error'),
  ),
  '--_selection-control-hover-opacity': componentValue([radioTokens.hoverStateLayerOpacity], '0.08'),
  '--_selection-control-pressed-opacity': componentValue([radioTokens.pressedStateLayerOpacity], '0.1'),
  '--_selection-control-focus-color': componentValue([radioTokens.focusOutlineColor], color('secondary')),
  '--_selection-control-focus-width': componentValue([radioTokens.focusOutlineWidth], '3px'),
  '--_selection-control-focus-offset': componentValue([radioTokens.focusOutlineOffset], '-3px'),
  [indicatorSelector]: {
    inlineSize: componentValue([radioTokens.indicatorSize], '20px'),
    blockSize: componentValue([radioTokens.indicatorSize], '20px'),
    borderWidth: componentValue([radioTokens.indicatorOutlineWidth], '2px'),
  },
  [`${indicatorSelector}::after` as const]: {
    inlineSize: componentValue([radioTokens.dotSize], '10px'),
    blockSize: componentValue([radioTokens.dotSize], '10px'),
  },
  // Keep the shared indicator's system palette authoritative in forced colors.
  '@media (forced-colors: none)': {
    [indicatorSelector]: {
      '--_indicator-outline': componentValue([radioTokens.indicatorColor], color('onSurfaceVariant')),
      '--_indicator-active': componentValue(
        [radioTokens.selectedIndicatorColor, radioTokens.indicatorColor],
        color('primary'),
      ),
    },
    [`&.${radioClasses.error} > .${radioClasses.indicator}` as const]: {
      '--_indicator-outline': componentValue(
        [radioTokens.errorIndicatorColor, radioTokens.indicatorColor],
        color('error'),
      ),
      '--_indicator-active': componentValue(
        [radioTokens.errorIndicatorColor, radioTokens.indicatorColor],
        color('error'),
      ),
    },
    [`&.${radioClasses.disabled} > .${radioClasses.indicator}` as const]: {
      '--_indicator-outline': componentValue(
        [radioTokens.disabledIndicatorColor, radioTokens.indicatorColor],
        `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      ),
      '--_indicator-active': componentValue(
        [radioTokens.disabledIndicatorColor, radioTokens.indicatorColor],
        `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      ),
    },
  },
  '@media (forced-colors: active)': {
    [`${indicatorSelector}, &.${radioClasses.error} > .${radioClasses.indicator}` as const]: {
      '--_indicator-outline': 'CanvasText',
      '--_indicator-active': 'var(--_selection-active, Highlight)',
    },
    [`&.${radioClasses.disabled} > .${radioClasses.indicator}` as const]: {
      '--_indicator-outline': 'GrayText',
      '--_indicator-active': 'GrayText',
    },
  },
} satisfies StyleObject;

export const radioRoot = css`
  ${rootStyles}
`;
