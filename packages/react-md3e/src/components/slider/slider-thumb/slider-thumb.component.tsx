'use client';

import { Slider as BaseSlider } from '@base-ui/react/slider';
import { Children, Fragment, cloneElement, isValidElement, useState } from 'react';
import type { ComponentPropsWithRef, ElementType, ReactElement, ReactNode, Ref } from 'react';
import { useSliderValueMotion } from '../../../internal/hooks/use-slider-value-motion.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { createSlotElement, slotComponent } from '../../../internal/slots/render-slot-element';
import type { SlotProps } from '../../../internal/slots/slots.types';
import type { SliderOwnerState, SliderSlotProps, SliderSlots, SliderThumbOwnerState } from '../slider.types';
import { sliderThumb, sliderHandle, sliderValueLabel } from '../slider.styles';
import { sliderClasses } from '../slider.classes';

interface SliderThumbProps {
  readonly index: number;
  readonly ownerState: SliderOwnerState;
  readonly inputRef?: Ref<HTMLInputElement> | undefined;
  readonly labelledBy?: string | undefined;
  readonly ariaLabel?: string | undefined;
  readonly rootAriaLabel?: string | undefined;
  readonly describedBy?: string | undefined;
  readonly hasLabel: boolean;
  readonly getAriaValueText?: ((formattedValue: string, value: number, index: number) => string) | undefined;
  readonly valueLabel: ReactNode;
  readonly slots: SliderSlots;
  readonly slotProps: SliderSlotProps;
}

/** Adapt Base UI 1.9's generated input without discarding its registration, ref or event handlers. */
function renderSliderInput(child: ReactNode, Input: ElementType, slotProps: SlotProps<'input'> | undefined): ReactNode {
  if (!isValidElement(child)) {
    return child;
  }

  if (child.type === Fragment) {
    const fragment = child as ReactElement<{ children?: ReactNode }>;

    return cloneElement(
      fragment,
      undefined,
      Children.map(fragment.props.children, (node) => renderSliderInput(node, Input, slotProps)),
    );
  }

  if (child.type !== 'input') {
    return child;
  }

  const input = child as ReactElement<ComponentPropsWithRef<'input'>>;
  const original = input.props;

  if (original.type !== 'range') {
    return child;
  }

  const merged = mergeSlotProps<'input'>(original, slotProps);

  return createSlotElement(Input, {
    ...merged,
    'className': [sliderClasses.input, merged.className].filter(Boolean).join(' '),
    'key': input.key,
    'ref': mergeSlotRefs(original.ref, slotProps?.ref),
    'id': original.id,
    'role': original.role,
    'type': original.type,
    'value': original.value,
    'defaultValue': original.defaultValue,
    'min': original.min,
    'max': original.max,
    'step': original.step,
    'disabled': original.disabled,
    'name': original.name,
    'form': original.form,
    'aria-label': original['aria-label'],
    'aria-labelledby': original['aria-labelledby'],
    'aria-describedby': original['aria-describedby'],
    'aria-orientation': original['aria-orientation'],
    'aria-valuenow': original['aria-valuenow'],
    'aria-valuemin': original['aria-valuemin'],
    'aria-valuemax': original['aria-valuemax'],
    'aria-valuetext': original['aria-valuetext'],
    'suppressHydrationWarning': original.suppressHydrationWarning,
  });
}

/** Base UI positions the target; logical CSS margins center it before hydration and in inherited RTL. */
export function SliderThumb({
  index,
  ownerState,
  inputRef,
  labelledBy,
  ariaLabel,
  rootAriaLabel,
  describedBy,
  hasLabel,
  getAriaValueText,
  valueLabel,
  slots,
  slotProps,
}: SliderThumbProps) {
  const [focused, setFocused] = useState(false);
  const { activeThumbIndex, disabled, dragging, valueLabelDisplay } = ownerState;
  const active = activeThumbIndex === index;
  const open =
    !disabled && (valueLabelDisplay === 'on' || (valueLabelDisplay === 'auto' && (active || (dragging && focused))));
  const valueRef = useSliderValueMotion(open, valueLabelDisplay === 'auto');
  const thumbState: SliderThumbOwnerState = {
    ...ownerState,
    index,
    value: ownerState.values[index]!,
    active,
    focused,
    open,
  };
  const resolvedInputProps = resolveSlotProps(slotProps.input, thumbState);
  const resolvedThumbProps = resolveSlotProps(slotProps.thumb, thumbState);
  const resolvedValueLabelProps = resolveSlotProps(slotProps.valueLabel, thumbState);
  const inputAriaLabel = ariaLabel ?? resolvedInputProps?.['aria-label'] ?? rootAriaLabel;
  const inputLabelledBy =
    ariaLabel != null
      ? undefined
      : (resolvedInputProps?.['aria-labelledby'] ?? (resolvedInputProps?.['aria-label'] ? undefined : labelledBy));
  const valueLabelProps = mergeSlotProps<'span'>(
    { className: `${sliderValueLabel} ${sliderClasses.valueLabel}` },
    resolvedValueLabelProps,
  );
  const Thumb = slotComponent(slots.thumb ?? 'div');
  const Input = slots.input ?? 'input';

  if (!hasLabel && !inputAriaLabel?.trim() && !inputLabelledBy?.trim()) {
    throw new TypeError('Slider requires a visible label, aria-label, aria-labelledby or getAriaLabel.');
  }

  return (
    <BaseSlider.Thumb
      index={index}
      inputRef={inputRef}
      aria-label={inputAriaLabel}
      aria-labelledby={inputLabelledBy}
      aria-describedby={resolvedInputProps?.['aria-describedby'] ?? describedBy}
      aria-valuetext={resolvedInputProps?.['aria-valuetext']}
      getAriaValueText={getAriaValueText}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={`${sliderThumb} ${sliderClasses.thumb}`}
      render={(thumbProps) => {
        const mergedThumbProps = mergeSlotProps<'div'>(
          { ...thumbProps, style: { ...thumbProps.style, translate: undefined } },
          resolvedThumbProps,
        );

        return (
          <Thumb
            {...mergedThumbProps}
            ref={mergeSlotRefs(thumbProps.ref, resolvedThumbProps?.ref)}
            data-md3-slider-thumb=""
            data-active-thumb={active}
            data-index={index}
            data-disabled={disabled ? '' : undefined}
            data-dragging={dragging ? '' : undefined}
            data-orientation={ownerState.orientation}
          >
            {renderSliderInput(thumbProps.children, Input, resolvedInputProps)}
          </Thumb>
        );
      }}
    >
      <span className={`${sliderHandle} ${sliderClasses.handle}`} data-md3-slider-handle="" aria-hidden="true" />
      {valueLabelDisplay !== 'off' &&
        createSlotElement(
          slots.valueLabel ?? 'span',
          {
            ...valueLabelProps,
            'ref': mergeSlotRefs(valueRef, resolvedValueLabelProps?.ref),
            'data-md3-slider-value-label': '',
            'data-open': open,
            'data-auto': valueLabelDisplay === 'auto',
            'aria-hidden': true,
          },
          valueLabel,
        )}
    </BaseSlider.Thumb>
  );
}
