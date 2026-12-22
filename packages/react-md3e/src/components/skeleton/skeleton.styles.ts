import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { skeletonClasses } from './skeleton.classes';
import { skeletonTokens } from './skeleton.tokens';

const styles = {
  ...nativeHidden,
  '--_skeleton-radius': '0px',
  'position': 'relative',
  'display': 'block',
  'blockSize': `var(${skeletonTokens.blockSize}, 1em)`,
  'overflow': 'hidden',
  'flexShrink': 0,
  'backgroundColor': `var(${skeletonTokens.containerColor}, color-mix(in srgb, ${color('onSurface')} 12%, transparent))`,
  'borderRadius': `var(${skeletonTokens.borderRadius}, var(--_skeleton-radius))`,
  [`&.${skeletonClasses.text}` as const]: {
    '--_skeleton-radius': 'var(--md-sys-shape-corner-extra-small, 4px)',
    'transform': 'scaleY(0.65)',
    'transformOrigin': 'center',
  },
  [`&.${skeletonClasses.rounded}` as const]: { '--_skeleton-radius': 'var(--md-sys-shape-corner-medium, 12px)' },
  [`&.${skeletonClasses.circular}` as const]: { '--_skeleton-radius': '50%' },
  [`&.${skeletonClasses.pulse}` as const]: {
    animation: `md3-skeleton-pulse var(${skeletonTokens.animationDuration}, 1.8s) ease-in-out infinite`,
  },
  [`&.${skeletonClasses.wave}::after` as const]: {
    content: "''",
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(90deg, transparent, var(${skeletonTokens.waveColor}, color-mix(in srgb, ${color('onSurface')} 8%, transparent)), transparent)`,
    animation: `md3-skeleton-wave var(${skeletonTokens.animationDuration}, 1.8s) linear infinite`,
  },
  '& > span': { display: 'contents', visibility: 'hidden' },
  '&:has(> span:not(:empty))': {
    blockSize: `var(${skeletonTokens.blockSize}, auto)`,
    transform: 'none',
  },
  '@keyframes md3-skeleton-pulse': { '0%': { opacity: 1 }, '50%': { opacity: 0.4 }, '100%': { opacity: 1 } },
  '@keyframes md3-skeleton-wave': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(100%)' } },
  '@media (prefers-reduced-motion: reduce)': {
    [`&.${skeletonClasses.root}, &.${skeletonClasses.root}::after` as const]: { animation: 'none' },
  },
  '@media (forced-colors: active)': { backgroundColor: 'Canvas', outline: '1px solid GrayText' },
} satisfies StyleObject;

export const skeletonRoot = css`
  ${styles}
`;
