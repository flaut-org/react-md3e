import { css } from '@linaria/core';
import { conditionalMotion, panelDuration, panelTransition } from '../../styles/bounded-motion';
import { color, typography, motion, motionEasing } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { bottomSheetClasses } from '../bottom-sheet/bottom-sheet.classes';

const portal = { position: 'relative', zIndex: 1400, isolation: 'isolate' } satisfies StyleObject;
const backdrop = {
  'position': 'fixed',
  'inset': 0,
  'backgroundColor': `color-mix(in srgb, ${color('scrim')} 32%, transparent)`,
  'opacity': 1,
  'transition': `opacity ${motion('effects', 'default')}`,
  '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
} satisfies StyleObject;
const viewport = {
  'position': 'fixed',
  'inset': 0,
  'direction': 'ltr',
  'display': 'flex',
  'alignItems': 'stretch',
  'pointerEvents': 'none',
  'overflow': 'clip',
  'paddingBlockEnd': 'var(--drawer-keyboard-inset, 0px)',
  'boxSizing': 'border-box',
  '&[hidden]': { display: 'none' },
} satisfies StyleObject;
const offsetTransition = `--md3e-sheet-offset ${panelDuration} ${motionEasing('spatial', 'default')}`;
const popup = {
  ...typography('bodyLarge'),
  '@property --md3e-sheet-offset': { syntax: '"<length-percentage>"', inherits: 'false', initialValue: '0px' },
  '--md3e-sheet-offset': '0px',
  'display': 'flex',
  'flexDirection': 'column',
  'pointerEvents': 'auto',
  'position': 'relative',
  'boxSizing': 'border-box',
  'minInlineSize': 0,
  'outline': 'none',
  'color': color('onSurface'),
  'backgroundColor': color('surfaceContainerLow'),
  'overflow': 'hidden',
  'maxBlockSize': '100dvh',
  'transition': offsetTransition,
  [conditionalMotion]: { transition: panelTransition(offsetTransition) },
  '&[hidden]': { display: 'none' },
  // Base UI starts dismissal and measures the popup before clearing data-swiping.
  // Keep the exit transition enabled during that overlap, not just after the next render.
  '&[data-swiping]:not([data-ending-style])': { transition: 'none', userSelect: 'none' },
  [`&.${bottomSheetClasses.standard}` as const]: {
    'maxInlineSize': '100%',
    'blockSize': 'auto',
    'maxBlockSize': 'none',
    'transform': 'none',
    'borderRadius': 'var(--md-sys-shape-corner-large, 16px)',
    'flexShrink': 0,
    '&[data-starting-style], &[data-ending-style]': { '--md3e-sheet-offset': '0px', 'transform': 'none' },
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': { backgroundColor: 'Canvas', color: 'CanvasText', border: '1px solid CanvasText' },
} satisfies StyleObject;
const handle = {
  display: 'grid',
  placeItems: 'center',
  blockSize: 48,
  flex: '0 0 auto',
  touchAction: 'none',
} satisfies StyleObject;
const handleIndicator = {
  inlineSize: 32,
  blockSize: 4,
  borderRadius: 2,
  backgroundColor: color('onSurfaceVariant'),
  opacity: 0.4,
} satisfies StyleObject;
const header = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  padding: '16px 24px 0',
  flex: '0 0 auto',
  minInlineSize: 0,
} satisfies StyleObject;
const headerContent = { minInlineSize: 0 } satisfies StyleObject;
const content = {
  padding: 24,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  minBlockSize: 0,
  flex: '1 1 auto',
} satisfies StyleObject;
const actions = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '16px 24px 24px',
  flex: '0 0 auto',
} satisfies StyleObject;
const close = { marginInlineEnd: -12, flexShrink: 0 } satisfies StyleObject;

export const sheetPortal = css`
  ${portal}
`;
export const sheetBackdrop = css`
  ${backdrop}
`;
export const sheetViewport = css`
  ${viewport}
`;
export const sheetPopup = css`
  ${popup}
`;
export const sheetHandle = css`
  ${handle}
`;
export const sheetHandleIndicator = css`
  ${handleIndicator}
`;
export const sheetHeader = css`
  ${header}
`;
export const sheetHeaderContent = css`
  ${headerContent}
`;
export const sheetContent = css`
  ${content}
`;
export const sheetActions = css`
  ${actions}
`;
export const sheetClose = css`
  ${close}
`;

const inline = { display: 'contents' } satisfies StyleObject;

export const sheetInline = css`
  ${inline}
`;
