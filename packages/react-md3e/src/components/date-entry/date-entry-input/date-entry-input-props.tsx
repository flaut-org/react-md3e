import type { FunctionComponent, ReactNode } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { splitInputSlotProps } from '../../text-field/split-input-slot-props';
import type {
  TextFieldContainerProps,
  TextFieldInputProps,
  TextFieldOwnerState,
  TextFieldProps,
} from '../../text-field/text-field.types';
import type { useDateInputMask } from '../../../internal/hooks/use-date-input-mask.hook';

function splitHandlers({
  onChange,
  onKeyDown,
  onPaste,
  onCut,
  onFocus,
  onClick,
  onBlur,
  onCompositionStart,
  onCompositionEnd,
  ...remaining
}: TextFieldInputProps) {
  return {
    handlers: {
      ...(onChange ? { onChange } : {}),
      ...(onKeyDown ? { onKeyDown } : {}),
      ...(onPaste ? { onPaste } : {}),
      ...(onCut ? { onCut } : {}),
      ...(onFocus ? { onFocus } : {}),
      ...(onClick ? { onClick } : {}),
      ...(onBlur ? { onBlur } : {}),
      ...(onCompositionStart ? { onCompositionStart } : {}),
      ...(onCompositionEnd ? { onCompositionEnd } : {}),
    },
    remaining,
  };
}

/** Resolve each consumer input path once, before composing mask behavior and owned input values. */
export function dateEntryInputProps(
  props: TextFieldProps,
  mask: ReturnType<typeof useDateInputMask>,
  clearContent: ReactNode,
  onBlur: () => void,
  range: boolean,
  idSuffix: string,
  trailingContent?: ReactNode,
): TextFieldProps {
  const state: TextFieldOwnerState = {
    ...props,
    value: mask.value,
    variant: props.variant ?? 'outlined',
    error: props.error ?? false,
    fullWidth: props.fullWidth ?? false,
    disabled: props.disabled ?? false,
    required: props.required ?? false,
    readOnly: props.readOnly ?? false,
    multiline: false,
    rows: 3,
  };
  const inputSlot = resolveSlotProps(props.slotProps?.input, state);
  const nativeSlot = resolveSlotProps(props.slotProps?.htmlInput, state);
  const input = splitInputSlotProps(inputSlot ?? {});
  const legacy = splitHandlers(props.inputProps ?? {});
  const nested = splitHandlers(input.inputProps ?? {});
  const direct = splitHandlers(input.controlProps);
  const native = splitHandlers(nativeSlot ?? {});
  const container: Omit<
    TextFieldContainerProps,
    'children' | 'dangerouslySetInnerHTML' | 'onChange' | 'onBlur' | 'onFocus' | 'onInput'
  > = input.containerProps;
  const control: Pick<
    TextFieldInputProps,
    | 'id'
    | 'value'
    | 'defaultValue'
    | 'name'
    | 'type'
    | 'placeholder'
    | 'autoComplete'
    | 'autoFocus'
    | 'disabled'
    | 'required'
    | 'readOnly'
    | 'rows'
    | 'onInput'
  > = direct.remaining;
  const consumer = mergeSlotProps<FunctionComponent<TextFieldInputProps>>(
    mergeSlotProps<FunctionComponent<TextFieldInputProps>>(
      mergeSlotProps<FunctionComponent<TextFieldInputProps>>(legacy.handlers, nested.handlers),
      direct.handlers,
    ),
    native.handlers,
  );
  const id = nativeSlot?.id ?? input.controlProps.id ?? input.inputProps?.id ?? props.inputProps?.id;
  const inputMode = nativeSlot?.inputMode ?? input.inputProps?.inputMode ?? props.inputProps?.inputMode;
  const { value, onChange, ...maskHandlers } = mask;
  const handlers = mergeSlotProps<FunctionComponent<TextFieldInputProps>>(
    {
      ...maskHandlers,
      onBlur: (event) => {
        mask.onBlur();

        if (!event.defaultPrevented) {
          onBlur();
        }
      },
    },
    consumer,
  );

  return {
    ...props,
    value,
    onChange,
    name: undefined,
    inputProps: legacy.remaining,
    slotProps: {
      ...props.slotProps,
      input: {
        ...container,
        ...control,
        ...(inputSlot && Object.hasOwn(inputSlot, 'startAdornment') ? { startAdornment: input.startAdornment } : {}),
        ...(inputSlot && Object.hasOwn(inputSlot, 'endAdornment')
          ? {
              endAdornment: (
                <>
                  {clearContent}
                  {input.endAdornment}
                  {trailingContent}
                </>
              ),
            }
          : {}),
        inputProps: nested.remaining,
        ...(input.inputRef ? { inputRef: input.inputRef } : {}),
        disabled: props.disabled ?? false,
        required: props.required ?? false,
        readOnly: props.readOnly ?? false,
        type: 'text',
      },
      htmlInput: {
        ...native.remaining,
        ...handlers,
        value,
        defaultValue: undefined,
        name: undefined,
        form: props.form,
        id: id ? `${id}${idSuffix}` : undefined,
        inputMode: inputMode ?? (range ? 'text' : 'numeric'),
      },
    },
  };
}
