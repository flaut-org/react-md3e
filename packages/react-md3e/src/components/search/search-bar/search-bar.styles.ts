import { css } from '@linaria/core';
import { nativeHidden } from '../../../styles/native-hidden';
import { motion, color, typography } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { searchBarClasses } from './search-bar.classes';
import { searchBarTokens } from './search-bar.tokens';

const bodyType = typography('bodyLarge');
const barTypography = {
  fontFamily: `var(${searchBarTokens.fontFamily}, ${bodyType.fontFamily})`,
  fontSize: `var(${searchBarTokens.fontSize}, ${bodyType.fontSize})`,
  lineHeight: `var(${searchBarTokens.lineHeight}, ${bodyType.lineHeight})`,
  fontWeight: `var(${searchBarTokens.fontWeight}, ${bodyType.fontWeight})`,
  letterSpacing: `var(${searchBarTokens.letterSpacing}, ${bodyType.letterSpacing})`,
} satisfies StyleObject;
const containerColor = `var(${searchBarTokens.containerColor}, var(--_search-bar-container-color, ${color('surfaceContainerHigh')}))`;
const focusWidth = `var(${searchBarTokens.focusWidth}, 2px)`;
const focusFrame = `inset 0 0 0 ${focusWidth} var(${searchBarTokens.focusColor}, ${color('secondary')})`;
const disabledSelector = `&.${searchBarClasses.disabled}` as const;
const fullWidthSelector = `&.${searchBarClasses.fullWidth}` as const;
const hoverSelector = `&:hover:not(.${searchBarClasses.disabled}):not(:focus-within)` as const;

const barStyles = {
  ...nativeHidden,
  ...barTypography,
  'display': 'flex',
  'alignItems': 'center',
  'gap': `var(${searchBarTokens.contentGap}, 4px)`,
  'boxSizing': 'border-box',
  'inlineSize': `var(${searchBarTokens.containerWidth}, 360px)`,
  'maxInlineSize': `var(${searchBarTokens.containerMaxWidth}, min(100%, 720px))`,
  'minInlineSize': 0,
  'blockSize': `var(${searchBarTokens.containerHeight}, 56px)`,
  'padding': `var(${searchBarTokens.containerPadding}, 4px)`,
  'borderRadius': `var(${searchBarTokens.containerShape}, var(--md-sys-shape-corner-full, 9999px))`,
  'border': '1px solid transparent',
  'backgroundColor': containerColor,
  'color': `var(${searchBarTokens.contentColor}, ${color('onSurface')})`,
  'cursor': 'text',
  'transition': `box-shadow ${motion('effects')}, background-color ${motion('effects')}`,
  '@media (hover: hover)': {
    [hoverSelector]: {
      backgroundColor: `var(${searchBarTokens.hoverContainerColor}, color-mix(in srgb, ${color('onSurface')} 8%, ${containerColor}))`,
    },
  },
  '&:focus-within': { boxShadow: focusFrame },
  "&[data-retain-focus='true']": {
    boxShadow: focusFrame,
    transition: `background-color ${motion('effects')}`,
  },
  [fullWidthSelector]: { inlineSize: '100%' },
  [disabledSelector]: { opacity: `var(${searchBarTokens.disabledOpacity}, 0.38)`, cursor: 'default' },
  '@media (prefers-reduced-motion: reduce)': {
    'transition': 'none',
    // Match retained-focus specificity so its background transition cannot override reduced motion.
    "&[data-retain-focus='true']": { transition: 'none' },
  },
  '@media (forced-colors: active)': {
    'borderColor': 'CanvasText',
    'backgroundColor': 'Canvas',
    'color': 'CanvasText',
    '&:focus-within': { outline: `${focusWidth} solid Highlight`, outlineOffset: `calc(-1 * ${focusWidth})` },
    "&[data-retain-focus='true']": {
      outline: `${focusWidth} solid Highlight`,
      outlineOffset: `calc(-1 * ${focusWidth})`,
    },
  },
} satisfies StyleObject;

export const searchBar = css`
  ${barStyles}
`;

const inputStyles = {
  ...barTypography,
  'flex': '1 1 auto',
  'minInlineSize': 0,
  'inlineSize': '100%',
  'blockSize': '100%',
  'boxSizing': 'border-box',
  'padding': `0 var(${searchBarTokens.inputPaddingInline}, 4px)`,
  'border': 0,
  'outline': 'none',
  'color': 'inherit',
  'backgroundColor': 'transparent',
  '&:first-child': { paddingInlineStart: `var(${searchBarTokens.inputEdgePaddingInline}, 12px)` },
  '&:last-child': { paddingInlineEnd: `var(${searchBarTokens.inputEdgePaddingInline}, 12px)` },
  '&::placeholder': { color: `var(${searchBarTokens.placeholderColor}, ${color('onSurfaceVariant')})`, opacity: 1 },
} satisfies StyleObject;

export const searchInput = css`
  ${inputStyles}
`;

const leadingStyles = {
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'flex': '0 0 auto',
  'minInlineSize': `var(${searchBarTokens.leadingWidth}, 48px)`,
  'blockSize': `var(${searchBarTokens.leadingHeight}, 48px)`,
  'color': `var(${searchBarTokens.leadingColor}, var(--_search-bar-leading-color, ${color('onSurface')}))`,
  '& > svg': {
    inlineSize: `var(${searchBarTokens.iconSize}, 24px)`,
    blockSize: `var(${searchBarTokens.iconSize}, 24px)`,
    fill: 'currentColor',
  },
} satisfies StyleObject;

export const searchLeading = css`
  ${leadingStyles}
`;

const trailingStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  flex: '0 0 auto',
  color: `var(${searchBarTokens.trailingColor}, ${color('onSurfaceVariant')})`,
} satisfies StyleObject;

export const searchTrailing = css`
  ${trailingStyles}
`;
