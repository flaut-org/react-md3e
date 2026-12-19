'use client';

import { Radio as BaseRadio } from '@base-ui/react/radio';
import { mergeProps } from '@base-ui/react/merge-props';
import { useFieldsetDisabled } from '../../internal/hooks/use-fieldset-disabled.hook';
import { useRipple } from '../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../internal/ripple/ripple.styles';
import { selectionControl, selectionRipple } from '../../internal/selection-control/selection-control.styles';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { SelectionIndicator } from '../selection-indicator/selection-indicator.component';
import { radioClasses } from './radio.classes';
import { radioRoot } from './radio.styles';
import type { RadioOwnerState, RadioProps } from './radio.types';

export function Radio({
  value,
  disabled: disabledProp,
  readOnly: readOnlyProp,
  required: requiredProp,
  error = false,
  disableRipple = false,
  inputRef,
  slots = {},
  slotProps = {},
}: RadioProps) {
  const { input } = slotProps;
  const { disabled, fieldsetRef } = useFieldsetDisabled(disabledProp ?? input?.disabled);
  const readOnly = readOnlyProp ?? input?.readOnly ?? false;
  const required = requiredProp ?? input?.required ?? false;
  const { ref: rippleRef, handlers } = useRipple(disabled || readOnly || disableRipple);

  return (
    <BaseRadio.Root
      value={value}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      ref={fieldsetRef}
      id={input?.id}
      inputRef={mergeSlotRefs(inputRef, input?.ref)}
      className={(state) =>
        [
          selectionControl,
          radioRoot,
          radioClasses.root,
          state.checked && radioClasses.checked,
          state.disabled && radioClasses.disabled,
          state.readOnly && radioClasses.readOnly,
          error && radioClasses.error,
        ]
          .filter(Boolean)
          .join(' ')
      }
      render={(rootProps, state) => {
        const ownerState: RadioOwnerState = {
          value,
          checked: state.checked,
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
            'role': 'radio',
            'aria-checked': state.checked,
            'aria-invalid': error ? true : (rootSlotProps?.['aria-invalid'] ?? rootProps['aria-invalid']),
            'aria-labelledby':
              rootSlotProps?.['aria-labelledby'] ??
              (rootSlotProps?.['aria-label'] !== undefined ? undefined : rootProps['aria-labelledby']),
            'aria-disabled': state.disabled || undefined,
            // Read-only is a radiogroup property, not a supported state of an individual radio.
            'aria-readonly': undefined,
            'aria-required': state.required || undefined,
            'tabIndex': state.disabled ? -1 : mergedRootProps.tabIndex,
            'data-md3-radio': '',
            'data-error': error,
            'data-checked': state.checked ? '' : undefined,
            'data-unchecked': state.checked ? undefined : '',
            'data-disabled': state.disabled ? '' : undefined,
            'data-readonly': state.readOnly ? '' : undefined,
            'data-required': state.required ? '' : undefined,
          },
          createSlotElement(slots.ripple ?? 'span', {
            ...mergeSlotProps<'span'>(
              { className: [rippleSurface, selectionRipple, radioClasses.ripple].join(' ') },
              rippleSlotProps,
            ),
            'ref': mergeSlotRefs(rippleRef, rippleSlotProps?.ref),
            'aria-hidden': true,
          }),
          <SelectionIndicator
            variant="radio"
            checked={state.checked}
            disabled={state.disabled}
            error={error}
            root={slots.indicator}
            rootProps={mergeSlotProps<'span'>({ className: radioClasses.indicator }, indicatorSlotProps)}
          />,
        );
      }}
    />
  );
}

registerSlotComponent(Radio);
