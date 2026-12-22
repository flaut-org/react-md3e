import { css } from '@linaria/core';
import { nativeHidden } from '../../../styles/native-hidden';
import { motion, color } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { cardMediaClasses } from '../card-media/card-media.classes';
import { cardActionAreaTokens } from './card-action-area.tokens';

const areaStyles = {
  ...nativeHidden,
  '--_outline-width': '0px',
  'position': 'relative',
  'display': 'block',
  'boxSizing': 'border-box',
  'inlineSize': '100%',
  'minBlockSize': `var(${cardActionAreaTokens.minHeight}, 48px)`,
  'padding': 0,
  'margin': 0,
  'border': 0,
  'borderRadius': 'inherit',
  'appearance': 'none',
  'background': 'transparent',
  'color': 'inherit',
  'font': 'inherit',
  'textAlign': 'inherit',
  'textDecoration': 'none',
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  '&::before': {
    content: "''",
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    pointerEvents: 'none',
    backgroundColor: `var(${cardActionAreaTokens.stateLayerColor}, ${color('onSurface')})`,
    opacity: 0,
    transition: `opacity ${motion('effects')}`,
  },
  '&:focus-visible': {
    outline: `var(${cardActionAreaTokens.focusOutlineWidth}, 3px) solid var(${cardActionAreaTokens.focusOutlineColor}, ${color('secondary')})`,
    outlineOffset: `calc(-1 * var(${cardActionAreaTokens.focusOutlineWidth}, 3px))`,
  },
  '&:focus-visible::before': { opacity: `var(${cardActionAreaTokens.focusStateLayerOpacity}, 0.1)` },
  // The controller owns transient ink presence; this is a state predicate, not a public structural selector.
  '&:active:not(:has([data-md3-ripple-ink]))::before': {
    opacity: `var(${cardActionAreaTokens.pressedStateLayerOpacity}, 0.1)`,
  },
  '&:disabled, &[aria-disabled="true"]': {
    backgroundColor: `var(${cardActionAreaTokens.disabledContainerColor}, var(--_card-disabled-background))`,
    color: `var(${cardActionAreaTokens.disabledColor}, color-mix(in srgb, ${color('onSurface')} 38%, transparent))`,
    cursor: 'default',
  },
  '&:disabled::before, &[aria-disabled="true"]::before': { opacity: 0 },
  [`&:disabled .${cardMediaClasses.root}, &[aria-disabled="true"] .${cardMediaClasses.root}` as const]: {
    opacity: `var(${cardActionAreaTokens.disabledMediaOpacity}, 0.38)`,
  },
  '@media (hover: hover)': {
    '&:hover:not(:disabled):not([aria-disabled="true"]):not(:focus-visible)::before': {
      opacity: `var(${cardActionAreaTokens.hoverStateLayerOpacity}, 0.08)`,
    },
    '&:active:not(:has([data-md3-ripple-ink])):not(:disabled):not([aria-disabled="true"])::before': {
      opacity: `var(${cardActionAreaTokens.pressedStateLayerOpacity}, 0.1)`,
    },
  },
  '@media (prefers-reduced-motion: reduce)': { '&::before': { transition: 'none' } },
  '@media (forced-colors: active)': {
    'color': 'ButtonText',
    '&:focus-visible': { outlineColor: 'Highlight' },
    '&:disabled, &[aria-disabled="true"]': { color: 'GrayText' },
  },
} satisfies StyleObject;

export const cardActionArea = css`
  ${areaStyles}
`;
