'use client';

import { createElement, useRef } from 'react';
import type { ElementType, ReactNode, Ref } from 'react';
import { useDateInputMask } from '../../../internal/hooks/use-date-input-mask.hook';
import { useMergedRefs } from '../../../internal/hooks/use-merged-refs.hook';
import { TextField } from '../../text-field';
import type { TextFieldControl, TextFieldProps } from '../../text-field';
import type { DateFormat } from '../date-entry-format';
import { dateEntryInputProps } from './date-entry-input-props';

interface DateEntryInputProps {
  readonly raw: string;
  readonly format: DateFormat;
  readonly range: boolean;
  readonly fieldProps: TextFieldProps;
  readonly onRawChange: (raw: string) => void;
  readonly textField?: ElementType | undefined;
  readonly clearContent?: ReactNode;
  readonly trailingContent?: ReactNode;
  readonly onBlur: () => void;
  readonly idSuffix?: string | undefined;
  readonly internalInputRef: Ref<TextFieldControl>;
}

export function DateEntryInput({
  raw,
  format,
  range,
  fieldProps,
  onRawChange,
  textField = TextField,
  clearContent,
  trailingContent,
  onBlur,
  idSuffix = '',
  internalInputRef,
}: DateEntryInputProps) {
  const input = useRef<TextFieldControl>(null);
  const internalRef = useMergedRefs(input, internalInputRef);
  const ref = useMergedRefs(internalRef, fieldProps.inputRef);
  const mask = useDateInputMask({ raw, format, range, input, native: fieldProps, onChange: onRawChange });

  return createElement(textField, {
    ...dateEntryInputProps(fieldProps, mask, clearContent, onBlur, range, idSuffix, trailingContent),
    inputRef: ref,
  });
}
