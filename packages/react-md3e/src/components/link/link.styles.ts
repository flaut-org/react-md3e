import { css } from '@linaria/core';
import { color } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { colorRoles } from '../../tokens/material-tokens';
import { typographyClasses, typographyColorState } from '../typography/typography.classes';
import { typographyTokens } from '../typography/typography.tokens';
import type { TypographyColor } from '../typography/typography.types';
import { linkClasses } from './link.classes';
import { linkTokens } from './link.tokens';

type ColorSelector = `&.${typeof linkClasses.root}.${(typeof typographyColorState)[TypographyColor]}`;

// Link and Typography share one native root. Preserve Typography's selected-role/token fallback
// while letting Link's general color token work for every role, including inherited color.
const colors = Object.fromEntries(
  (['inherit', ...colorRoles] as const).map((role) => [
    `&.${linkClasses.root}.${typographyColorState[role]}` as const,
    {
      color: `var(${linkTokens.color}, var(${typographyTokens.color}, ${role === 'inherit' ? 'inherit' : color(role)}))`,
    } satisfies StyleObject,
  ]),
) as Record<ColorSelector, { readonly color: string }>;

const rootStyles = {
  'textDecorationLine': 'underline',
  'textDecorationColor': `var(${linkTokens.underlineColor}, currentColor)`,
  'textDecorationThickness': `var(${linkTokens.underlineThickness}, from-font)`,
  'textUnderlineOffset': `var(${linkTokens.underlineOffset}, 0.15em)`,
  'textDecorationSkipInk': 'auto',
  ...colors,
  [`&.${linkClasses.underlineNone}, &.${linkClasses.underlineHover}` as const]: {
    textDecorationLine: 'none',
  },
  [`&.${linkClasses.underlineHover}:hover:not(:disabled), &.${linkClasses.underlineHover}:focus-visible` as const]: {
    textDecorationLine: 'underline',
  },
  '&:focus-visible': {
    outline: `var(${linkTokens.focusOutlineWidth}, 3px) solid var(${linkTokens.focusOutlineColor}, ${color('secondary')})`,
    outlineOffset: `var(${linkTokens.focusOutlineOffset}, 3px)`,
  },
  '&:where(button)': {
    appearance: 'none',
    border: 0,
    padding: 0,
    background: 'none',
    font: 'inherit',
    verticalAlign: 'baseline',
    cursor: 'pointer',
  },
  [`&.${linkClasses.root}:disabled` as const]: {
    cursor: 'default',
    color: `var(${linkTokens.disabledColor}, var(${linkTokens.color}, ${color('onSurface')}))`,
    opacity: `var(${linkTokens.disabledOpacity}, 0.38)`,
  },
  '@media (forced-colors: active)': {
    [`&.${linkClasses.root}:any-link` as const]: { color: 'LinkText' },
    [`&.${linkClasses.root}.${typographyClasses.root}:where(button)` as const]: { color: 'ButtonText' },
    '&:focus-visible': { outlineColor: 'Highlight' },
    [`&.${linkClasses.root}:disabled` as const]: { color: 'GrayText', opacity: 1 },
  },
} satisfies StyleObject;

export const linkRoot = css`
  ${rootStyles}
`;
