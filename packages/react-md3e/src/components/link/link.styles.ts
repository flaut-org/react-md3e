import { css } from '@linaria/core';
import { color } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';

const rootStyles = {
  'textDecorationLine': 'underline',
  'textDecorationColor': 'currentColor',
  'textDecorationThickness': 'from-font',
  'textUnderlineOffset': '0.15em',
  'textDecorationSkipInk': 'auto',
  "&[data-underline='none'], &[data-underline='hover']": { textDecorationLine: 'none' },
  "&[data-underline='hover']:hover:not(:disabled), &[data-underline='hover']:focus-visible": {
    textDecorationLine: 'underline',
  },
  '&:focus-visible': { outline: `3px solid ${color('secondary')}`, outlineOffset: 3 },
  '&:where(button)': {
    appearance: 'none',
    border: 0,
    padding: 0,
    background: 'none',
    font: 'inherit',
    verticalAlign: 'baseline',
    cursor: 'pointer',
  },
  '&[data-md3-link]:disabled': { cursor: 'default', color: color('onSurface'), opacity: 0.38 },
  '@media (forced-colors: active)': {
    '&[data-md3-link]:any-link': { color: 'LinkText' },
    '&[data-md3-link][data-underline]:where(button)': { color: 'ButtonText' },
    '&:focus-visible': { outlineColor: 'Highlight' },
    '&[data-md3-link]:disabled': { color: 'GrayText', opacity: 1 },
  },
} satisfies StyleObject;

export const linkRoot = css`
  ${rootStyles}
`;
