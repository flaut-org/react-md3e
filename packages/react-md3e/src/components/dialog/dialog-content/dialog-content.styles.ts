import { css } from '@linaria/core';
import { color, typography } from '../../../styles/theme-tokens';
import { componentValue } from '../../../styles/component-value';
import type { StyleObject } from '../../../styles/style-object.types';
import { dialogActionsClasses } from '../dialog-actions/dialog-actions.classes';
import { dialogContentClasses } from './dialog-content.classes';
import { dialogContentTokens } from './dialog-content.tokens';

const contentTypography = typography('bodyMedium');
const contentStyles = {
  '--_dialog-content-effective-padding-block-start': componentValue([dialogContentTokens.paddingBlockStart], '0px'),
  'fontFamily': componentValue([dialogContentTokens.fontFamily], contentTypography.fontFamily),
  'fontSize': componentValue([dialogContentTokens.fontSize], contentTypography.fontSize),
  'lineHeight': componentValue([dialogContentTokens.lineHeight], contentTypography.lineHeight),
  'fontWeight': componentValue([dialogContentTokens.fontWeight], contentTypography.fontWeight),
  'letterSpacing': componentValue([dialogContentTokens.letterSpacing], contentTypography.letterSpacing),
  'minBlockSize': 0,
  'overflowY': 'auto',
  'overscrollBehavior': 'contain',
  'paddingBlockStart': 'var(--_dialog-content-effective-padding-block-start)',
  'paddingBlockEnd': componentValue([dialogContentTokens.paddingBlockEnd], '24px'),
  'paddingInline': componentValue([dialogContentTokens.paddingInline], '24px'),
  'color': componentValue([dialogContentTokens.color], color('onSurfaceVariant')),
  '&:first-child': {
    '--_dialog-content-effective-padding-block-start': componentValue([dialogContentTokens.paddingBlockStart], '24px'),
  },
  [`&.${dialogContentClasses.dividers}` as const]: {
    '--_dialog-content-effective-padding-block-start': componentValue([dialogContentTokens.paddingBlockStart], '16px'),
    'paddingBlockEnd': componentValue([dialogContentTokens.paddingBlockEnd], '16px'),
    'borderBlock': `${componentValue([dialogContentTokens.dividerWidth], '1px')} solid ${componentValue([dialogContentTokens.dividerColor], color('outlineVariant'))}`,
  },
  [`&:where(.${dialogContentClasses.dividers}) + .${dialogActionsClasses.root}` as const]: {
    '--_md3e-context-dialog-actions-padding-block-start': '24px',
    'paddingBlockStart': 'var(--_dialog-actions-effective-padding-block-start, 24px)',
  },
} satisfies StyleObject;

export const dialogContent = css`
  ${contentStyles}
`;
