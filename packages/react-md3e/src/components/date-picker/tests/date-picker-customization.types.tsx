import { DatePicker, datePickerClasses, datePickerTokens } from '..';
import type { DatePickerClassKey, DatePickerTokenKey } from '..';
import { textFieldTokens } from '../../text-field/text-field.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';

export const nativeClass: 'md3e-DatePicker-layout' = datePickerClasses.layout;
export const widthToken: '--md-comp-date-picker-container-width' = datePickerTokens.containerWidth;
export const resolvedState: DatePickerClassKey = 'fullScreen';
export const designControl: DatePickerTokenKey = 'toolbarPadding';
export const customized = (
  <DatePicker
    label="Departure"
    fullWidth
    clearable
    slots={{ root: 'section', layout: 'article', toolbar: 'header', content: 'section', actionBar: 'footer' }}
    slotProps={{
      root: { style: { [textFieldTokens.labelFontSize]: '12px', [iconButtonTokens.iconSize]: '20px' } },
      layout: { className: 'popup-skin', style: { [datePickerTokens.containerColor]: '#123456' } },
      toolbar: { style: { [datePickerTokens.toolbarPadding]: '20px' } },
      textField: { slotProps: { root: (state) => ({ className: state.error ? 'invalid-field' : 'field' }) } },
      openPickerButton: { className: 'opener', onClick: (event) => event.preventDefault() },
    }}
  />
);

// @ts-expect-error Browser focus state belongs to the existing primitive, not a mirrored picker class.
export const unknownClass: DatePickerClassKey = 'focused';
// @ts-expect-error The field visual owner is TextField; Picker does not duplicate its label controls.
export const unknownToken: DatePickerTokenKey = 'labelFontSize';
// @ts-expect-error Class maps preserve readonly literal values.
datePickerClasses.layout = 'consumer-layout';
// @ts-expect-error Token maps preserve readonly literal values.
datePickerTokens.containerWidth = '--consumer-width';
// @ts-expect-error Custom-property support must still reject misspelled native styles.
export const misspelled = <DatePicker slotProps={{ layout: { style: { widht: '400px' } } }} />;
