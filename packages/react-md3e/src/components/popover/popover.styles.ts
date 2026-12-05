import { css } from '@linaria/core';
import { motion, color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { popoverClasses } from './popover.classes';
import { popoverTokens } from './popover.tokens';

const bodyLarge = typography('bodyLarge');
const labelLarge = typography('labelLarge');
const portalStyles = {
  position: 'relative',
  zIndex: `var(${popoverTokens.zIndex}, 1400)`,
  isolation: 'isolate',
} satisfies StyleObject;

export const popoverPortal = css`
  ${portalStyles}
`;

const positionerStyles = {
  'zIndex': `var(${popoverTokens.zIndex}, 1400)`,
  'maxInlineSize': 'var(--available-width)',
  'outline': 'none',
  '&[hidden]': { display: 'none' },
} satisfies StyleObject;

export const popoverPositioner = css`
  ${positionerStyles}
`;

const backdropStyles = {
  position: 'fixed',
  inset: 0,
  backgroundColor: `var(${popoverTokens.backdropColor}, transparent)`,
} satisfies StyleObject;

export const popoverBackdrop = css`
  ${backdropStyles}
`;

const popupStyles = {
  'fontFamily': `var(${popoverTokens.fontFamily}, ${bodyLarge.fontFamily})`,
  'fontSize': `var(${popoverTokens.fontSize}, ${bodyLarge.fontSize})`,
  'lineHeight': `var(${popoverTokens.lineHeight}, ${bodyLarge.lineHeight})`,
  'fontWeight': `var(${popoverTokens.fontWeight}, ${bodyLarge.fontWeight})`,
  'letterSpacing': `var(${popoverTokens.letterSpacing}, ${bodyLarge.letterSpacing})`,
  'position': 'relative',
  'boxSizing': 'border-box',
  'inlineSize': `var(${popoverTokens.width}, 320px)`,
  'minInlineSize': 0,
  'maxInlineSize': `min(var(${popoverTokens.maxWidth}, 560px), var(--available-width))`,
  'maxBlockSize': `min(var(${popoverTokens.maxHeight}, 80dvh), var(--available-height))`,
  'overflowY': 'auto',
  'overscrollBehavior': 'contain',
  'overflowWrap': 'anywhere',
  'padding': `var(${popoverTokens.padding}, 16px)`,
  'borderRadius': `var(${popoverTokens.borderRadius}, var(--md-sys-shape-corner-large, 16px))`,
  'backgroundColor': `var(${popoverTokens.containerColor}, ${color('surfaceContainerHigh')})`,
  'color': `var(${popoverTokens.color}, ${color('onSurface')})`,
  'boxShadow': `var(${popoverTokens.boxShadow}, 0 1px 2px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 2px 6px 2px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
  'outline': 'none',
  'opacity': 1,
  'transform': 'translateY(0) scale(1)',
  'transformOrigin': 'var(--transform-origin)',
  'transition': `opacity ${motion('effects')}, transform ${motion('spatial')}`,
  '&[hidden]': { display: 'none' },
  [`&.${popoverClasses.matchAnchorWidth}` as const]: { inlineSize: `var(${popoverTokens.width}, var(--anchor-width))` },
  [`&.${popoverClasses.noPadding}` as const]: { padding: `var(${popoverTokens.padding}, 0px)` },
  '&[data-starting-style], &[data-ending-style]': { opacity: 0, transform: 'translateY(-4px) scale(0.98)' },
  // Interaction hints must not skip the panel's themed entry or dismissal motion.
  "&[data-instant='trigger-change']": { transition: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': { border: '1px solid CanvasText', backgroundColor: 'Canvas', color: 'CanvasText' },
} satisfies StyleObject;

export const popoverPopup = css`
  ${popupStyles}
`;

const dismissStyles = {
  'fontFamily': `var(${popoverTokens.dismissFontFamily}, ${labelLarge.fontFamily})`,
  'fontSize': `var(${popoverTokens.dismissFontSize}, ${labelLarge.fontSize})`,
  'lineHeight': `var(${popoverTokens.dismissLineHeight}, ${labelLarge.lineHeight})`,
  'fontWeight': `var(${popoverTokens.dismissFontWeight}, ${labelLarge.fontWeight})`,
  'letterSpacing': `var(${popoverTokens.dismissLetterSpacing}, ${labelLarge.letterSpacing})`,
  'position': 'absolute',
  'inlineSize': 1,
  'blockSize': 1,
  'padding': 0,
  'overflow': 'hidden',
  'whiteSpace': 'nowrap',
  'clipPath': 'inset(50%)',
  'border': 0,
  'backgroundColor': `var(${popoverTokens.dismissContainerColor}, ${color('primary')})`,
  'color': `var(${popoverTokens.dismissColor}, ${color('onPrimary')})`,
  'borderRadius': `var(${popoverTokens.dismissBorderRadius}, var(--md-sys-shape-corner-full, 9999px))`,
  '&:focus-visible': {
    inlineSize: 'auto',
    blockSize: 'auto',
    minBlockSize: `var(${popoverTokens.dismissMinHeight}, 48px)`,
    padding: `var(${popoverTokens.dismissPadding}, 12px 20px)`,
    insetInlineEnd: 8,
    insetBlockStart: 8,
    clipPath: 'none',
    outline: `3px solid var(${popoverTokens.dismissFocusRingColor}, ${color('secondary')})`,
    outlineOffset: 2,
    zIndex: 1,
  },
  '@media (forced-colors: active)': { backgroundColor: 'ButtonFace', color: 'ButtonText' },
} satisfies StyleObject;

export const popoverDismiss = css`
  ${dismissStyles}
`;
