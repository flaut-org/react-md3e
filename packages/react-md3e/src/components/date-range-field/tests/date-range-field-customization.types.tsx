import { DateRangeField, dateRangeFieldClasses, dateRangeFieldTokens } from '..';
import type { DateRangeFieldClassKey, DateRangeFieldTokenKey } from '..';
import { textFieldTokens } from '../../text-field/text-field.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';

export const rootClass: 'md3e-DateRangeField-root' = dateRangeFieldClasses.root;
export const fullWidthClass: DateRangeFieldClassKey = 'fullWidth';
export const rangeGap: DateRangeFieldTokenKey = 'fieldGap';
export const gapName: '--md-comp-date-range-field-field-gap' = dateRangeFieldTokens.fieldGap;
export const customized = (
  <DateRangeField
    fieldType="multi-input"
    fullWidth
    clearable
    slots={{ root: 'section' }}
    slotProps={{
      root: {
        className: dateRangeFieldClasses.root,
        style: {
          [dateRangeFieldTokens.fieldGap]: '20px',
          [textFieldTokens.labelFontSize]: '11px',
          [iconButtonTokens.iconSize]: '18px',
        },
      },
      textField: ({ position }) => ({
        slotProps: { root: (state) => ({ className: state.error ? 'invalid-range' : `range-${position}` }) },
      }),
      clearButton: { className: 'range-clear', onClick: (event) => event.preventDefault() },
      clearIcon: { className: 'range-clear-icon' },
    }}
  />
);

// @ts-expect-error Label floating is browser/TextField state, not range-owned state.
export const unknownClass: DateRangeFieldClassKey = 'focused';
// @ts-expect-error TextField owns label typography rather than a duplicate range token.
export const unknownToken: DateRangeFieldTokenKey = 'labelFontSize';
// @ts-expect-error Stable class maps are readonly literal constants.
dateRangeFieldClasses.root = 'consumer-root';
// @ts-expect-error Component token maps are readonly literal constants.
dateRangeFieldTokens.fieldGap = '--consumer-gap';
// @ts-expect-error Custom properties must not permit misspelled ordinary CSS properties.
export const misspelled = <DateRangeField slotProps={{ root: { style: { widht: '20rem' } } }} />;
