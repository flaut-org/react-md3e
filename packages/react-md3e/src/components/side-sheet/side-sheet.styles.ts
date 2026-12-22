import { css } from '@linaria/core';
import { color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { sideSheetClasses } from './side-sheet.classes';
import { sideSheetTokens } from './side-sheet.tokens';

const bodyTypography = typography('bodyLarge');
const skin = {
  [`&.${sideSheetClasses.portal}.${sideSheetClasses.modal}` as const]: {
    zIndex: `var(${sideSheetTokens.zIndex}, 1400)`,
  },
  [`&.${sideSheetClasses.backdrop}` as const]: {
    backgroundColor: `var(${sideSheetTokens.backdropColor}, color-mix(in srgb, ${color('scrim')} 32%, transparent))`,
  },
  [`&.${sideSheetClasses.viewport}.${sideSheetClasses.left}` as const]: { justifyContent: 'flex-start' },
  [`&.${sideSheetClasses.viewport}.${sideSheetClasses.right}` as const]: { justifyContent: 'flex-end' },
  [`&.${sideSheetClasses.paper}` as const]: {
    fontFamily: `var(${sideSheetTokens.fontFamily}, ${bodyTypography.fontFamily})`,
    fontSize: `var(${sideSheetTokens.fontSize}, ${bodyTypography.fontSize})`,
    lineHeight: `var(${sideSheetTokens.lineHeight}, ${bodyTypography.lineHeight})`,
    fontWeight: `var(${sideSheetTokens.fontWeight}, ${bodyTypography.fontWeight})`,
    letterSpacing: `var(${sideSheetTokens.letterSpacing}, ${bodyTypography.letterSpacing})`,
    color: `var(${sideSheetTokens.color}, ${color('onSurface')})`,
    backgroundColor: `var(${sideSheetTokens.containerColor}, ${color('surfaceContainerLow')})`,
    inlineSize: `var(${sideSheetTokens.width}, 360px)`,
    maxInlineSize: `var(${sideSheetTokens.maxWidth}, min(400px, calc(100vw - 16px)))`,
    blockSize: `var(${sideSheetTokens.height}, 100dvh)`,
    maxBlockSize: `var(${sideSheetTokens.maxHeight}, 100dvh)`,
  },
  [`&.${sideSheetClasses.paper}.${sideSheetClasses.left}` as const]: {
    '--md3e-sheet-offset': 'calc(-1 * var(--drawer-swipe-movement-x, 0px))',
    'transform': 'translateX(calc(-1 * clamp(0px, var(--md3e-sheet-offset), 100%)))',
    '&[data-swiping]': { translate: 'min(0px, -1 * var(--drawer-swipe-movement-x, 0px))' },
    'borderTopRightRadius': `var(${sideSheetTokens.borderRadius}, var(--md-sys-shape-corner-large, 16px))`,
    'borderBottomRightRadius': `var(${sideSheetTokens.borderRadius}, var(--md-sys-shape-corner-large, 16px))`,
    '&[data-starting-style], &[data-ending-style]': { '--md3e-sheet-offset': '100%' },
  },
  [`&.${sideSheetClasses.paper}.${sideSheetClasses.right}` as const]: {
    '--md3e-sheet-offset': 'var(--drawer-swipe-movement-x, 0px)',
    'transform': 'translateX(clamp(0px, var(--md3e-sheet-offset), 100%))',
    '&[data-swiping]': { translate: 'max(0px, -1 * var(--drawer-swipe-movement-x, 0px))' },
    'borderTopLeftRadius': `var(${sideSheetTokens.borderRadius}, var(--md-sys-shape-corner-large, 16px))`,
    'borderBottomLeftRadius': `var(${sideSheetTokens.borderRadius}, var(--md-sys-shape-corner-large, 16px))`,
    '&[data-starting-style], &[data-ending-style]': { '--md3e-sheet-offset': '100%' },
  },
  [`&.${sideSheetClasses.paper}.${sideSheetClasses.standard}` as const]: {
    'maxInlineSize': `var(${sideSheetTokens.maxWidth}, 100%)`,
    'blockSize': `var(${sideSheetTokens.height}, auto)`,
    'maxBlockSize': `var(${sideSheetTokens.maxHeight}, none)`,
    'transform': 'none',
    'borderRadius': `var(${sideSheetTokens.standardBorderRadius}, var(${sideSheetTokens.borderRadius}, var(--md-sys-shape-corner-large, 16px)))`,
    'flexShrink': 0,
    '&[data-starting-style], &[data-ending-style]': { '--md3e-sheet-offset': '0px', 'transform': 'none' },
  },
  [`&.${sideSheetClasses.header}` as const]: {
    gap: `var(${sideSheetTokens.headerGap}, 12px)`,
    padding: `var(${sideSheetTokens.headerPadding}, 16px 24px 0)`,
  },
  [`&.${sideSheetClasses.content}` as const]: { padding: `var(${sideSheetTokens.contentPadding}, 24px)` },
  [`&.${sideSheetClasses.actions}` as const]: {
    gap: `var(${sideSheetTokens.actionsGap}, 8px)`,
    padding: `var(${sideSheetTokens.actionsPadding}, 16px 24px 24px)`,
  },
  '@media (forced-colors: active)': {
    [`&.${sideSheetClasses.paper}` as const]: { backgroundColor: 'Canvas', color: 'CanvasText' },
  },
} satisfies StyleObject;

/** SideSheet-only presentation; shared Sheet keeps behavior/lifecycle styles. */
export const sideSheetSkin = css`
  ${skin}
`;
