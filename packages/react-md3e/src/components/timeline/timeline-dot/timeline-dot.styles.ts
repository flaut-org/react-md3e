import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { color } from '../../../styles/theme-tokens';
import { timelineDotClasses } from './timeline-dot.classes';
import { timelineDotTokens } from './timeline-dot.tokens';

const styles = {
  '--_md3e-timeline-dot-paint': color('outline'),
  '--_md3e-timeline-dot-on-paint': color('surface'),
  'display': 'grid',
  'gridAutoFlow': 'column',
  'alignItems': 'center',
  'justifyItems': 'center',
  'justifyContent': 'center',
  'aspectRatio': '1',
  'alignSelf': 'center',
  'flexShrink': 0,
  'boxSizing': 'border-box',
  'minInlineSize': `var(${timelineDotTokens.size}, 12px)`,
  // The automatic content minimum lets the ratio grow both axes around tall glyphs/icons.
  'minBlockSize': 'auto',
  'padding': `var(${timelineDotTokens.padding}, 4px)`,
  'marginBlock': `var(${timelineDotTokens.blockMargin}, 11px)`,
  'borderWidth': `var(${timelineDotTokens.borderWidth}, 2px)`,
  'borderStyle': 'solid',
  'borderRadius': '50%',
  'borderColor': `var(${timelineDotTokens.borderColor}, transparent)`,
  'backgroundColor': `var(${timelineDotTokens.backgroundColor}, var(--_md3e-timeline-dot-paint))`,
  'color': `var(${timelineDotTokens.color}, var(--_md3e-timeline-dot-on-paint))`,
  'boxShadow': `var(${timelineDotTokens.shadow}, none)`,
  [`&.${timelineDotClasses.colorPrimary}` as const]: {
    '--_md3e-timeline-dot-paint': color('primary'),
    '--_md3e-timeline-dot-on-paint': color('onPrimary'),
  },
  [`&.${timelineDotClasses.colorSecondary}` as const]: {
    '--_md3e-timeline-dot-paint': color('secondary'),
    '--_md3e-timeline-dot-on-paint': color('onSecondary'),
  },
  [`&.${timelineDotClasses.colorError}` as const]: {
    '--_md3e-timeline-dot-paint': color('error'),
    '--_md3e-timeline-dot-on-paint': color('onError'),
  },
  [`&.${timelineDotClasses.colorInfo}` as const]: {
    '--_md3e-timeline-dot-paint': 'light-dark(#00639b, #95ccff)',
    '--_md3e-timeline-dot-on-paint': 'light-dark(#ffffff, #001d33)',
  },
  [`&.${timelineDotClasses.colorSuccess}` as const]: {
    '--_md3e-timeline-dot-paint': 'light-dark(#386a20, #9cd67d)',
    '--_md3e-timeline-dot-on-paint': 'light-dark(#ffffff, #0d2000)',
  },
  [`&.${timelineDotClasses.colorWarning}` as const]: {
    '--_md3e-timeline-dot-paint': 'light-dark(#7e5700, #fabd00)',
    '--_md3e-timeline-dot-on-paint': 'light-dark(#ffffff, #281900)',
  },
  [`&.${timelineDotClasses.outlined}, &.${timelineDotClasses.colorInherit}` as const]: {
    borderColor: `var(${timelineDotTokens.borderColor}, var(--_md3e-timeline-dot-paint))`,
    backgroundColor: `var(${timelineDotTokens.backgroundColor}, transparent)`,
    color: `var(${timelineDotTokens.color}, var(--_md3e-timeline-dot-paint))`,
  },
  [`&.${timelineDotClasses.colorInherit}` as const]: {
    '--_md3e-timeline-dot-paint': 'currentColor',
    'color': `var(${timelineDotTokens.color}, inherit)`,
  },
  '@media (forced-colors: active)': {
    borderColor: 'CanvasText',
    backgroundColor: 'CanvasText',
    color: 'Canvas',
    boxShadow: 'none',
    [`&.${timelineDotClasses.filled}:not(.${timelineDotClasses.colorInherit})` as const]: {
      // The paired system colors honor the user's palette; UA backplates otherwise hide text icons.
      forcedColorAdjust: 'none',
    },
    [`&.${timelineDotClasses.outlined}, &.${timelineDotClasses.colorInherit}` as const]: {
      borderColor: 'CanvasText',
      backgroundColor: 'Canvas',
      color: 'CanvasText',
    },
  },
} satisfies StyleObject;

export const timelineDotRoot = css`
  ${styles}
`;
