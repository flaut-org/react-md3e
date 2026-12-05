'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { SlotElement } from '../../internal/slots/slot-element.component';
import { DateEntryInput } from './date-entry-input/date-entry-input.component';
import type { TextFieldControl, TextFieldProps } from '../text-field';
import { DateEntryClearButton } from './date-entry-clear-button/date-entry-clear-button.component';
import { mergeDateEntryFieldProps } from './date-entry-field-props';
import type { DateEntryOwnerState, DateEntrySlots, DateEntrySlotProps } from './date-entry-slots.types';
import { calendarBounds } from '../calendar/calendar-date';
import type { RangePosition } from '../range-calendar/range-calendar.types';
import { createDateFormat } from './date-entry-format';
import { dateEntryLocale } from './date-entry-locale';
import { datesKey, validateDates } from './date-entry-validation';
import { dateEntryRoot } from './date-entry.styles';
import type {
  DateChangeContext,
  DatePickerLocaleText,
  DateValidationError,
  DateValidationProps,
} from './date-entry.types';

export interface DateEntryProps {
  readonly values: readonly (Temporal.PlainDate | null)[];
  readonly onValuesChange: (values: readonly (Temporal.PlainDate | null)[], context: DateChangeContext) => void;
  readonly onValidation: (error: DateValidationError) => void;
  readonly rules: DateValidationProps;
  readonly shouldDisableDate?: ((day: Temporal.PlainDate, position: RangePosition) => boolean) | undefined;
  readonly format?: string | undefined;
  readonly localeText?: Partial<DatePickerLocaleText> | undefined;
  readonly fieldProps: TextFieldProps;
  readonly fieldType?: 'single-input' | 'multi-input' | undefined;
  readonly startLabel?: ReactNode;
  readonly endLabel?: ReactNode;
  readonly startName?: string | undefined;
  readonly endName?: string | undefined;
  readonly clearable?: boolean | undefined;
  /** Owner-supplied trailing control retained after consumer adornments. */
  readonly trailingContent?: ReactNode;
  readonly onReset?: (() => void) | undefined;
  readonly resetKey?: number;
  readonly slots?: DateEntrySlots | undefined;
  readonly slotProps?: DateEntrySlotProps | undefined;
  /** Private public-owner class bridge; does not change native or logical slot ownership. */
  readonly presentation?: {
    readonly root: string;
    readonly textField: string;
    readonly clearButton: string;
    readonly clearIcon: string;
    readonly fullWidth?: string;
  };
}

