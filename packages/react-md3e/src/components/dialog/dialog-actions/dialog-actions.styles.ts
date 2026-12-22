import { css } from '@linaria/core';
import { nativeHidden } from '../../../styles/native-hidden';
import { componentValue } from '../../../styles/component-value';
import type { StyleObject } from '../../../styles/style-object.types';
import { dialogActionsClasses } from './dialog-actions.classes';
import { dialogActionsTokens } from './dialog-actions.tokens';

const actionsStyles = {
  ...nativeHidden,
  '--_dialog-actions-effective-min-height': componentValue([dialogActionsTokens.minHeight], 'auto'),
  '--_dialog-actions-effective-padding-block-start': componentValue(
    [dialogActionsTokens.paddingBlockStart, dialogActionsTokens.paddingBlock],
    '0px',
  ),
  '--_dialog-actions-effective-padding-block-end': componentValue(
    [dialogActionsTokens.paddingBlockEnd, dialogActionsTokens.paddingBlock],
    '24px',
  ),
  '--_dialog-actions-effective-padding-block':
    'var(--_dialog-actions-effective-padding-block-start) var(--_dialog-actions-effective-padding-block-end)',
  'display': 'flex',
  'flexWrap': 'wrap-reverse',
  'justifyContent': `var(${dialogActionsTokens.justifyContent}, flex-end)`,
  'alignItems': `var(${dialogActionsTokens.alignItems}, center)`,
  'flexShrink': 0,
  'minBlockSize': 'var(--_dialog-actions-effective-min-height)',
  'gap': `var(${dialogActionsTokens.gap}, 8px)`,
  'paddingInline': `var(${dialogActionsTokens.paddingInline}, 24px)`,
  'paddingBlockStart': 'var(--_dialog-actions-effective-padding-block-start)',
  'paddingBlockEnd': 'var(--_dialog-actions-effective-padding-block-end)',
  'boxSizing': 'border-box',
  '&:first-child': {
    '--_dialog-actions-effective-padding-block-start': componentValue(
      [dialogActionsTokens.paddingBlockStart, dialogActionsTokens.paddingBlock],
      '24px',
    ),
  },
  [`&.${dialogActionsClasses.stacked}` as const]: {
    flexDirection: 'column-reverse',
    alignItems: `var(${dialogActionsTokens.alignItems}, flex-end)`,
    flexWrap: 'nowrap',
  },
} satisfies StyleObject;

export const dialogActions = css`
  ${actionsStyles}
`;
