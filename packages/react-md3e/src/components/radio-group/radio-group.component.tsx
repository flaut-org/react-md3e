'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useFieldsetDisabled } from '../../internal/hooks/use-fieldset-disabled.hook';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { useFormReset } from '../../internal/hooks/use-form-reset.hook';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { radioGroupClasses } from './radio-group.classes';
import { radioGroup } from './radio-group.styles';
import type { RadioGroupOwnerState, RadioGroupProps } from './radio-group.types';

function syncTabStop(group: HTMLDivElement, focused?: HTMLElement) {
  const radios = [...group.querySelectorAll<HTMLElement>('[role="radio"]:not([aria-disabled="true"])')].filter(
    (radio) => radio.closest('[role="radiogroup"]') === group,
  );

  if (focused && !radios.includes(focused)) {
    return;
  }

  const entry = focused ?? radios.find((radio) => radio.getAttribute('aria-checked') === 'true') ?? radios[0];

  for (const radio of radios) {
    radio.tabIndex = radio === entry ? 0 : -1;
  }
}

export function RadioGroup({
  children,
  value,
  defaultValue,
  onChange,
  name,
  form,
  disabled: disabledProp,
  readOnly = false,
  required = false,
  row = false,
  slots,
  slotProps,
}: RadioGroupProps) {
  const { disabled, fieldsetRef } = useFieldsetDisabled(disabledProp);
  const ownerState: RadioGroupOwnerState = {
    children,
    value,
    defaultValue,
    onChange,
    name,
    form,
    disabled,
    readOnly,
    required,
    row,
  };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [radioGroup, radioGroupClasses.root, row && radioGroupClasses.row].filter(Boolean).join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const rootRef = useMergedRefs(rootProps.ref, fieldsetRef);
  const { dir } = rootProps;
  const groupRef = useRef<HTMLDivElement>(null);
  const [initialValue] = useState(defaultValue ?? null);
  const [internalValue, setInternalValue] = useState(initialValue);
  const selected = value === undefined ? internalValue : value;
  const restoreEntry = useRef(false);

  // The primitive's representative input can be absent when all radios are disabled.
  const radioSelector = 'input[type="radio"]';

  useFormReset(
    () => groupRef.current?.querySelector<HTMLInputElement>(radioSelector),
    () => {
      if (value === undefined) {
        restoreEntry.current ||= internalValue !== initialValue;
        setInternalValue(initialValue);
      } else {
        // Native reset restores mount-time checkedness even for React-controlled inputs.
        for (const input of groupRef.current?.querySelectorAll<HTMLInputElement>(radioSelector) ?? []) {
          if (input.name === (name ?? '') && input.closest('[role="radiogroup"]') === groupRef.current) {
            input.checked = input.value === value;
          }
        }
      }
    },
  );

  // Base UI retains the last focused index independently of value. Repair the next Tab entry
  // after reset without remounting the group or stealing focus from the reset button.
  useLayoutEffect(() => {
    if (restoreEntry.current && groupRef.current && !disabled) {
      syncTabStop(groupRef.current);
      restoreEntry.current = false;
    }
  }, [disabled, selected]);

  const group = (
    <BaseRadioGroup
      {...rootProps}
      value={selected}
      defaultValue={undefined}
      name={name}
      form={form}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      ref={rootRef}
      role="radiogroup"
      data-md3-radio-group=""
      data-row={row}
      onBlur={(event) => {
        rootProps.onBlur?.(event);

        const { currentTarget, relatedTarget, target } = event;

        if (
          selected !== null &&
          target.matches('[data-md3-radio][data-readonly][aria-checked="false"]') &&
          !currentTarget.contains(relatedTarget) &&
          target.closest('[role="radiogroup"]') === currentTarget
        ) {
          restoreEntry.current = true;
          syncTabStop(currentTarget);
        }
      }}
      onFocus={(event) => {
        rootProps.onFocus?.(event);

        if (restoreEntry.current && event.target.matches('[data-md3-radio]')) {
          syncTabStop(event.currentTarget, event.target);
          restoreEntry.current = false;
        }
      }}
      onValueChange={(next: string | null, details) => {
        if (next !== null) {
          onChange?.(details.event, next);
        }

        if (details.event.defaultPrevented) {
          details.cancel();
        } else if (value === undefined) {
          setInternalValue(next);
        }
      }}
      render={(primitiveProps, state) =>
        createSlotElement(slots?.root ?? 'div', {
          ...primitiveProps,
          'ref': mergeSlotRefs(groupRef, primitiveProps.ref),
          'role': 'radiogroup',
          'aria-disabled': state.disabled || undefined,
          'aria-readonly': state.readOnly || undefined,
          'aria-required': state.required || undefined,
          'aria-labelledby':
            rootProps['aria-labelledby'] ??
            (rootProps['aria-label'] !== undefined ? undefined : primitiveProps['aria-labelledby']),
          'data-md3-radio-group': '',
          'data-row': row,
        })
      }
    >
      {children}
    </BaseRadioGroup>
  );

  return dir === 'rtl' || dir === 'ltr' ? <DirectionProvider direction={dir}>{group}</DirectionProvider> : group;
}

registerSlotComponent(RadioGroup);
