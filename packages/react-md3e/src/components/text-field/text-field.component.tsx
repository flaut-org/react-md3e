'use client';

import { useId, useRef } from 'react';
import type { FunctionComponent, MouseEvent } from 'react';
import { Input as BaseInput } from '@base-ui/react/input';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { SlotElement } from '../../internal/slots/slot-element.component';
import { splitInputSlotProps } from './split-input-slot-props';
import { textFieldClasses } from './text-field.classes';
import {
  textFieldRoot,
  textFieldContainer,
  textFieldInput,
  textFieldLabel,
  textFieldOutline,
  textFieldAdornment,
  textFieldHelper,
} from './text-field.styles';
import type { TextFieldProps, TextFieldControl, TextFieldInputProps, TextFieldOwnerState } from './text-field.types';

export function TextField({
  label,
  helperText,
  variant = 'outlined',
  error = false,
  fullWidth = false,
  disabled = false,
  required = false,
  readOnly = false,
  multiline = false,
  rows = 3,
  inputRef,
  InputProps = {},
  InputLabelProps,
  inputProps,
  slots,
  slotProps,
  type = 'text',
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const ownerState: TextFieldOwnerState = {
    ...props,
    label,
    helperText,
    variant,
    error,
    fullWidth,
    disabled,
    required,
    readOnly,
    multiline,
    rows,
  };
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const inputSlotProps = resolveSlotProps(slotProps?.input, ownerState);
  const htmlInputSlotProps = resolveSlotProps(slotProps?.htmlInput, ownerState);
  const inputLabelSlotProps = resolveSlotProps(slotProps?.inputLabel, ownerState);
  const helperSlotProps = resolveSlotProps(slotProps?.formHelperText, ownerState);
  const input = splitInputSlotProps(inputSlotProps ?? {});
  const id = htmlInputSlotProps?.id ?? input.controlProps.id ?? input.inputProps?.id ?? inputProps?.id ?? generatedId;
  const hasLabel = label !== undefined && label !== null && label !== '';
  const helperId = helperText != null ? (helperSlotProps?.id ?? `${id}-helper`) : undefined;
  const labelId = inputLabelSlotProps?.id ?? `${id}-label`;
  const {
    startAdornment: legacyStartAdornment,
    endAdornment: legacyEndAdornment,
    ...legacyContainerProps
  } = InputProps;
  const startAdornment =
    inputSlotProps && 'startAdornment' in inputSlotProps ? input.startAdornment : legacyStartAdornment;
  const endAdornment = inputSlotProps && 'endAdornment' in inputSlotProps ? input.endAdornment : legacyEndAdornment;
  const containerProps = mergeSlotProps<'div'>(legacyContainerProps, input.containerProps);
  const { onClick, ...containerNativeProps } = containerProps;
  const native = mergeSlotProps<FunctionComponent<TextFieldInputProps>>(
    mergeSlotProps<FunctionComponent<TextFieldInputProps>>(
      mergeSlotProps<FunctionComponent<TextFieldInputProps>>(props, inputProps),
      input.inputProps,
    ),
    mergeSlotProps<FunctionComponent<TextFieldInputProps>>(input.controlProps, htmlInputSlotProps),
  );
  const localRef = useRef<TextFieldControl>(null);
  const legacyInputRef = useMergedRefs(inputRef, inputProps?.ref);
  const nestedInputRef = useMergedRefs(legacyInputRef, input.inputProps?.ref);
  const slotInputRef = useMergedRefs(nestedInputRef, input.inputRef);
  const forwardedInputRef = useMergedRefs(slotInputRef, htmlInputSlotProps?.ref);
  const controlRef = useMergedRefs(localRef, forwardedInputRef);
  const containerRef = useMergedRefs(InputProps.ref, inputSlotProps?.ref);
  const Root = slots?.root ?? 'div';
  const Container = slots?.input ?? 'div';
  const Control = slots?.htmlInput ?? (multiline ? 'textarea' : BaseInput);
  const Label = slots?.inputLabel ?? 'label';
  const Helper = slots?.formHelperText ?? 'p';
  const labelledBy = native['aria-labelledby'] ?? (hasLabel && !native['aria-label'] ? labelId : undefined);
  const describedBy = [native['aria-describedby'], helperId].filter(Boolean).join(' ') || undefined;
  const { shrink = InputLabelProps?.shrink, ...labelNativeProps } = inputLabelSlotProps ?? {};
  const effectiveDisabled = input.controlProps.disabled ?? disabled;
  const effectiveRequired = input.controlProps.required ?? required;
  const effectiveReadOnly = input.controlProps.readOnly ?? readOnly;
  const rootClassName = [
    textFieldRoot,
    textFieldClasses.root,
    textFieldClasses[variant],
    error && textFieldClasses.error,
    effectiveDisabled && textFieldClasses.disabled,
    fullWidth && textFieldClasses.fullWidth,
    hasLabel && textFieldClasses.hasLabel,
    startAdornment != null && textFieldClasses.hasStartAdornment,
    endAdornment != null && textFieldClasses.hasEndAdornment,
    multiline && textFieldClasses.multiline,
    shrink === true && textFieldClasses.shrink,
    shrink === false && textFieldClasses.notShrink,
  ]
    .filter(Boolean)
    .join(' ');
  const handleContainerClick = (event: MouseEvent<HTMLDivElement>) => {
    onClick?.(event);

    if (!event.defaultPrevented && event.target === event.currentTarget) {
      localRef.current?.focus();
    }
  };

  if (!hasLabel && !native['aria-label']?.trim() && !native['aria-labelledby']?.trim()) {
    throw new TypeError('TextField requires a label, aria-label, or aria-labelledby.');
  }

  return createSlotElement(
    Root,
    {
      ...mergeSlotProps<'div'>({ className: rootClassName }, rootSlotProps),
      'data-md3-text-field': '',
      'data-variant': variant,
      'data-error': error,
      'data-disabled': effectiveDisabled,
      'data-full-width': fullWidth,
      'data-has-label': hasLabel,
      'data-shrink': shrink,
      'data-has-start': startAdornment != null,
      'data-has-end': endAdornment != null,
      'data-multiline': multiline,
    },
    <>
      <SlotElement
        elementType={Container}
        nativeProps={{
          ...mergeSlotProps<'div'>(
            { className: `${textFieldContainer} ${textFieldClasses.input}` },
            containerNativeProps,
          ),
          'ref': containerRef,
          'data-md3-field-container': '',
          'onClick': handleContainerClick,
        }}
      >
        {startAdornment != null && (
          <span className={`${textFieldAdornment} ${textFieldClasses.startAdornment}`} data-md3-field-leading="">
            {startAdornment}
          </span>
        )}
        {createSlotElement(Control, {
          ...native,
          'ref': controlRef,
          'id': id,
          'type': multiline ? undefined : (input.controlProps.type ?? type),
          'rows': multiline ? (input.controlProps.rows ?? rows) : undefined,
          'disabled': effectiveDisabled,
          'required': effectiveRequired,
          'readOnly': effectiveReadOnly,
          'placeholder': native.placeholder ?? ' ',
          'aria-labelledby': labelledBy,
          'aria-describedby': describedBy,
          'aria-invalid': error || native['aria-invalid'],
          'className': [textFieldInput, textFieldClasses.htmlInput, native.className].filter(Boolean).join(' '),
          'data-md3-field-input': '',
        })}
        {hasLabel &&
          createSlotElement(
            Label,
            {
              ...mergeSlotProps<'label'>(
                { className: `${textFieldLabel} ${textFieldClasses.inputLabel}` },
                labelNativeProps,
              ),
              'id': labelId,
              'htmlFor': id,
              'data-md3-field-label': '',
            },
            <>
              {label}
              {effectiveRequired && <span aria-hidden="true"> *</span>}
            </>,
          )}
        {endAdornment != null && (
          <span className={`${textFieldAdornment} ${textFieldClasses.endAdornment}`} data-md3-field-trailing="">
            {endAdornment}
          </span>
        )}
        {variant === 'outlined' && (
          <fieldset className={`${textFieldOutline} ${textFieldClasses.notchedOutline}`} aria-hidden="true">
            <legend className={textFieldClasses.notch}>
              <span className={textFieldClasses.notchText}>
                {label}
                {effectiveRequired && ' *'}
              </span>
            </legend>
          </fieldset>
        )}
      </SlotElement>
      {helperText != null &&
        createSlotElement(
          Helper,
          {
            ...mergeSlotProps<'p'>(
              {
                className: `${textFieldHelper} ${textFieldClasses.formHelperText}`,
                role: error && !helperSlotProps?.['aria-live'] ? 'alert' : undefined,
              },
              helperSlotProps,
            ),
            id: helperId,
          },
          <>{helperText}</>,
        )}
    </>,
  );
}

registerSlotComponent(TextField, 'root');
