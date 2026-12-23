import { css } from '@linaria/core';
import { color, typography, motion, motionDuration, motionEasing } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { searchClasses } from '../search.classes';
import { searchTokens } from '../search.tokens';
import { searchBarTokens } from '../search-bar/search-bar.tokens';

// A shared bounded position keeps native input text inside its clip and makes the popup own its lifetime.
const headerPosition = 'clamp(0, var(--md3e-search-header-progress), 1)';
// Input text cannot overshoot its native clipping boundary; use the shared monotonic 200ms spring.
const headerMotion = `--md3e-search-header-progress ${motion('effects', 'default')}`;
const sourceTextOffset =
  'calc(var(--_search-anchor-text-start) - var(--_search-view-input-base, 9px) - var(--_search-anchor-leading-width) - var(--_search-anchor-leading-gap))';
const layoutState =
  `:is(.${searchClasses.layoutAuto}, .${searchClasses.layoutDocked}, .${searchClasses.layoutFullScreen})` as const;
const viewMargin = `var(${searchTokens.viewViewportMargin}, 12px)`;
const viewType = typography('bodyLarge');
const barHeight = `var(${searchBarTokens.containerHeight}, 56px)`;
const barGap = `var(${searchBarTokens.contentGap}, 4px)`;
const barFocusWidth = `var(${searchBarTokens.focusWidth}, 2px)`;

