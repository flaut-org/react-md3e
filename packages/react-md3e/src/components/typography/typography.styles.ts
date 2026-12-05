import { css } from '@linaria/core';
import { typeScale, colorRoles } from '../../tokens/material-tokens';
import { color, typography } from '../../styles/theme-tokens';
import type { TypeScaleRole } from '../../theme/theme.types';
import type { StyleObject } from '../../styles/style-object.types';
import { typographyAlignState, typographyClasses, typographyColorState } from './typography.classes';
import { typographyTokens } from './typography.tokens';
import type { TypographyAlign } from './typography.types';

function textAlignment(align: TypographyAlign) {
  // csstype lists text-align keywords, while CSS also accepts a custom-property reference.
  return `var(${typographyTokens.textAlign}, ${align})` as NonNullable<StyleObject['textAlign']>;
}

function typographyStyle(role: TypeScaleRole, emphasized = false) {
  const defaults = typography(role, emphasized);

  return {
    fontFamily: `var(${typographyTokens.fontFamily}, ${defaults.fontFamily})`,
    fontSize: `var(${typographyTokens.fontSize}, ${defaults.fontSize})`,
    lineHeight: `var(${typographyTokens.lineHeight}, ${defaults.lineHeight})`,
    fontWeight: `var(${typographyTokens.fontWeight}, ${defaults.fontWeight})`,
    letterSpacing: `var(${typographyTokens.letterSpacing}, ${defaults.letterSpacing})`,
  } satisfies StyleObject;
}

const variants = Object.fromEntries(
  Object.keys(typeScale).flatMap((name) => {
    const role = name as TypeScaleRole;

    return [
      [`&.${typographyClasses[role]}`, typographyStyle(role)],
      [`&.${typographyClasses[role]}.${typographyClasses.emphasized}`, typographyStyle(role, true)],
    ];
  }),
) as Record<`&${string}`, StyleObject>;
const colors = Object.fromEntries(
  colorRoles.map((role) => [
    `&.${typographyColorState[role]}`,
    { color: `var(${typographyTokens.color}, ${color(role)})` } satisfies StyleObject,
  ]),
) as Record<`&${string}`, StyleObject>;
const alignments = Object.fromEntries(
  (['left', 'center', 'right', 'justify', 'start', 'end'] as const).map((align) => [
    `&.${typographyAlignState[align]}`,
    { textAlign: textAlignment(align) } satisfies StyleObject,
  ]),
) as Record<`&${string}`, StyleObject>;
const rootStyles = {
  margin: 0,
  color: `var(${typographyTokens.color}, inherit)`,
  textAlign: textAlignment('inherit'),
  ...variants,
  ...colors,
  ...alignments,
  [`&.${typographyClasses.inherit}` as const]: {
    fontFamily: `var(${typographyTokens.fontFamily}, inherit)`,
    fontSize: `var(${typographyTokens.fontSize}, inherit)`,
    lineHeight: `var(${typographyTokens.lineHeight}, inherit)`,
    fontWeight: `var(${typographyTokens.fontWeight}, inherit)`,
    letterSpacing: `var(${typographyTokens.letterSpacing}, inherit)`,
  },
  [`&.${typographyClasses.noWrap}` as const]: {
    minInlineSize: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
} satisfies StyleObject;

export const typographyRoot = css`
  ${rootStyles}
`;
