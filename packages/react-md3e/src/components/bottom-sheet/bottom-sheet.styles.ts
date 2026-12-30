import { css } from '@linaria/core';
import { color, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { bottomSheetClasses } from './bottom-sheet.classes';
import { bottomSheetTokens } from './bottom-sheet.tokens';

const bodyTypography = typography('bodyLarge');
const skin = {
  [`&.${bottomSheetClasses.portal}.${bottomSheetClasses.modal}` as const]: {
    zIndex: `var(${bottomSheetTokens.zIndex}, 1400)`,
  },
  [`&.${bottomSheetClasses.backdrop}` as const]: {
    backgroundColor: `var(${bottomSheetTokens.backdropColor}, color-mix(in srgb, ${color('scrim')} 32%, transparent))`,
  },
  [`&.${bottomSheetClasses.viewport}.${bottomSheetClasses.modal}` as const]: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  [`&.${bottomSheetClasses.paper}` as const]: {
    'fontFamily': `var(${bottomSheetTokens.fontFamily}, ${bodyTypography.fontFamily})`,
    'fontSize': `var(${bottomSheetTokens.fontSize}, ${bodyTypography.fontSize})`,
    'lineHeight': `var(${bottomSheetTokens.lineHeight}, ${bodyTypography.lineHeight})`,
    'fontWeight': `var(${bottomSheetTokens.fontWeight}, ${bodyTypography.fontWeight})`,
    'letterSpacing': `var(${bottomSheetTokens.letterSpacing}, ${bodyTypography.letterSpacing})`,
    'color': `var(${bottomSheetTokens.color}, ${color('onSurface')})`,
    'backgroundColor': `var(${bottomSheetTokens.containerColor}, ${color('surfaceContainerLow')})`,
    'inlineSize': `var(${bottomSheetTokens.width}, 100%)`,
    'maxBlockSize': `var(${bottomSheetTokens.maxHeight}, calc(100dvh - 72px))`,
    'borderStartStartRadius': `var(${bottomSheetTokens.borderRadius}, var(--md-sys-shape-corner-extra-large, 28px))`,
    'borderStartEndRadius': `var(${bottomSheetTokens.borderRadius}, var(--md-sys-shape-corner-extra-large, 28px))`,
    '--md3e-sheet-offset': 'var(--drawer-swipe-movement-y, 0px)',
    'transform': 'translateY(clamp(0px, var(--md3e-sheet-offset), 100%))',
    '&[data-swiping]': { translate: '0 max(0px, -1 * var(--drawer-swipe-movement-y, 0px))' },
    'paddingBlockEnd': 'env(safe-area-inset-bottom, 0px)',
    '&[data-starting-style], &[data-ending-style]': { '--md3e-sheet-offset': '100%' },
    [`&.${bottomSheetClasses.standard}` as const]: {
      'maxBlockSize': `var(${bottomSheetTokens.maxHeight}, none)`,
      'borderRadius': `var(${bottomSheetTokens.standardBorderRadius}, var(${bottomSheetTokens.borderRadius}, var(--md-sys-shape-corner-large, 16px)))`,
      'borderStartStartRadius': `var(${bottomSheetTokens.standardBorderRadius}, var(${bottomSheetTokens.borderRadius}, var(--md-sys-shape-corner-extra-large, 28px)))`,
      'borderStartEndRadius': `var(${bottomSheetTokens.standardBorderRadius}, var(${bottomSheetTokens.borderRadius}, var(--md-sys-shape-corner-extra-large, 28px)))`,
      'transform': 'none',
      '&[data-starting-style], &[data-ending-style]': { '--md3e-sheet-offset': '0px', 'transform': 'none' },
    },
  },
  [`&.${bottomSheetClasses.paper}.${bottomSheetClasses.modal}` as const]: {
    overflowY: 'auto',
    overscrollBehavior: 'contain',
  },
  [`&.${bottomSheetClasses.paper}.${bottomSheetClasses.modal} > .${bottomSheetClasses.content}:not(:empty)` as const]: {
    boxSizing: 'content-box',
    minBlockSize: '1lh',
    overscrollBehaviorY: 'auto',
  },
  [`&.${bottomSheetClasses.dragHandle}` as const]: {
    blockSize: `var(${bottomSheetTokens.dragHandleHeight}, 48px)`,
  },
  [`&.${bottomSheetClasses.dragHandleIndicator}` as const]: {
    inlineSize: `var(${bottomSheetTokens.dragHandleIndicatorWidth}, 32px)`,
    blockSize: `var(${bottomSheetTokens.dragHandleIndicatorHeight}, 4px)`,
    borderRadius: `var(${bottomSheetTokens.dragHandleIndicatorBorderRadius}, 2px)`,
    backgroundColor: `var(${bottomSheetTokens.dragHandleIndicatorColor}, ${color('onSurfaceVariant')})`,
    opacity: `var(${bottomSheetTokens.dragHandleIndicatorOpacity}, 0.4)`,
  },
  [`&.${bottomSheetClasses.header}` as const]: {
    gap: `var(${bottomSheetTokens.headerGap}, 12px)`,
    padding: `var(${bottomSheetTokens.headerPadding}, 16px 24px 0)`,
  },
  [`&.${bottomSheetClasses.content}` as const]: {
    padding: `var(${bottomSheetTokens.contentPadding}, 24px)`,
  },
  [`&.${bottomSheetClasses.actions}` as const]: {
    gap: `var(${bottomSheetTokens.actionsGap}, 8px)`,
    padding: `var(${bottomSheetTokens.actionsPadding}, 16px 24px 24px)`,
  },
  '@media (min-width: 641px)': {
    [`&.${bottomSheetClasses.paper}.${bottomSheetClasses.modal}` as const]: {
      inlineSize: `var(${bottomSheetTokens.width}, min(640px, 100% - 112px))`,
      maxBlockSize: `var(${bottomSheetTokens.maxHeight}, calc(100dvh - 56px))`,
    },
  },
  '@media (forced-colors: active)': {
    [`&.${bottomSheetClasses.dragHandleIndicator}` as const]: {
      backgroundColor: 'CanvasText',
      forcedColorAdjust: 'none',
      opacity: 1,
    },
    [`&.${bottomSheetClasses.paper}` as const]: { backgroundColor: 'Canvas', color: 'CanvasText' },
  },
} satisfies StyleObject;

/** Loaded only by the BottomSheet boundary; the private Sheet owns shared behavior styles. */
export const bottomSheetSkin = css`
  ${skin}
`;
