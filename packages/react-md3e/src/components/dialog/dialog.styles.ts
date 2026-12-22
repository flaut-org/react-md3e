import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { motion, breakpoint, color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { dialogClasses } from './dialog.classes';
import { dialogTokens } from './dialog.tokens';
import { dialogTitleClasses } from './dialog-title/dialog-title.classes';
import { dialogContentClasses } from './dialog-content/dialog-content.classes';
import { dialogActionsClasses } from './dialog-actions/dialog-actions.classes';

const portalStyles = {
  position: 'relative',
  zIndex: `var(${dialogTokens.zIndex}, 1300)`,
  isolation: 'isolate',
} satisfies StyleObject;

export const dialogPortal = css`
  ${portalStyles}
`;

const backdropStyles = {
  'position': 'fixed',
  'inset': 0,
  'backgroundColor': `var(${dialogTokens.backdropColor}, color-mix(in srgb, ${color('scrim')} 32%, transparent))`,
  'opacity': 1,
  'transition': `opacity ${motion('effects')}`,
  '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
  '&[data-closed]': { pointerEvents: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;

export const dialogBackdrop = css`
  ${backdropStyles}
`;

const viewportStyles = {
  'position': 'fixed',
  'inset': 0,
  'display': 'flex',
  '&[hidden]': { display: 'none' },
  'alignItems': 'center',
  'justifyContent': 'center',
  'boxSizing': 'border-box',
  'padding': `var(${dialogTokens.viewportPadding}, clamp(24px, calc(24px + 100vi - ${breakpoint('sm')}), 56px))`,
  'minBlockSize': 0,
  'overflow': 'hidden',
  'overscrollBehavior': 'contain',
  [`&.${dialogClasses.scrollBody}` as const]: { alignItems: 'flex-start', overflowY: 'auto' },
  [`&.${dialogClasses.fullScreen}` as const]: {
    padding: `var(${dialogTokens.viewportPadding}, 0px)`,
    alignItems: 'stretch',
  },
} satisfies StyleObject;

export const dialogViewport = css`
  ${viewportStyles}
`;

const bodyTypography = typography('bodyMedium');
const fullScreenTitleTypography = typography('titleLarge');
const maxWidth = `var(${dialogTokens.maxWidth}, var(--_dialog-max-width, 560px))`;
const popupStyles = {
  'fontFamily': `var(${dialogTokens.fontFamily}, ${bodyTypography.fontFamily})`,
  'fontSize': `var(${dialogTokens.fontSize}, ${bodyTypography.fontSize})`,
  'lineHeight': `var(${dialogTokens.lineHeight}, ${bodyTypography.lineHeight})`,
  'fontWeight': `var(${dialogTokens.fontWeight}, ${bodyTypography.fontWeight})`,
  'letterSpacing': `var(${dialogTokens.letterSpacing}, ${bodyTypography.letterSpacing})`,
  'position': 'relative',
  'display': 'flex',
  'flexDirection': 'column',
  '&[hidden]': { display: 'none' },
  'boxSizing': 'border-box',
  'flexShrink': 0,
  '--_dialog-max-width': '560px',
  'minInlineSize': `min(var(${dialogTokens.minWidth}, 280px), ${maxWidth}, 100%)`,
  'maxInlineSize': `min(${maxWidth}, 100%)`,
  'inlineSize': `var(${dialogTokens.width}, fit-content)`,
  'maxBlockSize': `var(${dialogTokens.maxHeight}, 100%)`,
  'overflow': 'hidden',
  'borderRadius': `var(${dialogTokens.borderRadius}, var(--md-sys-shape-corner-extra-large, 28px))`,
  'backgroundColor': `var(${dialogTokens.containerColor}, ${color('surfaceContainerHigh')})`,
  'color': `var(${dialogTokens.color}, ${color('onSurface')})`,
  'boxShadow': `var(${dialogTokens.boxShadow}, 0 1px 3px color-mix(in srgb, ${color('shadow')} 30%, transparent), 0 4px 8px 3px color-mix(in srgb, ${color('shadow')} 15%, transparent))`,
  'outline': 'none',
  'opacity': 1,
  'transform': 'translateY(0) scale(1)',
  'transition': `opacity ${motion('effects')}, transform ${motion('spatial', 'default')}`,
  'overflowWrap': 'anywhere',
  '&[data-starting-style], &[data-ending-style]': { opacity: 0, transform: 'translateY(8px) scale(0.96)' },
  // xs is the zero-width range; use MUI's 444px dialog floor for that named cap.
  [`&.${dialogClasses.maxWidthXs}` as const]: { '--_dialog-max-width': `max(444px, ${breakpoint('xs')})` },
  [`&.${dialogClasses.maxWidthSm}` as const]: { '--_dialog-max-width': breakpoint('sm') },
  [`&.${dialogClasses.maxWidthMd}` as const]: { '--_dialog-max-width': breakpoint('md') },
  [`&.${dialogClasses.maxWidthLg}` as const]: { '--_dialog-max-width': breakpoint('lg') },
  [`&.${dialogClasses.maxWidthXl}` as const]: { '--_dialog-max-width': breakpoint('xl') },
  [`&.${dialogClasses.maxWidthFalse}` as const]: { '--_dialog-max-width': '100%' },
  [`&.${dialogClasses.fullWidth}` as const]: { inlineSize: `var(${dialogTokens.width}, 100%)` },
  [`&.${dialogClasses.scrollPaper}` as const]: { overflowY: 'auto', overscrollBehavior: 'contain' },
  [`&.${dialogClasses.scrollPaper} > .${dialogContentClasses.root}:not(:empty)` as const]: {
    boxSizing: 'content-box',
    minBlockSize: '1lh',
    overscrollBehaviorY: 'auto',
  },
  [`&.${dialogClasses.scrollBody}` as const]: {
    maxBlockSize: `var(${dialogTokens.maxHeight}, none)`,
    marginBlock: 'auto',
  },
  [`&.${dialogClasses.scrollBody} > .${dialogContentClasses.root}` as const]: { overflowY: 'visible', flexShrink: 0 },
  [`&.${dialogClasses.fullScreen}` as const]: {
    inlineSize: `var(${dialogTokens.width}, 100%)`,
    maxInlineSize: 'none',
    blockSize: '100%',
    minBlockSize: '100%',
    maxBlockSize: `var(${dialogTokens.maxHeight}, 100%)`,
    borderRadius: `var(${dialogTokens.fullScreenBorderRadius}, var(${dialogTokens.borderRadius}, 0px))`,
    boxShadow: `var(${dialogTokens.fullScreenBoxShadow}, var(${dialogTokens.boxShadow}, none))`,
  },
  [`&.${dialogClasses.fullScreen} > .${dialogTitleClasses.root}` as const]: {
    ...nativeHidden,
    '--_md3e-context-dialog-title-font-family': fullScreenTitleTypography.fontFamily,
    '--_md3e-context-dialog-title-font-size': fullScreenTitleTypography.fontSize,
    '--_md3e-context-dialog-title-line-height': fullScreenTitleTypography.lineHeight,
    '--_md3e-context-dialog-title-font-weight': fullScreenTitleTypography.fontWeight,
    '--_md3e-context-dialog-title-letter-spacing': fullScreenTitleTypography.letterSpacing,
    '--_md3e-context-dialog-title-min-height': '56px',
    '--_md3e-context-dialog-title-gap': '8px',
    '--_md3e-context-dialog-title-padding-block': '4px',
    'fontFamily': `var(--_dialog-title-effective-font-family, ${fullScreenTitleTypography.fontFamily})`,
    'fontSize': `var(--_dialog-title-effective-font-size, ${fullScreenTitleTypography.fontSize})`,
    'lineHeight': `var(--_dialog-title-effective-line-height, ${fullScreenTitleTypography.lineHeight})`,
    'fontWeight': `var(--_dialog-title-effective-font-weight, ${fullScreenTitleTypography.fontWeight})`,
    'letterSpacing': `var(--_dialog-title-effective-letter-spacing, ${fullScreenTitleTypography.letterSpacing})`,
    'display': 'flex',
    'alignItems': 'center',
    'gap': 'var(--_dialog-title-effective-gap, 8px)',
    'minBlockSize': 'var(--_dialog-title-effective-min-height, 56px)',
    'paddingBlock': 'var(--_dialog-title-effective-padding-block, 4px)',
  },
  [`&.${dialogClasses.fullScreen} > .${dialogActionsClasses.root}` as const]: {
    '--_md3e-context-dialog-actions-min-height': '56px',
    '--_md3e-context-dialog-actions-padding-block': '4px',
    '--_md3e-context-dialog-actions-padding-block-start': '4px',
    '--_md3e-context-dialog-actions-padding-block-end': '4px',
    'minBlockSize': 'var(--_dialog-actions-effective-min-height, 56px)',
    'paddingBlock': 'var(--_dialog-actions-effective-padding-block, 4px)',
  },
  [`&.${dialogClasses.fullScreen} > .${dialogContentClasses.root}` as const]: {
    '--_md3e-context-dialog-content-padding-block-start': '24px',
    'flexGrow': 1,
    'paddingBlockStart': 'var(--_dialog-content-effective-padding-block-start, 24px)',
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': { border: '1px solid CanvasText' },
} satisfies StyleObject;

export const dialogPopup = css`
  ${popupStyles}
`;
