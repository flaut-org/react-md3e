'use client';

import { useRef, useState } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { mergeProps } from '@base-ui/react/merge-props';
import { useFieldsetDisabled } from '../../internal/hooks/use-fieldset-disabled.hook';
import { useRipple } from '../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../internal/ripple/ripple.styles';
import { selectionControl, selectionRipple } from '../../internal/selection-control/selection-control.styles';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { useFormReset } from '../../internal/hooks/use-form-reset.hook';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { SelectionIndicator } from '../selection-indicator/selection-indicator.component';
import { checkboxClasses } from './checkbox.classes';
import { checkboxRoot } from './checkbox.styles';
import type { CheckboxOwnerState, CheckboxProps } from './checkbox.types';

export function Checkbox({
  checked,
  defaultChecked,
  indeterminate = false,
  disabled: disabledProp,
  readOnly: readOnlyProp,
  required: requiredProp,
  error = false,
  disableRipple = false,
  name,
  value,
  form,
  inputRef,
  onChange,
  slots = {},
  slotProps = {},
}: CheckboxProps) {
  const { input } = slotProps;
  const { disabled, fieldsetRef } = useFieldsetDisabled(disabledProp ?? input?.disabled);
  const readOnly = readOnlyProp ?? input?.readOnly ?? false;
  const required = requiredProp ?? input?.required ?? false;
  const { ref: rippleRef, handlers } = useRipple(disabled || readOnly || disableRipple);

  const nativeInput = useRef<HTMLInputElement>(null);
  const mergedInputRef = useMergedRefs(nativeInput, mergeSlotRefs(inputRef, input?.ref));
  const [initialChecked] = useState(defaultChecked ?? false);
  const [internalChecked, setInternalChecked] = useState(initialChecked);

  useFormReset(
    () => nativeInput.current,
    () => {
      if (checked === undefined) {
        setInternalChecked(initialChecked);
      } else if (nativeInput.current) {
        nativeInput.current.checked = checked;
      }
    },
  );

  return (
    <BaseCheckbox.Root
      checked={checked ?? internalChecked}
      indeterminate={indeterminate}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      ref={fieldsetRef}
      name={name ?? input?.name}
      value={value ?? input?.value}
      form={form ?? input?.form}
      id={input?.id}
      inputRef={mergedInputRef}
      className={(state) =>
        [
          selectionControl,
          checkboxRoot,
          checkboxClasses.root,
          !state.indeterminate && state.checked && checkboxClasses.checked,
          state.indeterminate && checkboxClasses.indeterminate,
          state.disabled && checkboxClasses.disabled,
          state.readOnly && checkboxClasses.readOnly,
          error && checkboxClasses.error,
        ]
          .filter(Boolean)
          .join(' ')
      }
      onCheckedChange={(nextChecked, details) => {
        onChange?.(details.event, nextChecked);

        if (details.event.defaultPrevented) {
          details.cancel();
        } else if (checked === undefined) {
          setInternalChecked(nextChecked);
        }
      }}
      render={(rootProps, state) => {
        const ownerState: CheckboxOwnerState = {
          checked: state.checked,
          indeterminate: state.indeterminate,
          disabled: state.disabled,
          readOnly: state.readOnly,
          required: state.required,
          error,
          disableRipple,
        };
        const rootSlotProps = resolveSlotProps(slotProps.root, ownerState);
        const indicatorSlotProps = resolveSlotProps(slotProps.indicator, ownerState);
        const rippleSlotProps = resolveSlotProps(slotProps.ripple, ownerState);
        const mergedRootProps = mergeSlotProps<'span'>(
          mergeProps<'span'>(state.disabled || state.readOnly ? {} : handlers, rootProps),
          rootSlotProps,
        );

        return createSlotElement(
          slots.root ?? 'span',
          {
            ...mergedRootProps,
            'ref': mergeSlotRefs(rootProps.ref, rootSlotProps?.ref),
            'role': 'checkbox',
            'aria-checked': state.indeterminate ? 'mixed' : state.checked,
            'aria-invalid': error ? true : (rootSlotProps?.['aria-invalid'] ?? rootProps['aria-invalid']),
            'aria-labelledby':
              rootSlotProps?.['aria-labelledby'] ??
              (rootSlotProps?.['aria-label'] !== undefined ? undefined : rootProps['aria-labelledby']),
            'aria-disabled': state.disabled || undefined,
            'aria-readonly': state.readOnly || undefined,
            'aria-required': state.required || undefined,
            'tabIndex': state.disabled ? -1 : mergedRootProps.tabIndex,
            'data-md3-checkbox': '',
            'data-error': error,
            'data-checked': !state.indeterminate && state.checked ? '' : undefined,
            'data-unchecked': !state.indeterminate && !state.checked ? '' : undefined,
            'data-indeterminate': state.indeterminate ? '' : undefined,
            'data-disabled': state.disabled ? '' : undefined,
            'data-readonly': state.readOnly ? '' : undefined,
            'data-required': state.required ? '' : undefined,
          },
          createSlotElement(slots.ripple ?? 'span', {
            ...mergeSlotProps<'span'>(
              { className: [rippleSurface, selectionRipple, checkboxClasses.ripple].join(' ') },
              rippleSlotProps,
            ),
            'ref': mergeSlotRefs(rippleRef, rippleSlotProps?.ref),
            'aria-hidden': true,
          }),
          <SelectionIndicator
            variant="checkbox"
            checked={state.checked}
            indeterminate={state.indeterminate}
            disabled={state.disabled}
            error={error}
            root={slots.indicator}
            rootProps={mergeSlotProps<'span'>({ className: checkboxClasses.indicator }, indicatorSlotProps)}
          />,
        );
      }}
    />
  );
}

registerSlotComponent(Checkbox);
