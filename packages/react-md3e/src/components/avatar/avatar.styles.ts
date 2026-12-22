import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { avatarClasses } from './avatar.classes';
import { avatarTokens } from './avatar.tokens';

const titleTypography = typography('titleMedium');
const iconStyles = {
  inlineSize: `var(${avatarTokens.iconSize}, 60%)`,
  blockSize: `var(${avatarTokens.iconSize}, 60%)`,
  fill: 'currentColor',
} satisfies StyleObject;

const rootStyles = {
  'fontFamily': `var(${avatarTokens.fontFamily}, ${titleTypography.fontFamily})`,
  'fontSize': `var(${avatarTokens.fontSize}, ${titleTypography.fontSize})`,
  'lineHeight': `var(${avatarTokens.lineHeight}, ${titleTypography.lineHeight})`,
  'fontWeight': `var(${avatarTokens.fontWeight}, ${titleTypography.fontWeight})`,
  'letterSpacing': `var(${avatarTokens.letterSpacing}, ${titleTypography.letterSpacing})`,
  'position': 'relative',
  'display': 'inline-flex',
  ...nativeHidden,
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'verticalAlign': 'middle',
  'flexShrink': 0,
  'inlineSize': `var(${avatarTokens.containerSize}, 40px)`,
  'blockSize': `var(${avatarTokens.containerSize}, 40px)`,
  'borderRadius': `var(${avatarTokens.containerShape}, var(--md-sys-shape-corner-full, 9999px))`,
  'backgroundColor': `var(${avatarTokens.containerColor}, ${color('primaryContainer')})`,
  'color': `var(${avatarTokens.contentColor}, ${color('onPrimaryContainer')})`,
  'overflow': 'hidden',
  [`&.${avatarClasses.sizeSmall}` as const]: {
    inlineSize: `var(${avatarTokens.containerSize}, 32px)`,
    blockSize: `var(${avatarTokens.containerSize}, 32px)`,
  },
  [`&.${avatarClasses.sizeLarge}` as const]: {
    inlineSize: `var(${avatarTokens.containerSize}, 56px)`,
    blockSize: `var(${avatarTokens.containerSize}, 56px)`,
  },
  [`&.${avatarClasses.rounded}` as const]: {
    borderRadius: `var(${avatarTokens.containerShape}, var(--md-sys-shape-corner-small, 8px))`,
  },
  [`&.${avatarClasses.square}` as const]: { borderRadius: `var(${avatarTokens.containerShape}, 0)` },
  [`& .${avatarClasses.icon}` as const]: iconStyles,
  // Preserve sizing of arbitrary consumer SVG content without cloning or new wrappers.
  [`& svg:not(.${avatarClasses.icon})` as const]: iconStyles,
  '@media (forced-colors: active)': { border: '1px solid CanvasText', color: 'CanvasText', backgroundColor: 'Canvas' },
} satisfies StyleObject;

export const avatarRoot = css`
  ${rootStyles}
`;
