import { css } from '@linaria/core';
import { createDatePickerPanelStyles } from '../date-picker-panel/date-picker-panel-recipe.styles';
import { datePickerClasses } from './date-picker.classes';
import { datePickerTokens } from './date-picker.tokens';

const panelStyles = createDatePickerPanelStyles(datePickerClasses, datePickerTokens);

export const datePickerPanel = css`
  ${panelStyles}
`;
