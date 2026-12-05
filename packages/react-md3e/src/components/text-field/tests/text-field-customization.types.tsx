import type { CSSProperties } from 'react';
import { TextField } from '../text-field.component';
import { textFieldClasses } from '../text-field.classes';
import type { TextFieldClassKey } from '../text-field.classes';
import { textFieldTokens } from '../text-field.tokens';
import type { TextFieldTokenKey } from '../text-field.tokens';

export const labelClass: TextFieldClassKey = 'inputLabel';
export const labelToken: TextFieldTokenKey = 'labelFontSize';
export const customProperties: CSSProperties &
  Record<(typeof textFieldTokens)[typeof labelToken | 'floatingLabelLineHeight'], string> = {
  [textFieldTokens.labelFontSize]: '11px',
  [textFieldTokens.floatingLabelLineHeight]: '20px',
};
export const field = (
  <TextField
    label="Destination"
    slotProps={{
      root: { style: customProperties },
      inputLabel: { className: textFieldClasses[labelClass] },
    }}
  />
);

// @ts-expect-error Class keys are limited to documented native parts/render-known states.
export const invalidClass: TextFieldClassKey = 'floating';
// @ts-expect-error Token keys are limited to the component's public design controls.
export const invalidToken: TextFieldTokenKey = 'privateColumn';
// @ts-expect-error Class maps are readonly literal contracts.
textFieldClasses.inputLabel = 'consumer-label';
// @ts-expect-error Token maps are readonly literal contracts.
textFieldTokens.labelFontSize = '--consumer-size';
