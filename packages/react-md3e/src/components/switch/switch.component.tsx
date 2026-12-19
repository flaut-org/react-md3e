'use client';

import { useRef } from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { mergeProps } from '@base-ui/react/merge-props';
import { useFieldsetDisabled } from '../../internal/hooks/use-fieldset-disabled.hook';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { useRipple } from '../../internal/hooks/use-ripple.hook';
import { useSwitchDrag } from '../../internal/hooks/use-switch-drag.hook';
import { rippleSurface } from '../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { registerSlotComponent, renderSlotElement, slotRender } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { switchClasses } from './switch.classes';
import { switchRoot, switchTrack, switchHandlePosition, switchHandle, switchRipple, switchIcon } from './switch.styles';
import type { SwitchOwnerState, SwitchProps } from './switch.types';

export function Switch({
  checked,
  defaultChecked,
  disabled: disabledProp,
  readOnly: readOnlyProp,
  required: requiredProp,
  disableRipple = false,
  name,
  value,
  form,
  icon,
  checkedIcon,
  inputRef,
  onChange,
  slots = {},
  slotProps = {},
}: SwitchProps) {
  const { input } = slotProps;
  const { disabled, fieldsetRef } = useFieldsetDisabled(disabledProp ?? input?.disabled);
  const readOnly = readOnlyProp ?? input?.readOnly ?? false;
  const required = requiredProp ?? input?.required ?? false;
  const nativeInput = useRef<HTMLInputElement>(null);
  const mergedInputRef = useMergedRefs(nativeInput, mergeSlotRefs(inputRef, input?.ref));
  const { ref: rippleRef, handlers: rippleHandlers } = useRipple(disabled || readOnly || disableRipple);
  const dragHandlers = useSwitchDrag(nativeInput, disabled || readOnly);
  const Root = slots.root ?? 'span';
  const SwitchBase = slots.switchBase ?? 'span';
  const Track = slots.track ?? 'span';
  const Thumb = slots.thumb;

  return (
    <BaseSwitch.Root
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      ref={fieldsetRef}
      name={name ?? input?.name}
      value={value ?? input?.value}
      form={form ?? input?.form}
      id={input?.id}
      inputRef={mergedInputRef}
      className={[switchRoot, switchClasses.root].join(' ')}
      data-md3-switch=""
      onCheckedChange={(nextChecked, details) => {
        onChange?.(details.event, nextChecked);

        if (details.event.defaultPrevented) {
          details.cancel();
        }
      }}
      render={(rootProps, state) => {
        const content = state.checked ? checkedIcon : icon;
        const hasIcon = content != null && typeof content !== 'boolean';
        const interactive = !state.disabled && !state.readOnly;
        const ownerState: SwitchOwnerState = {
          checked: state.checked,
          disabled: state.disabled,
          readOnly: state.readOnly,
          required: state.required,
          disableRipple,
          hasIcon,
        };
        const rootSlotProps = resolveSlotProps(slotProps.root, ownerState);
        const baseSlotProps = resolveSlotProps(slotProps.switchBase, ownerState);
        const trackSlotProps = resolveSlotProps(slotProps.track, ownerState);
        const thumbSlotProps = resolveSlotProps(slotProps.thumb, ownerState);
        const mergedRootProps = mergeSlotProps<'span'>(
          mergeProps<'span'>(interactive ? dragHandlers : {}, interactive ? rippleHandlers : {}, rootProps),
          rootSlotProps,
        );
        const contentElement = (
          <Root>
            {renderSlotElement(<Track />, {
              ...mergeSlotProps<'span'>({ className: [switchTrack, switchClasses.track].join(' ') }, trackSlotProps),
              'aria-hidden': true,
              'data-md3-switch-track': '',
            })}
            {renderSlotElement(
              <SwitchBase>
                <span ref={rippleRef} className={[rippleSurface, switchRipple, switchClasses.ripple].join(' ')} />
                <BaseSwitch.Thumb
                  {...mergeSlotProps<'span'>(
                    { className: [switchHandle, switchClasses.thumb].join(' ') },
                    thumbSlotProps,
                  )}
                  data-checked={state.checked ? '' : undefined}
                  data-unchecked={state.checked ? undefined : ''}
                  data-disabled={state.disabled ? '' : undefined}
                  data-readonly={state.readOnly ? '' : undefined}
                  data-required={state.required ? '' : undefined}
                  data-has-icon={hasIcon}
                  data-md3-switch-handle=""
                  render={slotRender(Thumb ? <Thumb /> : undefined)}
                >
                  {hasIcon && <span className={[switchIcon, switchClasses.icon].join(' ')}>{content}</span>}
                </BaseSwitch.Thumb>
              </SwitchBase>,
              {
                ...mergeSlotProps<'span'>(
                  { className: [switchHandlePosition, switchClasses.switchBase].join(' ') },
                  baseSlotProps,
                ),
                'aria-hidden': true,
                'data-md3-switch-position': '',
              },
            )}
          </Root>
        );

        return renderSlotElement(contentElement, {
          ...mergedRootProps,
          'ref': mergeSlotRefs(rootProps.ref, rootSlotProps?.ref),
          'role': 'switch',
          'aria-checked': state.checked,
          'aria-labelledby':
            rootSlotProps?.['aria-labelledby'] ??
            (rootSlotProps?.['aria-label'] !== undefined ? undefined : rootProps['aria-labelledby']),
          'aria-disabled': state.disabled || undefined,
          'aria-readonly': state.readOnly || undefined,
          'aria-required': state.required || undefined,
          'tabIndex': state.disabled ? -1 : mergedRootProps.tabIndex,
          'data-md3-switch': '',
          'data-checked': state.checked ? '' : undefined,
          'data-unchecked': state.checked ? undefined : '',
          'data-disabled': state.disabled ? '' : undefined,
          'data-readonly': state.readOnly ? '' : undefined,
          'data-required': state.required ? '' : undefined,
        });
      }}
    />
  );
}

registerSlotComponent(Switch);
