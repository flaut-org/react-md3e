import type { CSSProperties, ReactNode } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { slotComponent } from '../../../internal/slots/render-slot-element';
import type { SliderMarkOwnerState, SliderOwnerState, SliderSlotProps, SliderSlots } from '../slider.types';
import { sliderTrackSegments } from './slider-track.helpers';
import { sliderClasses } from '../slider.classes';
import {
  sliderTrack,
  sliderTrackSegment,
  sliderStops,
  sliderStop,
  sliderInsetIcon,
  sliderMarkLabel,
} from '../slider.styles';

interface SliderTrackProps {
  readonly ownerState: SliderOwnerState;
  readonly icon: ReactNode;
  readonly slots: SliderSlots;
  readonly slotProps: SliderSlotProps;
}

export function SliderTrack({ ownerState, icon, slots, slotProps }: SliderTrackProps) {
  const { variant, size, orientation, values, min, max, marks } = ownerState;
  const positions = values.map((value) => ((value - min) / (max - min)) * 100);
  const segments = sliderTrackSegments(variant, positions);
  const stops = new Set([...marks.map((mark) => mark.value), max, ...(variant === 'standard' ? [] : [min])]);
  const stopPoints = [...stops].map((value, index) => {
    const position = ((value - min) / (max - min)) * 100;
    const contains = (segment: (typeof segments)[number]) => position >= segment.from && position <= segment.to;
    const owner = segments.find((segment) => segment.active && contains(segment)) ?? segments.find(contains)!;

    return {
      value,
      index,
      owner,
      fraction: owner.to === owner.from ? 0 : (position - owner.from) / (owner.to - owner.from),
    };
  });
  const Mark = slotComponent(slots.mark ?? 'span');
  const MarkLabel = slotComponent(slots.markLabel ?? 'span');

  return (
    <div className={`${sliderTrack} ${sliderClasses.trackContainer}`} data-md3-slider-track="" aria-hidden="true">
      {segments.map((segment, index) => {
        const Segment = slotComponent((segment.active ? slots.track : slots.rail) ?? 'span');
        const segmentProps = mergeSlotProps<'span'>(
          {
            className: `${sliderTrackSegment} ${segment.active ? sliderClasses.track : sliderClasses.rail}`,
            style: {
              '--_from': `${segment.from}%`,
              '--_to': `${segment.to}%`,
              '--_gap-start': segment.gapStart ? 'var(--_gap)' : '0px',
              '--_gap-end': segment.gapEnd ? 'var(--_gap)' : '0px',
              '--_start-radius': segment.from === 0 && !segment.gapStart ? 'var(--_track-radius)' : '2px',
              '--_end-radius': segment.to === 100 && !segment.gapEnd ? 'var(--_track-radius)' : '2px',
            } as CSSProperties,
          },
          resolveSlotProps(segment.active ? slotProps.track : slotProps.rail, { ...ownerState, ...segment, index }),
        );

        return (
          <Segment
            key={segment.part}
            {...segmentProps}
            data-md3-slider-segment=""
            data-part={segment.part}
            data-active={segment.active}
            aria-hidden="true"
          >
            <span className={`${sliderStops} ${sliderClasses.stops}`}>
              {stopPoints
                .filter((point) => point.owner === segment)
                .map((point) => {
                  const markState: SliderMarkOwnerState = {
                    ...ownerState,
                    index: point.index,
                    value: point.value,
                    active: segment.active,
                  };
                  const markProps = mergeSlotProps<'span'>(
                    {
                      className: `${sliderStop} ${sliderClasses.mark}`,
                      style: { '--_mark-fraction': point.fraction } as CSSProperties,
                    },
                    resolveSlotProps(slotProps.mark, markState),
                  );

                  return (
                    <Mark
                      key={point.value}
                      {...markProps}
                      data-md3-slider-stop=""
                      data-active={segment.active}
                      data-at-start={point.value === min}
                      data-at-end={point.value === max}
                      data-hidden={values.includes(point.value)}
                      aria-hidden="true"
                    />
                  );
                })}
            </span>
            {segment.active && icon != null && (
              <>
                <span
                  className={`${sliderInsetIcon} ${sliderClasses.insetIcon}`}
                  data-placement="active"
                  data-orientation={orientation}
                  data-size={size}
                  data-md3-slider-icon=""
                >
                  {icon}
                </span>
                <span
                  className={`${sliderInsetIcon} ${sliderClasses.insetIcon}`}
                  data-placement="inactive"
                  data-orientation={orientation}
                  data-size={size}
                  data-md3-slider-icon=""
                >
                  {icon}
                </span>
              </>
            )}
          </Segment>
        );
      })}
      {marks.map((mark, index) => {
        if (mark.label == null) {
          return null;
        }

        const position = ((mark.value - min) / (max - min)) * 100;
        const markState: SliderMarkOwnerState = {
          ...ownerState,
          index,
          value: mark.value,
          active: segments.some((segment) => segment.active && position >= segment.from && position <= segment.to),
        };
        const markLabelProps = mergeSlotProps<'span'>(
          {
            className: `${sliderMarkLabel} ${sliderClasses.markLabel}`,
            style: { '--_mark-position': `${position}%` } as CSSProperties,
          },
          resolveSlotProps(slotProps.markLabel, markState),
        );

        return (
          <MarkLabel key={mark.value} {...markLabelProps} data-md3-slider-mark-label="" aria-hidden="true">
            <span className={sliderClasses.markLabelContent}>{mark.label}</span>
          </MarkLabel>
        );
      })}
    </div>
  );
}