export function DateEntry({
  values,
  onValuesChange,
  onValidation,
  rules,
  shouldDisableDate,
  format,
  localeText,
  fieldProps,
  fieldType = 'single-input',
  startLabel,
  endLabel,
  startName,
  endName,
  clearable = false,
  trailingContent,
  onReset,
  resetKey = 0,
  slots = {},
  slotProps = {},
  presentation,
}: DateEntryProps) {
  const locale = rules.locale ?? 'en-US';
  const formatter = useMemo(() => createDateFormat(locale, format), [locale, format]);
  const text = dateEntryLocale(locale, localeText);
  const multi = values.length === 2 && fieldType === 'multi-input';
  const display = () =>
    multi ? values.map(formatter.display) : [values.some(Boolean) ? values.map(formatter.display).join(' – ') : ''];
  const key = datesKey(values);
  const formatKey = `${locale}/${format ?? ''}/${multi}/${resetKey}`;
  const [editing, setEditing] = useState(() => ({
    key,
    formatKey,
    raw: display(),
    errors: [] as DateValidationError[],
    publishedKey: null as string | null,
  }));
  const firstInput = useRef<TextFieldControl>(null);
  const secondInput = useRef<TextFieldControl>(null);
  const [initialToday] = useState(() => calendarBounds(rules).today);
  const stableRules = { ...rules, today: rules.today ?? initialToday };
  const valueError = validateDates(values, stableRules, fieldProps.required, shouldDisableDate);
  const parseError = editing.errors.find(Boolean) ?? null;
  const validationError = parseError ?? valueError;
  const message = validationError ? text.error(validationError, formatter.placeholder) : '';
  const { name, inputRef, ...native } = fieldProps;
  const ownerState: DateEntryOwnerState = {
    value: values[0] ?? null,
    values,
    position: 'start',
    index: 0,
    fieldType: multi ? 'multi-input' : 'single-input',
    locale,
    format: formatter.placeholder,
    disabled: native.disabled ?? false,
    readOnly: native.readOnly ?? false,
    required: native.required ?? false,
    fullWidth: native.fullWidth ?? false,
    clearable,
    error: Boolean(native.error || validationError),
    validationError,
  };
  const rootProps = resolveSlotProps(slotProps.root, ownerState);
  const lastIndex = editing.raw.length - 1;
  const clearState: DateEntryOwnerState = {
    ...ownerState,
    index: lastIndex,
    position: lastIndex === 0 ? 'start' : 'end',
    value: values[lastIndex] ?? null,
  };

  if (editing.key !== key || editing.formatKey !== formatKey) {
    const keepRaw = editing.publishedKey === key && editing.formatKey === formatKey;

    setEditing({
      key,
      formatKey,
      raw: keepRaw ? editing.raw : display(),
      errors: keepRaw ? editing.errors : [],
      publishedKey: null,
    });
  }

  useEffect(() => {
    onValidation(validationError);
    firstInput.current?.setCustomValidity(message);
    secondInput.current?.setCustomValidity(message);
  }, [validationError, message, onValidation]);

  useEffect(() => {
    const form = firstInput.current?.form;
    const reset = () => {
      setEditing((previous) => ({ ...previous, raw: display(), errors: [] }));
      onReset?.();
    };

    form?.addEventListener('reset', reset);

    return () => form?.removeEventListener('reset', reset);
  });

  const update = (raw: string[], source: DateChangeContext['source'] = 'field') => {
    let pieces = raw;

    if (!multi && values.length === 2) {
      pieces = raw[0]!.split(/\s+[–—-]\s*/);
    }

    const parsed = Array.from({ length: values.length }, (_, index) => formatter.parse(pieces[index] ?? ''));
    const next = parsed.map((part) => part.date);
    const errors = parsed.map((part) => part.error);
    const error = errors.find(Boolean) ?? validateDates(next, stableRules, native.required, shouldDisableDate);

    if (pieces.length > values.length) {
      errors[0] = 'invalidDate';
    }

    setEditing({ key, formatKey, raw, errors, publishedKey: datesKey(next) });
    onValuesChange(next, { validationError: errors.find(Boolean) ?? error, source });
  };
  const clearButtonProps =
    clearable && !native.disabled && !native.readOnly ? resolveSlotProps(slotProps.clearButton, clearState) : undefined;
  const clearIconProps =
    clearable && !native.disabled && !native.readOnly ? resolveSlotProps(slotProps.clearIcon, clearState) : undefined;
  const clear =
    clearable && !native.disabled && !native.readOnly ? (
      <SlotElement
        elementType={slots.clearButton ?? DateEntryClearButton}
        nativeProps={{
          ...mergeSlotProps<'button'>({ className: presentation?.clearButton }, clearButtonProps),
          'aria-label': clearButtonProps?.['aria-label'] ?? text.clear,
          'onClick': (event: MouseEvent<HTMLButtonElement>) => {
            clearButtonProps?.onClick?.(event);

            if (!event.defaultPrevented) {
              update(multi ? ['', ''] : [''], 'clear');
              firstInput.current?.focus();
            }
          },
          'type': 'button',
        }}
      >
        <SlotElement
          elementType={slots.clearIcon ?? 'svg'}
          nativeProps={{
            ...mergeSlotProps<'svg'>({ viewBox: '0 0 24 24', className: presentation?.clearIcon }, clearIconProps),
            'aria-hidden': true,
            'focusable': false,
            ...(clearIconProps?.tabIndex !== undefined ? { tabIndex: -1 } : {}),
          }}
        >
          <path
            fill="currentColor"
            d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"
          />
        </SlotElement>
      </SlotElement>
    ) : null;

  return (
    <SlotElement
      elementType={slots.root ?? 'div'}
      nativeProps={{
        ...mergeSlotProps<'div'>(
          {
            className: [dateEntryRoot, presentation?.root, native.fullWidth && presentation?.fullWidth]
              .filter(Boolean)
              .join(' '),
          },
          rootProps,
        ),
        'data-md3-date-entry': '',
        'data-full-width': native.fullWidth,
      }}
    >
      {editing.raw.map((raw, index) => {
        const state: DateEntryOwnerState = {
          ...ownerState,
          index,
          position: index === 0 ? 'start' : 'end',
          value: values[index] ?? null,
        };
        const textFieldProps = resolveSlotProps(slotProps.textField, state);
        const field = mergeDateEntryFieldProps(
          { ...native, ...(index === 0 && inputRef ? { inputRef } : {}) },
          textFieldProps,
        );

        return (
          <DateEntryInput
            key={index === 0 ? 'start' : 'end'}
            raw={raw}
            format={formatter}
            range={values.length === 2 && !multi}
            textField={slots.textField}
            clearContent={index === lastIndex ? clear : null}
            trailingContent={index === lastIndex ? trailingContent : null}
            internalInputRef={index === 0 ? firstInput : secondInput}
            idSuffix={multi ? `-${index}` : ''}
            onRawChange={(next) =>
              update(editing.raw.map((current, position) => (position === index ? next : current)))
            }
            onBlur={() => {
              if (!editing.errors.some(Boolean)) {
                setEditing((previous) => ({ ...previous, raw: display() }));
              }
            }}
            fieldProps={{
              ...field,
              ...(presentation
                ? {
                    slotProps: {
                      ...field.slotProps,
                      root: (textFieldState) =>
                        mergeSlotProps<'div'>(
                          { className: presentation.textField },
                          resolveSlotProps(field.slotProps?.root, textFieldState),
                        ),
                    },
                  }
                : {}),
              disabled: native.disabled,
              required: native.required,
              readOnly: native.readOnly,
              form: native.form,
              label: multi
                ? ([startLabel, endLabel][index] ?? textFieldProps?.label ?? [text.start, text.end][index])
                : (field.label ?? (values.length === 2 ? text.chooseRange : text.chooseDate)),
              autoFocus: field.autoFocus && index === 0,
              placeholder:
                field.placeholder ??
                (values.length === 2 && !multi
                  ? `${formatter.placeholder} – ${formatter.placeholder}`
                  : formatter.placeholder),
              error: field.error || validationError !== null,
              helperText: validationError ? <span role="status">{message}</span> : field.helperText,
              InputProps: {
                ...field.InputProps,
                endAdornment:
                  index === lastIndex ? (
                    <>
                      {clear}
                      {field.InputProps?.endAdornment}
                      {trailingContent}
                    </>
                  ) : undefined,
              },
            }}
          />
        );
      })}
      {values.map((day, index) => (
        <input
          key={index === 0 ? 'start' : 'end'}
          type="hidden"
          form={native.form}
          disabled={native.disabled}
          name={
            values.length === 1
              ? name
              : [startName ?? (name ? `${name}.start` : undefined), endName ?? (name ? `${name}.end` : undefined)][
                  index
                ]
          }
          value={day?.toString() ?? ''}
        />
      ))}
    </SlotElement>
  );
}
