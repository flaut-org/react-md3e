import { css } from '@linaria/core';
import { textFieldClasses } from '@flaut-travel/react-md3e';
import { textFieldTokens } from '@flaut-travel/react-md3e/text-field';

export const layout = css`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  padding: 32px;
`;

export const label = css`
  font-size: 11px;
  line-height: 12px;
  font-weight: 700;
`;

export const field = css`
  ${textFieldTokens.labelFontSize}: 18px;
  ${textFieldTokens.labelLineHeight}: 24px;
  ${textFieldTokens.labelFontWeight}: 700;

  .${textFieldClasses.inputLabel} {
    color: rgb(21, 31, 41);
  }
`;
