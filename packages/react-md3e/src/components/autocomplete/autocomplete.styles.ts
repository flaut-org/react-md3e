import { css } from '@linaria/core';
import { color, motion, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';

const rootStyles = {
  'display': 'inline-flex',
  'flexDirection': 'column',
  'inlineSize': 280,
  'maxInlineSize': '100%',
  'minInlineSize': 0,
  "&[data-full-width='true']": { inlineSize: '100%' },
  '& [data-md3-text-field]': { inlineSize: '100%' },
  "&[data-multiple='true'] [data-md3-field-container]": { display: 'flex', flexWrap: 'wrap', paddingBlock: 8, gap: 8 },
  // This wrapping composition owns a floating label outside TextField's single-row grid tracks.
  "&&&[data-multiple='true'] [data-md3-field-label]": { insetInlineStart: 16, maxInlineSize: 'calc(100% - 32px)' },
  "&&&[data-multiple='true'] [data-variant='filled'] [data-md3-field-label]": { insetInlineStart: 52 },
  "&[data-multiple='true'] [data-md3-field-leading]": { display: 'contents' },
  "&[data-multiple='true'] [data-md3-field-input]": { flexBasis: 64, inlineSize: 64, paddingBlock: 8 },
  "&[data-multiple='true'] [data-md3-field-trailing]": { marginInlineStart: 'auto' },
} satisfies StyleObject;

export const autocompleteRoot = css`
  ${rootStyles}
`;

const positionerStyles = {
  zIndex: 1400,
  outline: 'none',
  inlineSize: 'var(--anchor-width)',
  maxInlineSize: 'var(--available-width)',
} satisfies StyleObject;

export const autocompletePositioner = css`
  ${positionerStyles}
`;

const popupStyles = {
  '&[data-md3-autocomplete-popup]': { inlineSize: '100%', minInlineSize: 0, maxInlineSize: '100%', gap: 0 },
} satisfies StyleObject;

export const autocompletePopup = css`
  ${popupStyles}
`;

const listStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  outline: 'none',
} satisfies StyleObject;

export const autocompleteList = css`
  ${listStyles}
`;

const statusStyles = {
  ...typography('bodyMedium'),
  padding: '16px',
  color: 'var(--_menu-supporting)',
} satisfies StyleObject;

export const autocompleteStatus = css`
  ${statusStyles}
`;

const actionStyles = {
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'flexShrink': 0,
  'inlineSize': 48,
  'blockSize': 48,
  'margin': 0,
  'border': 0,
  'borderRadius': '50%',
  'padding': 0,
  'background': 'transparent',
  'color': color('onSurfaceVariant'),
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  // TextField reserves 16px at the end; a 4px hit inset plus the inner 4px gives balanced 8px paint insets.
  '&:last-child': { marginInlineEnd: -12 },
  '& svg': {
    position: 'relative',
    inlineSize: 24,
    blockSize: 24,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
  },
  // Library replacements keep their own state-layer presentation; compatible native wrappers inherit this one.
  '&:not([data-md3-button], [data-md3-icon-button])::before': {
    content: "''",
    position: 'absolute',
    inset: 4,
    borderRadius: 'inherit',
    backgroundColor: 'currentColor',
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${motion('effects')}`,
  },
  '&:focus-visible': { outline: `3px solid ${color('secondary')}`, outlineOffset: -3 },
  '&:focus-visible::before, &:active:not(:disabled)::before': { opacity: 0.1 },
  '&:disabled': { cursor: 'default', opacity: 0.38 },
  '@media (hover: hover)': {
    '&:hover:not(:disabled):not(:focus-visible)::before': { opacity: 0.08 },
    '&:hover:active:not(:disabled)::before': { opacity: 0.1 },
  },
  '@media (prefers-reduced-motion: reduce)': {
    '&:not([data-md3-button], [data-md3-icon-button])::before': { transition: 'none' },
  },
  '@media (forced-colors: active)': {
    'color': 'ButtonText',
    '&:disabled': { color: 'GrayText', opacity: 1 },
    '&:focus-visible': { outlineColor: 'Highlight' },
  },
} satisfies StyleObject;

export const autocompleteAction = css`
  ${actionStyles}
`;
