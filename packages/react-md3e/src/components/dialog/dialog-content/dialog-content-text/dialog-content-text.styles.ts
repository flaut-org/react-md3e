import { css } from '@linaria/core';
import { color, typography } from '../../../../styles/theme-tokens';
import { componentValue } from '../../../../styles/component-value';
import type { StyleObject } from '../../../../styles/style-object.types';
import { dialogContentTextTokens } from './dialog-content-text.tokens';

const contentTextTypography = typography('bodyMedium');
const contentTextStyles = {
  fontFamily: componentValue([dialogContentTextTokens.fontFamily], contentTextTypography.fontFamily),
  fontSize: componentValue([dialogContentTextTokens.fontSize], contentTextTypography.fontSize),
  lineHeight: componentValue([dialogContentTextTokens.lineHeight], contentTextTypography.lineHeight),
  fontWeight: componentValue([dialogContentTextTokens.fontWeight], contentTextTypography.fontWeight),
  letterSpacing: componentValue([dialogContentTextTokens.letterSpacing], contentTextTypography.letterSpacing),
  margin: componentValue([dialogContentTextTokens.margin], '0px'),
  color: componentValue([dialogContentTextTokens.color], color('onSurfaceVariant')),
} satisfies StyleObject;

export const dialogContentText = css`
  ${contentTextStyles}
`;
