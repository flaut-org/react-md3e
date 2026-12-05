import { css } from '@linaria/core';
import type { StyleObject } from '../../styles/style-object.types';
import { dateFieldClasses } from '../date-field/date-field.classes';
import { dateRangeFieldClasses } from '../date-range-field/date-range-field.classes';
import { dateRangeFieldTokens } from '../date-range-field/date-range-field.tokens';
import { datePickerClasses } from '../date-picker/date-picker.classes';
import { dateRangePickerClasses } from '../date-range-picker/date-range-picker.classes';
import { textFieldClasses } from '../text-field/text-field.classes';

const fieldSelector = `& > .${textFieldClasses.root}` as const;
const fullWidthSelector =
  `&.${dateFieldClasses.fullWidth}, &.${dateRangeFieldClasses.fullWidth}, &.${datePickerClasses.fullWidth}, &.${dateRangePickerClasses.fullWidth}` as const;
const rangeSelector = `&.${dateRangeFieldClasses.root}` as const;
const trailingSelector = `& .${textFieldClasses.endAdornment}` as const;

const entryStyles = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '16px',
  minInlineSize: 0,
  inlineSize: 'fit-content',
  maxInlineSize: '100%',
  [fieldSelector]: { flex: '1 1 0', minInlineSize: 0 },
  [rangeSelector]: { gap: `var(${dateRangeFieldTokens.fieldGap}, 16px)` },
  [fullWidthSelector]: { inlineSize: '100%' },
  [trailingSelector]: { display: 'flex', alignItems: 'center' },
} satisfies StyleObject;

export const dateEntryRoot = css`
  ${entryStyles}
`;
