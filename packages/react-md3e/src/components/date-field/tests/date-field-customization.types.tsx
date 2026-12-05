import { DateField, dateFieldClasses, dateFieldTokens } from '..';
import type { DateFieldClassKey, DateFieldTokenKey } from '..';
import { textFieldTokens } from '../../text-field/text-field.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';

export const rootClass: 'md3e-DateField-root' = dateFieldClasses.root;
export const fullWidthClass: DateFieldClassKey = 'fullWidth';
export const transparentTokens: Readonly<Record<never, never>> = dateFieldTokens;
export const customized = (
  <DateField
    label="Departure"
    fullWidth
    clearable
    slots={{ root: 'section' }}
    slotProps={{
      root: {
        className: dateFieldClasses.root,
        style: { [textFieldTokens.labelFontSize]: '11px', [iconButtonTokens.iconSize]: '20px' },
      },
      textField: { slotProps: { root: (state) => ({ className: state.error ? 'invalid-field' : 'date-field' }) } },
      clearButton: { className: 'date-clear', onClick: (event) => event.preventDefault() },
      clearIcon: { className: 'date-clear-icon' },
    }}
  />
);

// @ts-expect-error TextField owns floating state; DateField does not mirror browser state.
export const unknownClass: DateFieldClassKey = 'focused';
// @ts-expect-error DateField delegates its skin; its token key union is never.
export const unknownToken: DateFieldTokenKey = 'labelFontSize';
// @ts-expect-error Stable class maps are readonly literal constants.
dateFieldClasses.root = 'consumer-root';
// @ts-expect-error The transparent token map does not expose speculative controls.
dateFieldTokens.labelFontSize = '--consumer-label';
// @ts-expect-error Custom-property support must not permit misspelled ordinary styles.
export const misspelled = <DateField slotProps={{ root: { style: { widht: '20rem' } } }} />;
