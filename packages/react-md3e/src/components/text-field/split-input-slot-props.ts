import type { TextFieldContainerProps, TextFieldInputProps, TextFieldInputSlotProps } from './text-field.types';

const controlPropNames = [
  'id',
  'value',
  'defaultValue',
  'name',
  'type',
  'placeholder',
  'autoComplete',
  'autoFocus',
  'disabled',
  'required',
  'readOnly',
  'rows',
  'onChange',
  'onBlur',
  'onFocus',
  'onInput',
] as const;

/** MUI's input slot names a component; route its control props without leaking them onto its div. */
export function splitInputSlotProps({
  startAdornment,
  endAdornment,
  inputProps,
  inputRef,
  ...remainingProps
}: TextFieldInputSlotProps) {
  const containerProps = { ...remainingProps };
  const controlProps: TextFieldInputProps = {};

  for (const name of controlPropNames) {
    if (Object.hasOwn(containerProps, name)) {
      Object.assign(controlProps, { [name]: containerProps[name] });
      delete containerProps[name];
    }
  }

  return {
    containerProps: containerProps as TextFieldContainerProps,
    controlProps,
    startAdornment,
    endAdornment,
    inputProps,
    inputRef,
  };
}
