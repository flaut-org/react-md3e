'use client';

import { useId, useMemo } from 'react';
import { Slider as BaseSlider } from '@base-ui/react/slider';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useFieldsetDisabled } from '../../internal/hooks/use-fieldset-disabled.hook';
import { useInheritedDirection } from '../../internal/hooks/use-inherited-direction.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { registerSlotComponent, slotComponent } from '../../internal/slots/render-slot-element';
import { defaultSliderValue, resolveSliderMarks, validateSlider } from './slider.helpers';
import { SliderTrack } from './slider-track/slider-track.component';
import { SliderThumb } from './slider-thumb/slider-thumb.component';
import { sliderRoot, sliderControl, sliderLabel } from './slider.styles';
import { sliderClasses } from './slider.classes';
import type { SliderOwnerState, SliderProps } from './slider.types';

const sizeClasses = {
  extraSmall: sliderClasses.sizeExtraSmall,
  small: sliderClasses.sizeSmall,
  medium: sliderClasses.sizeMedium,
  large: sliderClasses.sizeLarge,
  extraLarge: sliderClasses.sizeExtraLarge,
} as const;

export function Slider({
  label,
  min = 0,
  max = 100,
  step = 1,
  shiftStep = 10,
  disabled: disabledProp,
  size = 'extraSmall',
  orientation = 'horizontal',
  marks = false,
  valueLabelDisplay = 'off',
  valueLabelFormat,
  getAriaLabel,
  getAriaValueText,
  locale = 'en-US',
  format,
  icon,
  inputRef,
  slots = {},
  slotProps = {},
  ...props
}: SliderProps) {
  const { variant = 'standard', value, defaultValue, onChange, onChangeCommitted, name, form } = props;
  const { disabled, fieldsetRef } = useFieldsetDisabled(disabledProp);
  const labelId = useId();
  const { anchorRef, direction } = useInheritedDirection();
  const formatter = useMemo(() => new Intl.NumberFormat(locale, format), [format, locale]);
  const initial = defaultValue ?? defaultSliderValue(variant, min, max);
  const thumbIndices = variant === 'range' ? [0, 1] : [0];
  const minStepsBetweenValues = props.variant === 'range' ? (props.minStepsBetweenValues ?? 0) : 0;
  const Root = slotComponent(slots.root ?? 'div');

  validateSlider({ ...props, size, icon, getAriaLabel } as SliderProps, min, max, step, shiftStep);

  const points = resolveSliderMarks(marks, min, max, step);

  return (
    <BaseSlider.Root
      ref={fieldsetRef}
      value={value}
      defaultValue={initial}
      min={min}
      max={max}
      step={step}
      largeStep={shiftStep}
      disabled={disabled}
      orientation={orientation}
      minStepsBetweenValues={minStepsBetweenValues}
      thumbCollisionBehavior="none"
      thumbAlignment="center"
      locale={locale}
      format={format}
      name={name}
      form={form}
      className={`${sliderRoot} ${sliderClasses.root} ${sliderClasses[variant]} ${sizeClasses[size]}`}
      onValueChange={(next, details) => {
        const prevented = details.event.defaultPrevented;
        let cancelled = false;

        if (onChange) {
          if (props.variant === 'range' && typeof next !== 'number') {
            cancelled = props.onChange?.(details.event, [next[0], next[1]], details.activeThumbIndex) === false;
          } else if (props.variant !== 'range' && typeof next === 'number') {
            cancelled = props.onChange?.(details.event, next, details.activeThumbIndex) === false;
          }
        }

        if (cancelled || (!prevented && details.event.defaultPrevented)) {
          details.cancel();
        }
      }}
      onValueCommitted={(next, details) => {
        if (onChangeCommitted) {
          if (props.variant === 'range' && typeof next !== 'number') {
            props.onChangeCommitted?.(details.event, [next[0], next[1]]);
          } else if (props.variant !== 'range' && typeof next === 'number') {
            props.onChangeCommitted?.(details.event, next);
          }
        }
      }}
      render={(rootProps, state) => {
        const ownerState: SliderOwnerState = {
          variant,
          size,
          orientation: state.orientation,
          disabled: state.disabled,
          min,
          max,
          step,
          shiftStep,
          minStepsBetweenValues,
          marks: points,
          marked: points.some((mark) => mark.label != null),
          values: state.values,
          activeThumbIndex: state.activeThumbIndex,
          dragging: state.dragging,
          valueLabelDisplay,
        };
        const resolvedRootProps = resolveSlotProps(slotProps.root, ownerState);
        const mergedRootProps = mergeSlotProps<'div'>(rootProps, resolvedRootProps);
        const rootDirection = resolvedRootProps?.dir ?? direction;
        const labelledBy = mergedRootProps['aria-labelledby'] ?? (label != null ? labelId : undefined);

        return (
          <Root
            {...mergedRootProps}
            className={[
              mergedRootProps.className,
              sliderClasses[state.orientation],
              state.disabled && sliderClasses.disabled,
              ownerState.marked && sliderClasses.marked,
              rootDirection === 'rtl' && sliderClasses.rtl,
            ]
              .filter(Boolean)
              .join(' ')}
            ref={mergeSlotRefs(rootProps.ref, resolvedRootProps?.ref)}
            role={rootProps.role}
            aria-labelledby={labelledBy}
            data-md3-slider=""
            data-md3-slider-direction={rootDirection === 'rtl' ? 'rtl' : 'ltr'}
            data-disabled={state.disabled ? '' : undefined}
            data-dragging={state.dragging ? '' : undefined}
            data-orientation={state.orientation}
            data-variant={variant}
            data-size={size}
            data-has-mark-labels={ownerState.marked}
          >
            <DirectionProvider direction={rootDirection === 'rtl' ? 'rtl' : 'ltr'}>
              <span hidden ref={anchorRef} />
              {label != null && (
                <div id={labelId} className={`${sliderLabel} ${sliderClasses.label}`}>
                  {label}
                </div>
              )}
              <BaseSlider.Control className={`${sliderControl} ${sliderClasses.control}`} data-md3-slider-control="">
                <SliderTrack ownerState={ownerState} icon={icon} slots={slots} slotProps={slotProps} />
                {thumbIndices.map((index) => (
                  <SliderThumb
                    key={index}
                    index={index}
                    ownerState={ownerState}
                    inputRef={index === 0 ? inputRef : undefined}
                    ariaLabel={getAriaLabel?.(index)}
                    rootAriaLabel={mergedRootProps['aria-label']}
                    labelledBy={getAriaLabel ? undefined : labelledBy}
                    describedBy={mergedRootProps['aria-describedby']}
                    hasLabel={label != null}
                    getAriaValueText={
                      getAriaValueText
                        ? (_formatted, currentValue, thumbIndex) => getAriaValueText(currentValue, thumbIndex)
                        : undefined
                    }
                    valueLabel={
                      valueLabelFormat
                        ? valueLabelFormat(state.values[index]!, index)
                        : formatter.format(state.values[index]!)
                    }
                    slots={slots}
                    slotProps={slotProps}
                  />
                ))}
              </BaseSlider.Control>
            </DirectionProvider>
          </Root>
        );
      }}
    />
  );
}

registerSlotComponent(Slider);
