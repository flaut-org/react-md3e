import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, motion, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { badgeClasses } from './badge.classes';
import { badgeTokens } from './badge.tokens';

const anchoredBadge = `&.${badgeClasses.anchored} > .${badgeClasses.badge}` as const;
const anchoredSmallBadge = `&.${badgeClasses.anchored} > .${badgeClasses.badge}.${badgeClasses.small}` as const;

const rootStyles = {
  ...nativeHidden,
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  verticalAlign: 'middle',
  flexShrink: 0,
  [anchoredBadge]: {
    position: 'absolute',
    insetInlineStart: `calc(100% - var(${badgeTokens.largeInlineOffset}, 12px))`,
    insetBlockEnd: `calc(100% - var(${badgeTokens.largeBlockOffset}, 14px))`,
  },
  [anchoredSmallBadge]: {
    insetInlineStart: `calc(100% - var(${badgeTokens.smallInlineOffset}, 6px))`,
    insetBlockEnd: `calc(100% - var(${badgeTokens.smallBlockOffset}, 6px))`,
  },
} satisfies StyleObject;

export const badgeRoot = css`
  ${rootStyles}
`;

const labelTypography = typography('labelSmall');
const smallBadge = `&.${badgeClasses.small}` as const;
const invisibleBadge = `&.${badgeClasses.invisible}` as const;

const indicatorStyles = {
  ...nativeHidden,
  'fontFamily': `var(${badgeTokens.labelFontFamily}, ${labelTypography.fontFamily})`,
  'fontSize': `var(${badgeTokens.labelFontSize}, ${labelTypography.fontSize})`,
  'lineHeight': `var(${badgeTokens.labelLineHeight}, ${labelTypography.lineHeight})`,
  'fontWeight': `var(${badgeTokens.labelFontWeight}, ${labelTypography.fontWeight})`,
  'letterSpacing': `var(${badgeTokens.labelLetterSpacing}, ${labelTypography.letterSpacing})`,
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'flexShrink': 0,
  'minInlineSize': `var(${badgeTokens.largeMinSize}, 16px)`,
  'minBlockSize': `var(${badgeTokens.largeMinSize}, 16px)`,
  'paddingInline': `var(${badgeTokens.largePaddingInline}, 4px)`,
  'borderRadius': `var(${badgeTokens.containerShape}, var(--md-sys-shape-corner-full, 9999px))`,
  'backgroundColor': `var(${badgeTokens.containerColor}, ${color('error')})`,
  'color': `var(${badgeTokens.labelColor}, ${color('onError')})`,
  'whiteSpace': 'nowrap',
  'pointerEvents': 'none',
  'transformOrigin': 'left center',
  'transform': 'scale(1)',
  'opacity': 1,
  'transition': `transform ${motion('spatial')}, opacity ${motion('effects')}`,
  '&:dir(rtl)': { transformOrigin: 'right center' },
  [smallBadge]: {
    minInlineSize: `var(${badgeTokens.smallSize}, 6px)`,
    minBlockSize: `var(${badgeTokens.smallSize}, 6px)`,
    inlineSize: `var(${badgeTokens.smallSize}, 6px)`,
    blockSize: `var(${badgeTokens.smallSize}, 6px)`,
    padding: 0,
  },
  [invisibleBadge]: { transform: 'scale(0)', opacity: 0 },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    forcedColorAdjust: 'none',
    backgroundColor: 'Highlight',
    color: 'HighlightText',
    outline: '1px solid CanvasText',
  },
} satisfies StyleObject;

export const badgeIndicator = css`
  ${indicatorStyles}
`;
