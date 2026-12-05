'use client';

import { Button as BaseButton } from '@base-ui/react/button';
import { createElement } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { registerSlotComponent, slotRender } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { calendarDay } from '../calendar.styles';
import type { CalendarDayProps, CalendarDayState } from '../calendar.types';
import { calendarDayClasses } from './calendar-day.classes';

export function CalendarDay({
  day,
  selected,
  today,
  outsideCurrentMonth,
  disabled,
  isHighlighting,
  isStartOfHighlighting,
  isEndOfHighlighting,
  isPreviewing,
  isStartOfPreviewing,
  isEndOfPreviewing,
  children,
  slots,
  slotProps,
}: CalendarDayProps) {
  const ownerState: CalendarDayState = {
    day,
    selected,
    today,
    outsideCurrentMonth,
    disabled,
    ...(isHighlighting === undefined ? {} : { isHighlighting }),
    ...(isStartOfHighlighting === undefined ? {} : { isStartOfHighlighting }),
    ...(isEndOfHighlighting === undefined ? {} : { isEndOfHighlighting }),
    ...(isPreviewing === undefined ? {} : { isPreviewing }),
    ...(isStartOfPreviewing === undefined ? {} : { isStartOfPreviewing }),
    ...(isEndOfPreviewing === undefined ? {} : { isEndOfPreviewing }),
  };
  const rootProps = mergeSlotProps<'button'>(
    {
      className: [
        calendarDay,
        calendarDayClasses.root,
        selected && calendarDayClasses.selected,
        today && calendarDayClasses.today,
        outsideCurrentMonth && calendarDayClasses.outsideCurrentMonth,
        isHighlighting && calendarDayClasses.inRange,
        isStartOfHighlighting && calendarDayClasses.rangeStart,
        isEndOfHighlighting && calendarDayClasses.rangeEnd,
        isPreviewing && calendarDayClasses.preview,
        isStartOfPreviewing && calendarDayClasses.previewStart,
        isEndOfPreviewing && calendarDayClasses.previewEnd,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const Root = slots?.root;

  return (
    <BaseButton
      {...rootProps}
      className={[rootProps.className, (disabled || rootProps.disabled) && calendarDayClasses.disabled]
        .filter(Boolean)
        .join(' ')}
      type="button"
      disabled={disabled || rootProps.disabled}
      nativeButton={!Root || Root === 'button' || typeof Root !== 'string'}
      render={slotRender(Root ? createElement(Root) : undefined)}
      data-date={day.toString()}
      data-selected={selected}
      data-today={today}
      data-outside={outsideCurrentMonth}
      data-in-range={isHighlighting}
      data-range-start={isStartOfHighlighting}
      data-range-end={isEndOfHighlighting}
      data-preview={isPreviewing}
      data-preview-start={isStartOfPreviewing}
      data-preview-end={isEndOfPreviewing}
    >
      {children ?? day.day}
    </BaseButton>
  );
}

registerSlotComponent(CalendarDay, 'root');
