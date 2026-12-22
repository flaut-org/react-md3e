'use client';

import { Button as BaseButton } from '@base-ui/react/button';
import { createElement, useEffect, useRef, useState } from 'react';
import type { ElementType } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { slotRender } from '../../../internal/slots/render-slot-element';
import type { SlotProps, SlotPropsValue } from '../../../internal/slots/slots.types';
import { calendarChoices } from '../calendar.styles';
import { calendarClasses } from '../calendar.classes';
import type { CalendarChoiceState, CalendarOwnerState } from '../calendar.types';

interface CalendarChoice {
  readonly date: Temporal.PlainDate;
  readonly label: string;
  readonly selected: boolean;
  readonly disabled: boolean;
}

interface CalendarChoicesProps {
  readonly items: readonly CalendarChoice[];
  readonly columns: number;
  readonly label: string;
  readonly active: number;
  readonly readOnly: boolean;
  readonly onSelect: (date: Temporal.PlainDate, choice: HTMLElement) => void;
  readonly ownerState: CalendarOwnerState;
  readonly buttonSlot?: ElementType | undefined;
  readonly buttonProps?: SlotPropsValue<SlotProps<'button'>, CalendarChoiceState> | undefined;
}

export function CalendarChoices({
  items,
  columns,
  label,
  active,
  readOnly,
  onSelect,
  ownerState,
  buttonSlot,
  buttonProps,
}: CalendarChoicesProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const decoratedItems = items.map((item) => {
    const props = resolveSlotProps(buttonProps, {
      ...ownerState,
      date: item.date,
      selected: item.selected,
      disabled: item.disabled,
    });

    return { ...item, props, disabled: item.disabled || Boolean(props?.disabled) };
  });
  const preferred = focused ?? active;
  const focusIndex =
    decoratedItems[preferred] && !decoratedItems[preferred].disabled
      ? preferred
      : decoratedItems.findIndex((item) => !item.disabled);

  useEffect(() => {
    const group = groupRef.current;
    const button = group?.querySelector<HTMLElement>('[tabindex="0"]');

    if (group && button) {
      group.scrollTop = button.offsetTop - group.clientHeight / 2 + button.clientHeight / 2;
    }
  }, []);

  return (
    <div
      ref={groupRef}
      className={[calendarChoices, calendarClasses.choices, columns === 4 && calendarClasses.fourColumns]
        .filter(Boolean)
        .join(' ')}
      role="radiogroup"
      aria-label={label}
      aria-readonly={readOnly || undefined}
      data-columns={columns}
    >
      {decoratedItems.map((item, index) => (
        <BaseButton
          key={item.date.toString()}
          {...mergeSlotProps<'button'>(
            {
              className: ownerState.view === 'month' ? calendarClasses.monthButton : calendarClasses.yearButton,
              onFocus: (event) => {
                if (!event.defaultPrevented) {
                  setFocused(index);
                }
              },
              onClick: (event) => {
                if (!event.defaultPrevented) {
                  onSelect(item.date, event.currentTarget);
                }
              },
              onKeyDown: (event) => {
                if (event.defaultPrevented) {
                  return;
                }

                const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
                let step = 0;
                let target = index;

                switch (event.key) {
                  case 'ArrowLeft':
                    step = rtl ? 1 : -1;
                    break;
                  case 'ArrowRight':
                    step = rtl ? -1 : 1;
                    break;
                  case 'ArrowUp':
                    step = -columns;
                    break;
                  case 'ArrowDown':
                    step = columns;
                    break;
                  case 'Home':
                    target = 0;
                    step = 1;
                    break;
                  case 'End':
                    target = decoratedItems.length - 1;
                    step = -1;
                    break;
                  default:
                    return;
                }

                event.preventDefault();

                if (event.key !== 'Home' && event.key !== 'End') {
                  target += step;
                }

                while (target >= 0 && target < decoratedItems.length && decoratedItems[target]?.disabled) {
                  target += step;
                }

                event.currentTarget
                  .closest('[role="radiogroup"]')
                  ?.querySelector<HTMLElement>(`[data-calendar-choice="${target}"]`)
                  ?.focus();
              },
            },
            item.props,
          )}
          render={slotRender(buttonSlot ? createElement(buttonSlot) : undefined)}
          nativeButton={!buttonSlot || typeof buttonSlot !== 'string' || buttonSlot === 'button'}
          type="button"
          role="radio"
          aria-checked={item.selected}
          disabled={item.disabled}
          tabIndex={index === focusIndex ? 0 : -1}
          data-calendar-choice={index}
        >
          {item.label}
        </BaseButton>
      ))}
    </div>
  );
}
