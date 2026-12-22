import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { motion, color } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';

const styles = {
  ...nativeHidden,
  '--_control-state': `var(--_selection-control-state-color, ${color('onSurface')})`,
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'verticalAlign': 'middle',
  'flexShrink': 0,
  'boxSizing': 'border-box',
  'inlineSize': 'var(--_selection-control-size, 48px)',
  'blockSize': 'var(--_selection-control-size, 48px)',
  'padding': 0,
  'margin': 0,
  'border': 0,
  'borderRadius': '50%',
  'color': 'var(--_control-state)',
  'backgroundColor': 'transparent',
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'outline': 'none',
  'WebkitTapHighlightColor': 'transparent',
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 'var(--_selection-control-inset, 4px)',
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  '&[data-checked], &[data-indeterminate]': {
    '--_control-state': `var(--_selection-control-selected-state-color, ${color('primary')})`,
  },
  "&[data-error='true']": { '--_control-state': `var(--_selection-control-error-state-color, ${color('error')})` },
  '&:focus-visible': {
    outline: `var(--_selection-control-focus-width, 3px) solid var(--_selection-control-focus-color, ${color('secondary')})`,
    outlineOffset: 'var(--_selection-control-focus-offset, -3px)',
  },
  // Ink presence belongs to the existing ripple controller, not a structural styling slot.
  '&:active:not(:has([data-md3-ripple-ink])):not([data-disabled], [data-readonly])::before': {
    opacity: 'var(--_selection-control-pressed-opacity, 0.1)',
  },
  '&[data-disabled], &[data-readonly]': { cursor: 'default' },
  '@media (hover: hover)': {
    '&:hover:not([data-disabled], [data-readonly])::before': {
      opacity: 'var(--_selection-control-hover-opacity, 0.08)',
    },
  },
  '@media (prefers-reduced-motion: reduce)': { '&::before': { transition: 'none' } },
  '@media (forced-colors: active)': { '&:focus-visible': { outlineColor: 'Highlight' } },
} satisfies StyleObject;

export const selectionControl = css`
  ${styles}
`;

const rippleStyles = {
  position: 'absolute',
  inset: 'var(--_selection-control-inset, 4px)',
  borderRadius: '50%',
  pointerEvents: 'none',
} satisfies StyleObject;

export const selectionRipple = css`
  ${rippleStyles}
`;
