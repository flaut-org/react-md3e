/** Stable semantic parts and render-known states; private Linaria hashes are not public API. */
export const textFieldClasses = {
  root: 'md3e-TextField-root',
  input: 'md3e-TextField-input',
  htmlInput: 'md3e-TextField-htmlInput',
  inputLabel: 'md3e-TextField-inputLabel',
  formHelperText: 'md3e-TextField-formHelperText',
  startAdornment: 'md3e-TextField-startAdornment',
  endAdornment: 'md3e-TextField-endAdornment',
  notchedOutline: 'md3e-TextField-notchedOutline',
  notch: 'md3e-TextField-notch',
  notchText: 'md3e-TextField-notchText',
  filled: 'md3e-TextField-filled',
  outlined: 'md3e-TextField-outlined',
  error: 'md3e-TextField-error',
  disabled: 'md3e-TextField-disabled',
  fullWidth: 'md3e-TextField-fullWidth',
  hasLabel: 'md3e-TextField-hasLabel',
  hasStartAdornment: 'md3e-TextField-hasStartAdornment',
  hasEndAdornment: 'md3e-TextField-hasEndAdornment',
  multiline: 'md3e-TextField-multiline',
  shrink: 'md3e-TextField-shrink',
  notShrink: 'md3e-TextField-notShrink',
} as const;

export type TextFieldClassKey = keyof typeof textFieldClasses;
