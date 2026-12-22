import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, typography, motion } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { buttonClasses } from '../button/button.classes';
import { buttonTokens } from '../button/button.tokens';
import { iconButtonClasses } from '../icon-button/icon-button.classes';
import { iconButtonTokens } from '../icon-button/icon-button.tokens';
import { snackbarClasses } from './snackbar.classes';
import { snackbarTokens } from './snackbar.tokens';

const bodyMedium = typography('bodyMedium');
const portal = {
  position: 'relative',
  zIndex: `var(${snackbarTokens.zIndex}, 1600)`,
  isolation: 'isolate',
} satisfies StyleObject;
const viewport = {
  ...nativeHidden,
  position: 'fixed',
  insetInline: `var(${snackbarTokens.viewportGutter}, 16px)`,
  insetBlockEnd: `calc(var(${snackbarTokens.viewportOffset}, 16px) + env(safe-area-inset-bottom, 0px))`,
  display: 'flex',
  justifyContent: 'center',
  pointerEvents: 'none',
  outline: 'none',
  [`&.${snackbarClasses.anchorTop}` as const]: {
    insetBlockEnd: 'auto',
    insetBlockStart: `calc(var(${snackbarTokens.viewportOffset}, 16px) + env(safe-area-inset-top, 0px))`,
  },
  [`&.${snackbarClasses.anchorLeft}` as const]: { justifyContent: 'flex-start' },
  [`&.${snackbarClasses.anchorRight}` as const]: { justifyContent: 'flex-end' },
} satisfies StyleObject;
const root = {
  ...nativeHidden,
  'fontFamily': `var(${snackbarTokens.fontFamily}, ${bodyMedium.fontFamily})`,
  'fontSize': `var(${snackbarTokens.fontSize}, ${bodyMedium.fontSize})`,
  'lineHeight': `var(${snackbarTokens.lineHeight}, ${bodyMedium.lineHeight})`,
  'fontWeight': `var(${snackbarTokens.fontWeight}, ${bodyMedium.fontWeight})`,
  'letterSpacing': `var(${snackbarTokens.letterSpacing}, ${bodyMedium.letterSpacing})`,
  'position': 'relative',
  'display': 'flex',
  'flexWrap': 'wrap',
  'alignItems': 'center',
  'gap': `var(${snackbarTokens.gap}, 8px)`,
  'boxSizing': 'border-box',
  'pointerEvents': 'auto',
  'minInlineSize': `min(var(${snackbarTokens.minWidth}, 344px), calc(100vw - var(${snackbarTokens.viewportGutter}, 16px) * 2))`,
  'maxInlineSize': `min(var(${snackbarTokens.maxWidth}, 560px), calc(100vw - var(${snackbarTokens.viewportGutter}, 16px) * 2))`,
  '--_snackbar-available-height': `calc(100dvh - 2 * var(${snackbarTokens.viewportOffset}, 16px) - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))`,
  'minBlockSize': `min(var(${snackbarTokens.minHeight}, 48px), var(--_snackbar-available-height))`,
  'maxBlockSize': 'var(--_snackbar-available-height)',
  'overflowY': 'auto',
  'overscrollBehavior': 'contain',
  'padding': `var(${snackbarTokens.padding}, 0 8px 0 16px)`,
  'borderRadius': `var(${snackbarTokens.borderRadius}, var(--md-sys-shape-corner-extra-small, 4px))`,
  'color': `var(${snackbarTokens.color}, ${color('inverseOnSurface')})`,
  'backgroundColor': `var(${snackbarTokens.containerColor}, ${color('inverseSurface')})`,
  'boxShadow': `var(${snackbarTokens.boxShadow}, 0 1px 3px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 2px 6px 2px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
  'opacity': 1,
  'transform': 'translateY(0)',
  'transition': `transform ${motion('spatial')}, opacity ${motion('effects')}`,
  '&[data-starting-style], &[data-ending-style]': { opacity: 0, transform: 'translateY(8px)' },
  '&:focus-visible': {
    outline: `var(${snackbarTokens.focusIndicatorWidth}, 2px) solid var(${snackbarTokens.focusIndicatorColor}, ${color('inversePrimary')})`,
    outlineOffset: `var(${snackbarTokens.focusIndicatorOffset}, 2px)`,
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    backgroundColor: 'Canvas',
    color: 'CanvasText',
    border: '1px solid CanvasText',
    boxShadow: 'none',
  },
} satisfies StyleObject;
const message = {
  margin: 0,
  font: 'inherit',
  color: 'inherit',
  paddingBlock: `var(${snackbarTokens.messagePaddingBlock}, 14px)`,
  minInlineSize: 0,
  overflowWrap: 'anywhere',
  flex: '1 1 auto',
} satisfies StyleObject;
const actions = {
  'display': 'flex',
  'flexWrap': 'wrap',
  'justifyContent': 'flex-end',
  'marginInlineStart': 'auto',
  'maxInlineSize': '100%',
  'alignItems': 'center',
  'gap': `var(${snackbarTokens.actionGap}, 8px)`,
  'flex': '0 0 auto',
  [`& > .${buttonClasses.text}` as const]: {
    'whiteSpace': 'normal',
    'overflowWrap': 'anywhere',
    'blockSize': 'auto',
    'minBlockSize': 'var(--_height)',
    '--_md3e-context-button-text-color': `var(${snackbarTokens.actionColor}, ${color('inversePrimary')})`,
    '--_md3e-context-button-disabled-label-color': `var(${snackbarTokens.actionColor}, ${color('inversePrimary')})`,
  },
  [`& > .${iconButtonClasses.root}` as const]: { '--_md3e-context-icon-button-icon-color': 'currentColor' },
  [`& > .${buttonClasses.text}:focus-visible` as const]: {
    outlineColor: `var(${buttonTokens.focusIndicatorColor}, ${color('inversePrimary')})`,
    outlineOffset: `var(${buttonTokens.focusIndicatorOffset}, -3px)`,
  },
  [`& > .${iconButtonClasses.root}:focus-visible > .${iconButtonClasses.container}` as const]: {
    outlineColor: `var(${iconButtonTokens.focusRingColor}, ${color('inversePrimary')})`,
    outlineOffset: `var(${iconButtonTokens.focusRingOffset}, 0px)`,
  },
  '@media (forced-colors: active)': {
    [`& > .${buttonClasses.text}` as const]: { color: 'LinkText' },
    [`& > .${iconButtonClasses.root}` as const]: { color: 'inherit' },
  },
} satisfies StyleObject;

export const snackbarPortal = css`
  ${portal}
`;
export const snackbarViewport = css`
  ${viewport}
`;
export const snackbarRoot = css`
  ${root}
`;
export const snackbarMessage = css`
  ${message}
`;
export const snackbarActions = css`
  ${actions}
`;
