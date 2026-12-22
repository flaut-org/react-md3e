import { css } from '@linaria/core';
import { nativeHidden } from '../../../styles/native-hidden';
import type { StyleObject } from '../../../styles/style-object.types';
import { toolbarOverflowClasses } from './toolbar-overflow.classes';
import { toolbarOverflowTokens } from './toolbar-overflow.tokens';

const rootStyles = {
  ...nativeHidden,
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  flex: '0 1 auto',
  inlineSize: 'var(--_toolbar-overflow-size, max-content)',
  maxInlineSize: '100%',
  minInlineSize: 0,
  gap: `var(${toolbarOverflowTokens.itemSpacing}, var(--_toolbar-gap, 4px))`,
  overflowX: 'auto',
  overscrollBehavior: 'contain',
  scrollbarWidth: 'thin',
  [`&.${toolbarOverflowClasses.vertical}` as const]: {
    flexDirection: 'column',
    inlineSize: 'auto',
    blockSize: 'var(--_toolbar-overflow-size, max-content)',
    maxBlockSize: '100%',
    minBlockSize: 0,
    overflowY: 'auto',
    overflowX: 'hidden',
  },
  [`& > .${toolbarOverflowClasses.action}` as const]: {
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    inlineSize: 'max-content',
    blockSize: 'max-content',
  },
  [`& > .${toolbarOverflowClasses.overflowed}` as const]: {
    position: 'absolute',
    visibility: 'hidden',
    pointerEvents: 'none',
    inlineSize: 'max-content',
    blockSize: 'max-content',
    inset: 0,
  },
  [`& > .${toolbarOverflowClasses.triggerContainer}` as const]: { display: 'flex', flexShrink: 0 },
  [`&.${toolbarOverflowClasses.vertical} > .${toolbarOverflowClasses.action}` as const]: {
    minBlockSize: `var(${toolbarOverflowTokens.verticalActionMinBlockSize}, 48px)`,
  },
  [`& > .${toolbarOverflowClasses.triggerContainer}.${toolbarOverflowClasses.empty}` as const]: {
    visibility: 'hidden',
  },
} satisfies StyleObject;

export const toolbarOverflow = css`
  ${rootStyles}
`;