const fullScreenMotion = `${motionDuration('spatial', 'slow')} ${motionEasing('effects', 'slow')}`;
const fullScreen = {
  left: 0,
  top: 0,
  inlineSize: '100dvw',
  blockSize: '100dvh',
  maxBlockSize: '100dvh',
  overflow: 'hidden',
  padding: 0,
  borderRadius: 0,
  backgroundColor: `var(${searchTokens.fullScreenContainerColor}, ${color('surfaceContainerLow')})`,
  transition: `left ${fullScreenMotion}, top ${fullScreenMotion}, inline-size ${fullScreenMotion}, block-size ${fullScreenMotion}, border-radius ${fullScreenMotion}, ${headerMotion}`,
  [`&[data-starting-style]${layoutState}, &[data-ending-style]${layoutState}` as const]: {
    left: 'var(--_search-anchor-left, 24px)',
    top: 'var(--_search-anchor-top, 24px)',
    inlineSize: 'var(--_search-anchor-width, 360px)',
    blockSize: `var(--_search-anchor-height, ${barHeight})`,
    borderRadius: `calc(var(--_search-anchor-height, ${barHeight}) / 2)`,
    opacity: 1,
  },
  [`& > .${searchClasses.header}` as const]: {
    'padding': `var(${searchTokens.fullScreenHeaderPadding}, 8px 12px)`,
    'minBlockSize': `var(${searchTokens.fullScreenHeaderMinHeight}, 72px)`,
    '@media (prefers-reduced-motion: no-preference)': {
      transition: `padding ${fullScreenMotion}, min-block-size ${fullScreenMotion}`,
    },
  },
  [`&[data-starting-style]${layoutState} > .${searchClasses.header}, &[data-ending-style]${layoutState} > .${searchClasses.header}` as const]:
    {
      padding: 0,
      minBlockSize: barHeight,
      transform: 'none',
    },
  [`& > .${searchClasses.results}` as const]: {
    flex: '1 1 auto',
    minBlockSize: 0,
    maxBlockSize: 'none',
    margin: `0 ${viewMargin} ${viewMargin}`,
    transitionTimingFunction: `${motionEasing('effects', 'slow')}, ${motionEasing('effects')}`,
  },
} satisfies StyleObject;
const popupStyles = {
  'fontFamily': `var(${searchTokens.viewFontFamily}, ${viewType.fontFamily})`,
  'fontSize': `var(${searchTokens.viewFontSize}, ${viewType.fontSize})`,
  'lineHeight': `var(${searchTokens.viewLineHeight}, ${viewType.lineHeight})`,
  'fontWeight': `var(${searchTokens.viewFontWeight}, ${viewType.fontWeight})`,
  'letterSpacing': `var(${searchTokens.viewLetterSpacing}, ${viewType.letterSpacing})`,
  '@property --md3e-search-header-progress': { syntax: '"<number>"', inherits: 'true', initialValue: 0 },
  '--md3e-search-header-progress': '1',
  '--_search-view-width': `min(var(${searchTokens.viewMaxWidth}, 720px), calc(100dvw - ${viewMargin} * 2), calc(var(--_search-anchor-width, 360px) + var(${searchTokens.viewWidthIncrease}, 24px)))`,
  '--_search-view-top': `clamp(${viewMargin}, var(--_search-anchor-top, 24px), max(${viewMargin}, calc(100dvh - var(${searchTokens.viewMinAvailableHeight}, 240px) - ${viewMargin})))`,
  'position': 'fixed',
  'display': 'flex',
  'flexDirection': 'column',
  'gap': `var(${searchTokens.viewGap}, 2px)`,
  'left': `clamp(${viewMargin}, calc(var(--_search-anchor-left, 24px) - (var(--_search-view-width) - var(--_search-anchor-width, 360px)) / 2), calc(100dvw - var(--_search-view-width) - ${viewMargin}))`,
  'top': 'var(--_search-view-top)',
  'inlineSize': 'var(--_search-view-width)',
  'maxBlockSize': `calc(100dvh - var(--_search-view-top) - ${viewMargin})`,
  'boxSizing': 'border-box',
  'margin': 0,
  'padding': 0,
  'border': 0,
  'outline': 'none',
  'backgroundColor': 'transparent',
  'color': `var(${searchTokens.viewContentColor}, ${color('onSurface')})`,
  'overflow': 'visible',
  'opacity': 1,
  'transition': `left ${motion('spatial')}, top ${motion('spatial', 'default')}, inline-size ${motion('spatial')}, ${headerMotion}`,
  '&:where([data-ending-style])': {
    transition: `left ${motion('spatial', 'default')}, top ${motion('spatial', 'default')}, inline-size ${motion('spatial', 'default')}, ${headerMotion}`,
  },
  '&[hidden]': { display: 'none' },
  [`&[data-starting-style]${layoutState}, &[data-ending-style]${layoutState}` as const]: {
    '--md3e-search-header-progress': '0',
    'left': 'var(--_search-anchor-left, 24px)',
    'top': 'var(--_search-anchor-top, 24px)',
    'inlineSize': 'var(--_search-anchor-width, 360px)',
  },
  [`&[data-starting-style]${layoutState} > .${searchClasses.results}, &[data-ending-style]${layoutState} > .${searchClasses.results}` as const]:
    {
      transform: 'translateY(-4px) scaleY(0.8)',
      opacity: 0,
    },
  [`&[data-starting-style]${layoutState} > .${searchClasses.header} > .${searchClasses.viewBar}, &[data-ending-style]${layoutState} > .${searchClasses.header} > .${searchClasses.viewBar}` as const]:
    {
      backgroundColor: 'var(--_search-anchor-background)',
    },
  [`&[data-starting-style]${layoutState} .${searchClasses.viewBar}` as const]: {
    boxShadow: 'var(--_search-anchor-focus-shadow)',
  },
  [`&[data-ending-style]${layoutState} .${searchClasses.viewBar}` as const]: {
    boxShadow: `inset 0 0 0 ${barFocusWidth} transparent`,
  },
  [`&[data-ending-style]${layoutState}.${searchClasses.keyboardReturn} .${searchClasses.viewBar}` as const]: {
    boxShadow: `inset 0 0 0 ${barFocusWidth} var(${searchBarTokens.focusColor}, ${color('secondary')})`,
  },
  [`&[data-starting-style]${layoutState} .${searchClasses.backButton}, &[data-ending-style]${layoutState} .${searchClasses.backButton}` as const]:
    {
      opacity: 0,
      transform: 'rotate(-90deg)',
    },
  [`&[data-starting-style]${layoutState} .${searchClasses.viewActions}, &[data-ending-style]${layoutState} .${searchClasses.viewActions}` as const]:
    {
      opacity: 0,
    },
  [`&.${searchClasses.layoutFullScreen}` as const]: fullScreen,
  '@media (max-width: 599px)': { [`&.${searchClasses.layoutAuto}` as const]: fullScreen },
  '@media (prefers-reduced-motion: reduce)': { [`&${layoutState}` as const]: { transition: 'none' } },
  '@media (forced-colors: active)': {
    [`&${layoutState}` as const]: { backgroundColor: 'Canvas', color: 'CanvasText' },
    [`&[data-ending-style]${layoutState}.${searchClasses.keyboardReturn} .${searchClasses.viewBar}` as const]: {
      outline: `${barFocusWidth} solid Highlight`,
      outlineOffset: `calc(${barFocusWidth} * -1)`,
    },
  },
} satisfies StyleObject;

export const searchPopup = css`
  ${popupStyles}
`;

