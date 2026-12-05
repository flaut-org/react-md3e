import { DateRangePicker, dateRangePickerClasses, dateRangePickerTokens } from '..';
import type { DateRangePickerClassKey, DateRangePickerTokenKey } from '..';
import { textFieldTokens } from '../../text-field/text-field.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';

export const nativeClass: 'md3e-DateRangePicker-monthNavigation' = dateRangePickerClasses.monthNavigation;
export const gapToken: '--md-comp-date-range-picker-field-gap' = dateRangePickerTokens.fieldGap;
export const resolvedState: DateRangePickerClassKey = 'fullScreen';
export const designControl: DateRangePickerTokenKey = 'monthNavigationPaddingInline';
export const customized = (
  <DateRangePicker
    fieldType="multi-input"
    fullWidth
    clearable
    slots={{ root: 'section', layout: 'article', monthNavigation: 'nav', content: 'section', actionBar: 'footer' }}
    slotProps={{
      root: {
        className: 'range-fields',
        style: { [dateRangePickerTokens.fieldGap]: '20px', [textFieldTokens.labelFontSize]: '12px' },
      },
      layout: { className: 'popup-skin', style: { [dateRangePickerTokens.containerColor]: '#123456' } },
      monthNavigation: { style: { [dateRangePickerTokens.monthNavigationPaddingInline]: '20px' } },
      previousMonthsButton: { style: { [iconButtonTokens.iconSize]: '20px' } },
      textField: ({ position }) => ({ slotProps: { root: { className: `endpoint-${position}` } } }),
      day: ({ day }) => ({ className: 'trip-day', title: day.toString(), style: { '--consumer-day': 'red' } }),
    }}
  />
);

// @ts-expect-error Browser focus remains owned by the existing primitive, not mirrored picker state.
export const unknownClass: DateRangePickerClassKey = 'focused';
// @ts-expect-error TextField owns label typography; the picker does not duplicate its controls.
export const unknownToken: DateRangePickerTokenKey = 'labelFontSize';
// @ts-expect-error Literal class maps remain readonly.
dateRangePickerClasses.monthNavigation = 'consumer-nav';
// @ts-expect-error Literal token maps remain readonly.
dateRangePickerTokens.fieldGap = '--consumer-gap';
// @ts-expect-error Custom properties must not permit misspelled ordinary style properties.
export const misspelled = <DateRangePicker slotProps={{ layout: { style: { widht: '400px' } } }} />;
