import { css } from '@linaria/core';
import { motion, color, typography } from '../../styles/theme-tokens';
import { elevationShadow, shadowColors } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { tooltipClasses } from './tooltip.classes';
import { tooltipTokens } from './tooltip.tokens';

const bodySmall = typography('bodySmall');
const bodyMedium = typography('bodyMedium');
const titleSmall = typography('titleSmall');
const labelLarge = typography('labelLarge');
const portal = { position: 'relative', zIndex: `var(${tooltipTokens.zIndex}, 1700)` } satisfies StyleObject;
const positioner = {
  zIndex: `var(${tooltipTokens.zIndex}, 1700)`,
  maxInlineSize: `min(var(${tooltipTokens.maxWidth}, 200px), var(--available-width), calc(100dvw - 16px))`,
  outline: 'none',
  [`&.${tooltipClasses.rich}` as const]: {
    maxInlineSize: `min(var(${tooltipTokens.richMaxWidth}, var(${tooltipTokens.maxWidth}, 320px)), var(--available-width), calc(100dvw - 16px))`,
  },
} satisfies StyleObject;
const popup = {
  'fontFamily': `var(${tooltipTokens.fontFamily}, ${bodySmall.fontFamily})`,
  'fontSize': `var(${tooltipTokens.fontSize}, ${bodySmall.fontSize})`,
  'lineHeight': `var(${tooltipTokens.lineHeight}, ${bodySmall.lineHeight})`,
  'fontWeight': `var(${tooltipTokens.fontWeight}, ${bodySmall.fontWeight})`,
  'letterSpacing': `var(${tooltipTokens.letterSpacing}, ${bodySmall.letterSpacing})`,
  'position': 'relative',
  'display': 'grid',
  'gridTemplateRows': 'auto minmax(0, 1fr) auto',
  'padding': `var(${tooltipTokens.padding}, 4px 8px)`,
  'minBlockSize': `var(${tooltipTokens.minHeight}, 24px)`,
  'minInlineSize': `min(var(${tooltipTokens.minWidth}, 40px), var(--available-width))`,
  'maxInlineSize': '100%',
  'maxBlockSize': 'var(--available-height)',
  'boxSizing': 'border-box',
  'borderRadius': `var(${tooltipTokens.borderRadius}, var(--md-sys-shape-corner-extra-small, 4px))`,
  'color': `var(${tooltipTokens.color}, ${color('inverseOnSurface')})`,
  'backgroundColor': `var(${tooltipTokens.containerColor}, ${color('inverseSurface')})`,
  'overflowWrap': 'anywhere',
  'whiteSpace': 'normal',
  'userSelect': 'text',
  'boxShadow': `var(${tooltipTokens.boxShadow}, none)`,
  'opacity': 1,
  'transform': 'scale(1)',
  'transformOrigin': 'var(--transform-origin)',
  'transition': `opacity ${motion('effects')}, transform ${motion('spatial')}`,
  '&[data-starting-style], &[data-ending-style]': { opacity: 0, transform: 'scale(0.8)' },
  [`&.${tooltipClasses.plain} > .${tooltipClasses.body}` as const]: {
    overflowY: 'auto',
    overscrollBehavior: 'contain',
  },
  [`&.${tooltipClasses.rich}` as const]: {
    ...shadowColors,
    gridTemplateRows: 'minmax(0, 1fr)',
    fontFamily: `var(${tooltipTokens.fontFamily}, ${bodyMedium.fontFamily})`,
    fontSize: `var(${tooltipTokens.fontSize}, ${bodyMedium.fontSize})`,
    lineHeight: `var(${tooltipTokens.lineHeight}, ${bodyMedium.lineHeight})`,
    fontWeight: `var(${tooltipTokens.fontWeight}, ${bodyMedium.fontWeight})`,
    letterSpacing: `var(${tooltipTokens.letterSpacing}, ${bodyMedium.letterSpacing})`,
    padding: `var(${tooltipTokens.richPadding}, var(${tooltipTokens.padding}, 12px 16px 8px))`,
    borderRadius: `var(${tooltipTokens.richBorderRadius}, var(${tooltipTokens.borderRadius}, var(--md-sys-shape-corner-medium, 12px)))`,
    color: `var(${tooltipTokens.richColor}, var(${tooltipTokens.color}, ${color('onSurfaceVariant')}))`,
    backgroundColor: `var(${tooltipTokens.richContainerColor}, var(${tooltipTokens.containerColor}, ${color('surfaceContainer')}))`,
    boxShadow: `var(${tooltipTokens.richBoxShadow}, var(${tooltipTokens.boxShadow}, ${elevationShadow(2)}))`,
    outline: 'none',
  },
  [`&.${tooltipClasses.noninteractive}` as const]: { pointerEvents: 'none' },
  '&[hidden]': { display: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': { backgroundColor: 'Canvas', color: 'CanvasText', border: '1px solid CanvasText' },
} satisfies StyleObject;

export const tooltipPortal = css`
  ${portal}
`;
export const tooltipPositioner = css`
  ${positioner}
`;
export const tooltipPopup = css`
  ${popup}
`;

const actionFocusOutset = '6px';
const scrollport = {
  display: 'grid',
  gridTemplateRows: 'repeat(3, max-content)',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  margin: `-${actionFocusOutset}`,
  padding: actionFocusOutset,
  scrollPadding: actionFocusOutset,
} satisfies StyleObject;
const headline = {
  fontFamily: `var(${tooltipTokens.headlineFontFamily}, ${titleSmall.fontFamily})`,
  fontSize: `var(${tooltipTokens.headlineFontSize}, ${titleSmall.fontSize})`,
  lineHeight: `var(${tooltipTokens.headlineLineHeight}, ${titleSmall.lineHeight})`,
  fontWeight: `var(${tooltipTokens.headlineFontWeight}, ${titleSmall.fontWeight})`,
  letterSpacing: `var(${tooltipTokens.headlineLetterSpacing}, ${titleSmall.letterSpacing})`,
  gridRow: 1,
  marginBlockEnd: `var(${tooltipTokens.headlineGap}, 4px)`,
} satisfies StyleObject;
const body = {
  'minInlineSize': 0,
  'minBlockSize': 0,
  'gridRow': 2,
  '& a': { color: `var(${tooltipTokens.linkColor}, ${color('primary')})` },
} satisfies StyleObject;
const actions = {
  fontFamily: `var(${tooltipTokens.actionsFontFamily}, ${labelLarge.fontFamily})`,
  fontSize: `var(${tooltipTokens.actionsFontSize}, ${labelLarge.fontSize})`,
  lineHeight: `var(${tooltipTokens.actionsLineHeight}, ${labelLarge.lineHeight})`,
  fontWeight: `var(${tooltipTokens.actionsFontWeight}, ${labelLarge.fontWeight})`,
  letterSpacing: `var(${tooltipTokens.actionsLetterSpacing}, ${labelLarge.letterSpacing})`,
  display: 'flex',
  gridRow: 3,
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: `var(${tooltipTokens.actionsGap}, 8px)`,
  minBlockSize: `var(${tooltipTokens.actionsMinHeight}, 36px)`,
  marginBlockStart: `var(${tooltipTokens.actionsSpacing}, 16px)`,
  color: `var(${tooltipTokens.actionsColor}, ${color('primary')})`,
} satisfies StyleObject;
const arrow = {
  'position': 'absolute',
  'inlineSize': 16,
  'blockSize': 8,
  'backgroundColor': `var(${tooltipTokens.containerColor}, ${color('inverseSurface')})`,
  'clipPath': 'polygon(0 0, 100% 0, 50% 100%)',
  [`&.${tooltipClasses.rich}` as const]: {
    backgroundColor: `var(${tooltipTokens.richContainerColor}, var(${tooltipTokens.containerColor}, ${color('surfaceContainer')}))`,
  },
  "&[data-side='top']": { bottom: -8 },
  "&[data-side='bottom']": { top: -8, transform: 'rotate(180deg)' },
  "&[data-side='left']": { right: -12, transform: 'rotate(-90deg)' },
  "&[data-side='right']": { left: -12, transform: 'rotate(90deg)' },
  '@media (forced-colors: active)': { backgroundColor: 'CanvasText' },
} satisfies StyleObject;

export const tooltipScrollport = css`
  ${scrollport}
`;
export const tooltipHeadline = css`
  ${headline}
`;
export const tooltipBody = css`
  ${body}
`;
export const tooltipActions = css`
  ${actions}
`;
export const tooltipArrow = css`
  ${arrow}
`;