const headerStyles = {
  'flex': '0 0 auto',
  'position': 'relative',
  'minInlineSize': 0,
  'minBlockSize': barHeight,
  'boxSizing': 'border-box',
  'transformOrigin': 'center',
  'transition': `transform ${motion('spatial', 'default')}, padding ${motion('spatial', 'default')}, min-block-size ${motion('spatial', 'default')}`,
  [`& > .${searchClasses.viewBar}` as const]: {
    maxInlineSize: 'none',
    gap: 0,
    [`& > .${searchClasses.viewLeading}` as const]: {
      minInlineSize: 0,
      inlineSize: `calc(var(--_search-anchor-leading-width) * (1 - ${headerPosition}) + var(${searchBarTokens.leadingWidth}, 48px) * ${headerPosition})`,
      marginInlineEnd: `calc(var(--_search-anchor-leading-gap) * (1 - ${headerPosition}) + ${barGap} * ${headerPosition})`,
    },
    [`& > .${searchClasses.viewClearButton}` as const]: { marginInlineStart: barGap },
    [`& > .${searchClasses.viewTrailing}` as const]: {
      inlineSize: `calc(var(--_search-anchor-trailing-width) * (1 - ${headerPosition}) + var(--_search-view-trailing-width, 0px) * ${headerPosition})`,
      marginInlineStart: `calc(var(--_search-anchor-trailing-gap) * (1 - ${headerPosition}) + var(--_search-view-trailing-present, 0) * ${barGap} * ${headerPosition})`,
      overflow: 'hidden',
    },
    [`& > .${searchClasses.viewInput}` as const]: {
      textAlign: 'start',
      textIndent: `calc(${sourceTextOffset} * (1 - ${headerPosition}))`,
    },
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const searchHeader = css`
  ${headerStyles}
`;

const resultStyles = {
  'display': 'flex',
  'flexDirection': 'column',
  'minBlockSize': `var(${searchTokens.resultsMinHeight}, min(182px, calc(100dvh - 84px)))`,
  'maxBlockSize': `var(${searchTokens.resultsMaxHeight}, min(calc(100dvh * 0.6667 - 58px), calc(100dvh - 84px)))`,
  'minInlineSize': 0,
  'position': 'relative',
  'boxSizing': 'border-box',
  'padding': `var(${searchTokens.resultsPadding}, 4px)`,
  'overflow': 'hidden',
  'borderRadius': `var(${searchTokens.resultsShape}, var(--md-sys-shape-corner-extra-large, 28px))`,
  'backgroundColor': `var(${searchTokens.resultsContainerColor}, ${color('surfaceContainerHigh')})`,
  'color': `var(${searchTokens.resultsContentColor}, var(${searchTokens.viewContentColor}, ${color('onSurface')}))`,
  'transformOrigin': 'top',
  'transform': 'translateY(0) scaleY(1)',
  'opacity': 1,
  'transition': `transform ${motion('spatial')}, opacity ${motion('effects')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': { border: '1px solid CanvasText', backgroundColor: 'Canvas', color: 'CanvasText' },
} satisfies StyleObject;

export const searchResults = css`
  ${resultStyles}
`;

const scrollStyles = {
  'flex': '1 1 auto',
  'minBlockSize': 0,
  'overflowY': 'auto',
  'overscrollBehavior': 'contain',
  'outline': 'none',
  'overflowWrap': 'anywhere',
  '&:focus-visible': {
    outline: `2px solid var(${searchTokens.resultsFocusColor}, ${color('secondary')})`,
    outlineOffset: -2,
  },
} satisfies StyleObject;

export const searchScroll = css`
  ${scrollStyles}
`;

const statusStyles = {
  position: 'absolute',
  inlineSize: 1,
  blockSize: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
} satisfies StyleObject;

export const searchStatus = css`
  ${statusStyles}
`;

const loadingStyles = {
  'blockSize': `var(${searchTokens.loadingIndicatorHeight}, 4px)`,
  'flex': '0 0 auto',
  'borderRadius': `var(${searchTokens.loadingIndicatorShape}, 2px)`,
  'backgroundColor': `var(${searchTokens.loadingIndicatorColor}, ${color('primary')})`,
  'transformOrigin': 'left',
  'animation': 'search-loading 1.2s ease-in-out infinite',
  '@keyframes search-loading': {
    '0%': { transform: 'scaleX(0.2)' },
    '50%': { transform: 'scaleX(0.8)' },
    '100%': { transform: 'scaleX(0.2)' },
  },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
} satisfies StyleObject;

export const searchLoading = css`
  ${loadingStyles}
`;

const backStyles = {
  'opacity': 1,
  'transform': 'rotate(0deg)',
  'transition': `opacity ${motion('effects')}, transform ${motion('effects', 'default')}`,
  [`& .${searchClasses.backIcon}` as const]: { transform: 'rotate(0deg)' },
  [`&[dir='rtl'] .${searchClasses.backIcon}` as const]: { transform: 'rotate(180deg)' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const searchBack = css`
  ${backStyles}
`;

const viewTrailingStyles = {
  'display': 'inline-flex',
  'alignItems': 'center',
  'flex': '0 0 auto',
  'inlineSize': 'max-content',
  'opacity': 1,
  'transition': `opacity ${motion('effects')}`,
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const searchViewTrailing = css`
  ${viewTrailingStyles}
`;

const emptyStyles = { padding: `var(${searchTokens.emptyPadding}, 16px)` } satisfies StyleObject;

export const searchEmpty = css`
  ${emptyStyles}
`;
