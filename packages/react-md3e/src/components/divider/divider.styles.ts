import { css } from '@linaria/core';
import { color } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { dividerClasses } from './divider.classes';
import { dividerTokens } from './divider.tokens';

const styles = {
  'margin': 0,
  'border': 0,
  'boxSizing': 'border-box',
  'backgroundColor': `var(${dividerTokens.color}, ${color('outlineVariant')})`,
  'flexShrink': 0,
  [`&.${dividerClasses.horizontal}` as const]: {
    blockSize: `var(${dividerTokens.thickness}, 1px)`,
    inlineSize: 'auto',
    alignSelf: 'stretch',
  },
  [`&.${dividerClasses.vertical}` as const]: {
    inlineSize: `var(${dividerTokens.thickness}, 1px)`,
    blockSize: 'calc(100% - var(--_divider-insets, 0px))',
    alignSelf: 'stretch',
  },
  [`&.${dividerClasses.flexItem}.${dividerClasses.vertical}` as const]: { blockSize: 'auto' },
  [`&.${dividerClasses.inset}.${dividerClasses.horizontal}` as const]: {
    marginInlineStart: `var(${dividerTokens.insetSize}, 16px)`,
  },
  [`&.${dividerClasses.middle}.${dividerClasses.horizontal}` as const]: {
    marginInline: `var(${dividerTokens.insetSize}, 16px)`,
  },
  [`&.${dividerClasses.inset}.${dividerClasses.vertical}` as const]: {
    '--_divider-insets': `var(${dividerTokens.insetSize}, 16px)`,
    'marginBlockStart': `var(${dividerTokens.insetSize}, 16px)`,
  },
  [`&.${dividerClasses.middle}.${dividerClasses.vertical}` as const]: {
    '--_divider-insets': `calc(2 * var(${dividerTokens.insetSize}, 16px))`,
    'marginBlock': `var(${dividerTokens.insetSize}, 16px)`,
  },
  '@media (forced-colors: active)': { backgroundColor: 'CanvasText', forcedColorAdjust: 'none' },
} satisfies StyleObject;

export const dividerRoot = css`
  ${styles}
`;
