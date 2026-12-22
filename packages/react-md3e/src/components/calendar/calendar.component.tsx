'use client';

import { Button as BaseButton } from '@base-ui/react/button';
import { createElement, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ElementType, ReactNode } from 'react';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { createSlotElement, renderSlotElement, slotRender } from '../../internal/slots/render-slot-element';
import type { SlotProps } from '../../internal/slots/slots.types';
import { IconButton } from '../icon-button';
import { CalendarDay } from './calendar-day/calendar-day.component';
import { CalendarChoices } from './calendar-choices/calendar-choices.component';
import { CalendarTransition } from './calendar-transition/calendar-transition.component';
import { revealCalendarFocus } from './calendar-focus';
import {
  calendarBounds,
  calendarValue,
  calendarWeeks,
  clampDate,
  dateFormatter,
  defaultLocaleText,
  findEnabledDate,
  monthStart,
  sameMonth,
  toCalendarDate,
  weekInfo,
  weekNumber,
} from './calendar-date';
import { keyboardDate } from './calendar-keyboard';
import { validateDate } from '../date-entry/date-entry-validation';
import { calendarHeader, calendarLoading, calendarRoot, calendarTable, calendarWeekdays } from './calendar.styles';
import { calendarClasses } from './calendar.classes';
import type {
  CalendarDaySlotProps,
  CalendarDayState,
  CalendarOwnerState,
  CalendarProps,
  CalendarValueFormat,
  CalendarView,
} from './calendar.types';

const defaultViews: readonly CalendarView[] = ['year', 'day'];
const dayStateKeys = new Set([
  'day',
  'selected',
  'today',
  'outsideCurrentMonth',
  'disabled',
  'isHighlighting',
  'isStartOfHighlighting',
  'isEndOfHighlighting',
  'isPreviewing',
  'isStartOfPreviewing',
  'isEndOfPreviewing',
]);

/** Semantic day state belongs to CalendarDay; decorations belong to its native button. */
function dayNativeProps(props: CalendarDaySlotProps | undefined): SlotProps<'button'> {
  return Object.fromEntries(
    Object.entries(props ?? {}).filter(([name]) => name !== 'children' && !dayStateKeys.has(name)),
  );
}

function decorateDayState(state: CalendarDayState, props: CalendarDaySlotProps | undefined): CalendarDayState {
  return {
    ...state,
    ...Object.fromEntries(Object.entries(props ?? {}).filter(([name]) => dayStateKeys.has(name))),
    day: state.day,
    disabled: state.disabled || Boolean(props?.disabled),
  };
}

function navigationButton(Slot: ElementType | undefined, props: SlotProps<'button'>, icon: ReactNode) {
  if (Slot) {
    return (
      <BaseButton
        {...props}
        nativeButton={typeof Slot !== 'string' || Slot === 'button'}
        render={slotRender(createElement(Slot))}
      >
        {icon}
      </BaseButton>
    );
  }

  // Appearance remains an own IconButton prop when its native props are routed through a slot.
  return renderSlotElement(
    <IconButton
      variant="standard"
      disabled={Boolean(props.disabled)}
      slotProps={{
        root: {
          'aria-label': props['aria-label'] ?? '',
          ...(props['aria-labelledby'] !== undefined ? { 'aria-labelledby': props['aria-labelledby'] } : {}),
        },
      }}
    >
      {icon}
    </IconButton>,
    props,
  );
}

function calendarIcon(Slot: ElementType | undefined, props: SlotProps<'svg'>, fallback: ReactNode) {
  return createSlotElement(
    Slot ?? 'svg',
    { 'viewBox': '0 0 24 24', ...props, 'aria-hidden': true },
    Slot ? null : fallback,
  );
}

export function Calendar<Format extends CalendarValueFormat = 'temporal'>({
  value,
  defaultValue = null,
  valueFormat,
  onChange,
  locale = 'en-US',
  localeText,
  timezone,
  today: todayProp,
  referenceDate,
  minDate,
  maxDate,
  disablePast = false,
  disableFuture = false,
  disableHighlightToday = false,
  disabled = false,
  readOnly = false,
  autoFocus = false,
  reduceAnimations = false,
  loading = false,
  renderLoading,
  showDaysOutsideCurrentMonth = false,
  fixedWeekNumber,
  displayWeekNumber = false,
  weekStartsOn,
  dayOfWeekFormatter,
  onMonthChange,
  onFocusedViewChange,
  views = defaultViews,
  view: viewProp,
  openTo = 'day',
  onViewChange,
  onYearChange,
  shouldDisableDate,
  shouldDisableMonth,
  shouldDisableYear,
  monthsPerRow = 3,
  yearsPerRow = 3,
  yearsOrder = 'asc',
  currentMonth,
  focusedDate: focusedDateProp,
  onFocusedDateChange,
  slots,
  slotProps,
  classes,
}: CalendarProps<Format>) {
  const [initialBounds] = useState(() =>
    calendarBounds({
      ...(timezone ? { timezone } : {}),
      ...(todayProp !== undefined ? { today: todayProp } : {}),
    }),
  );
  const { today, min, max } = calendarBounds({
    today: todayProp ?? initialBounds.today,
    ...(minDate !== undefined ? { minDate } : {}),
    ...(maxDate !== undefined ? { maxDate } : {}),
    ...(timezone !== undefined ? { timezone } : {}),
    disablePast,
    disableFuture,
  });
  const [uncontrolledValue, setUncontrolledValue] = useState(() =>
    defaultValue === null ? null : toCalendarDate(defaultValue, timezone),
  );
  const suppliedValue = value === undefined ? uncontrolledValue : value;
  const selected = suppliedValue === null ? null : toCalendarDate(suppliedValue, timezone);
  const selectedKey = selected?.toString() ?? null;
  const initialDate = selected ?? (referenceDate ? toCalendarDate(referenceDate, timezone) : today);
  const [navigation, setNavigation] = useState(() => ({
    month: monthStart(clampDate(initialDate, min, max)),
    valueKey: selectedKey,
  }));
  const [focused, setFocused] = useState(initialDate);
  const [uncontrolledView, setUncontrolledView] = useState(views.includes(openTo) ? openTo : views[0]);
  const view = viewProp ?? uncontrolledView;
  const rootRef = useRef<HTMLDivElement>(null);
  const [pendingFocus, setPendingFocus] = useState(autoFocus);
  const headingId = useId();
  const text = { ...defaultLocaleText, ...localeText };
  const formats = useMemo(
    () => ({
      month: dateFormatter(locale, { month: 'long', year: 'numeric' }),
      day: dateFormatter(locale, { dateStyle: 'full' }),
      weekday: dateFormatter(locale, { weekday: 'narrow' }),
      weekdayFull: dateFormatter(locale, { weekday: 'long' }),
      monthShort: dateFormatter(locale, { month: 'short' }),
      year: dateFormatter(locale, { year: 'numeric' }),
      number: new Intl.NumberFormat(locale, { useGrouping: false }),
    }),
    [locale],
  );
  const { firstDay } = weekInfo(locale, weekStartsOn);

  if (!view || !views.length || !views.includes(view) || new Set(views).size !== views.length) {
    throw new RangeError('Calendar view/openTo must belong to a nonempty list of unique views.');
  }

  if (navigation.valueKey !== selectedKey) {
    setNavigation({
      month: selected ? monthStart(clampDate(selected, min, max)) : navigation.month,
      valueKey: selectedKey,
    });

    if (selected) {
      setFocused(selected);
    }
  }

  const month = monthStart(
    currentMonth ? toCalendarDate(currentMonth, timezone) : clampDate(navigation.month, min, max),
  );
  const monthKey = month.toString();
  const ownerState: CalendarOwnerState = {
    value: selected,
    currentMonth: month,
    view,
    disabled,
    readOnly,
    loading,
    reduceAnimations,
    showDaysOutsideCurrentMonth,
    displayWeekNumber,
  };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const headerProps = resolveSlotProps(slotProps?.calendarHeader, ownerState);
  const gridProps = resolveSlotProps(slotProps?.grid, ownerState);
  const transitionProps = resolveSlotProps(slotProps?.viewTransitionContainer, ownerState);
  const previousProps = resolveSlotProps(slotProps?.previousIconButton, ownerState);
  const nextProps = resolveSlotProps(slotProps?.nextIconButton, ownerState);
  const switchProps = resolveSlotProps(slotProps?.switchViewButton, ownerState);
  const leftIconProps = resolveSlotProps(slotProps?.leftArrowIcon, ownerState);
  const rightIconProps = resolveSlotProps(slotProps?.rightArrowIcon, ownerState);
  const switchIconProps = resolveSlotProps(slotProps?.switchViewIcon, ownerState);
  const mergedRootRef = useMergedRefs(rootRef, rootProps?.ref);
  const isDisabled = (day: Temporal.PlainDate) =>
    disabled ||
    validateDate(
      day,
      {
        ...(shouldDisableYear ? { shouldDisableYear } : {}),
        ...(shouldDisableMonth ? { shouldDisableMonth } : {}),
        ...(shouldDisableDate ? { shouldDisableDate } : {}),
      },
      { today, min, max },
    ) !== null;
  let candidate: Temporal.PlainDate | null = focused;

  if (focusedDateProp !== undefined) {
    candidate = focusedDateProp === null ? null : toCalendarDate(focusedDateProp, timezone);
  }

  let focusTarget = candidate;

  if (!candidate || !sameMonth(candidate, month)) {
    focusTarget = focusedDateProp === undefined ? month.with({ day: Math.min(focused.day, month.daysInMonth) }) : null;
  }

  const activeDay = focusTarget
    ? (findEnabledDate(focusTarget, 1, month, month.with({ day: month.daysInMonth }), isDisabled) ??
      findEnabledDate(focusTarget, -1, month, month.with({ day: month.daysInMonth }), isDisabled))
    : null;
  const focusKey = activeDay?.toString();

  useLayoutEffect(() => {
    if (pendingFocus && !loading) {
      const selector =
        view === 'day'
          ? `[data-calendar-current] [data-date="${focusKey}"]`
          : '[data-calendar-current] [data-calendar-choice][tabindex="0"]';
      const target = rootRef.current?.querySelector<HTMLElement>(selector);

      if (target) {
        setPendingFocus(false);
        target.focus({ preventScroll: true });
      }
    }
  }, [monthKey, focusKey, view, loading, pendingFocus]);

  const changeMonth = (next: Temporal.PlainDate) => {
    const target = monthStart(clampDate(next, min, max));

    if (!disabled && !sameMonth(target, month)) {
      setNavigation({ month: target, valueKey: selectedKey });
      onMonthChange?.(target);
    }
  };
  const changeView = (next: CalendarView) => {
    if (!disabled && next !== view) {
      setPendingFocus(true);
      setUncontrolledView(next);
      onViewChange?.(next);
    }
  };
  const focusDay = (day: Temporal.PlainDate) => {
    setPendingFocus(true);
    setFocused(day);
    onFocusedDateChange?.(day);
    changeMonth(day);
  };
  const selectDate = (day: Temporal.PlainDate, choice?: HTMLElement) => {
    if (disabled || readOnly || isDisabled(day)) {
      return;
    }

    const order: readonly CalendarView[] = ['year', 'month', 'day'];
    const nextView = order.slice(order.indexOf(view) + 1).find((entry) => views.includes(entry));

    if (value === undefined) {
      setUncontrolledValue(day);
    }

    onChange?.(calendarValue(day, valueFormat), nextView ? 'partial' : 'finish', view);
    setFocused(day);
    changeMonth(day);

    if (view === 'year') {
      onYearChange?.(day);
    }

    if (nextView) {
      changeView(nextView);
    } else if (choice?.matches(':focus')) {
      setPendingFocus(true);
    }
  };
  const Day = slots?.day ?? CalendarDay;
  const weeks = calendarWeeks(month, firstDay, fixedWeekNumber);
  let nextHeaderView: CalendarView = views[0]!;

  if (view === 'day') {
    nextHeaderView = views.includes('year') ? 'year' : 'month';
  } else if (views.includes('day')) {
    nextHeaderView = 'day';
  }

  const weekdayHeader = (
    <div
      role="row"
      className={[calendarWeekdays, calendarClasses.weekdays, displayWeekNumber && calendarClasses.weekNumbers]
        .filter(Boolean)
        .join(' ')}
      data-calendar-weekdays=""
      data-week-numbers={displayWeekNumber}
    >
      {displayWeekNumber && (
        <span
          role="columnheader"
          className={calendarClasses.weekNumber}
          aria-label={text.weekNumber}
          data-week-number=""
        >
          #
        </span>
      )}
      {weeks[0]?.map((day) => (
        <span
          key={day.dayOfWeek}
          role="columnheader"
          className={calendarClasses.weekdayLabel}
          aria-label={formats.weekdayFull.format(day)}
        >
          {dayOfWeekFormatter?.(day) ?? formats.weekday.format(day)}
        </span>
      ))}
    </div>
  );
  const dayContent = (
    <table
      role="presentation"
      className={[calendarTable, calendarClasses.table, displayWeekNumber && calendarClasses.weekNumbers]
        .filter(Boolean)
        .join(' ')}
      data-week-numbers={displayWeekNumber}
    >
      <tbody className={calendarClasses.tableBody}>
        {weeks.map((week) => {
          const cells = week.map((day) => {
            const outside = !sameMonth(day, month);
            const state: CalendarDayState = {
              day,
              selected: selected?.equals(day) ?? false,
              today: !disableHighlightToday && day.equals(today),
              outsideCurrentMonth: outside,
              disabled: isDisabled(day),
            };
            const extra = resolveSlotProps(slotProps?.day, state);

            return {
              day,
              outside,
              extra,
              dayState: decorateDayState(state, extra),
            };
          });
          const previewIndices = cells
            .map((cell, index) =>
              cell.dayState.isPreviewing && (!cell.outside || showDaysOutsideCurrentMonth) ? index : -1,
            )
            .filter((index) => index >= 0);
          const firstPreview = previewIndices[0] ?? -1;
          const lastPreview = previewIndices.at(-1) ?? -1;
          const previewStart = cells[firstPreview]?.dayState;
          const previewEnd = cells[lastPreview]?.dayState;
          const columnOffset = displayWeekNumber ? 1 : 0;

          return (
            <tr
              key={week[0]!.toString()}
              role="row"
              className={[
                calendarClasses.weekRow,
                firstPreview >= 0 && calendarClasses.previewRow,
                previewStart?.isStartOfPreviewing && calendarClasses.previewStart,
                previewEnd?.isEndOfPreviewing && calendarClasses.previewEnd,
                previewStart?.selected && calendarClasses.previewStartSelected,
                previewEnd?.selected && calendarClasses.previewEndSelected,
              ]
                .filter(Boolean)
                .join(' ')}
              data-preview-first={firstPreview < 0 ? undefined : firstPreview + columnOffset}
              data-preview-last={lastPreview < 0 ? undefined : lastPreview + columnOffset}
              data-preview-start={previewStart?.isStartOfPreviewing}
              data-preview-end={previewEnd?.isEndOfPreviewing}
              data-preview-start-selected={previewStart?.selected}
              data-preview-end-selected={previewEnd?.selected}
            >
              {displayWeekNumber && (
                <th scope="row" role="rowheader" className={calendarClasses.weekNumber} data-week-number="">
                  {formats.number.format(weekNumber(week[0]!))}
                </th>
              )}
              {cells.map(({ day, outside, extra, dayState }) => {
                if (outside && !showDaysOutsideCurrentMonth) {
                  return (
                    <td key={day.toString()} role="gridcell" className={calendarClasses.dayCell} aria-hidden="true" />
                  );
                }

                const nativeDayProps = {
                  ...mergeSlotProps<'button'>(
                    {
                      'className': [calendarClasses.day, classes?.day].filter(Boolean).join(' '),
                      'aria-label': formats.day.format(day),
                      'onFocus': (event) => {
                        if (!event.defaultPrevented) {
                          setFocused(day);
                          onFocusedDateChange?.(day);
                        }
                      },
                      'onClick': (event) => {
                        if (!event.defaultPrevented) {
                          selectDate(day);
                        }
                      },
                      'onKeyDown': (event) => {
                        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
                          return;
                        }

                        const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
                        const target = keyboardDate(day, event.key, event.shiftKey, rtl, firstDay);

                        if (target) {
                          event.preventDefault();

                          const direction = Temporal.PlainDate.compare(target, day) < 0 ? -1 : 1;
                          const enabled = findEnabledDate(target, direction, min, max, isDisabled);

                          if (enabled) {
                            focusDay(enabled);
                          }
                        }
                      },
                    },
                    dayNativeProps(extra),
                  ),
                  'type': 'button' as const,
                  'disabled': dayState.disabled,
                  'data-date': day.toString(),
                  'data-outside': outside,
                  'tabIndex': !outside && day.equals(activeDay ?? month) && activeDay ? 0 : -1,
                  'aria-current': day.equals(today) ? ('date' as const) : undefined,
                };
                const dayLabel = extra?.children ?? formats.number.format(day.day);
                const renderedDay =
                  typeof Day === 'string' ? (
                    <BaseButton
                      {...nativeDayProps}
                      nativeButton={Day === 'button'}
                      render={slotRender(createElement(Day))}
                    >
                      {dayLabel}
                    </BaseButton>
                  ) : (
                    renderSlotElement(createElement(Day, dayState, dayLabel), nativeDayProps)
                  );

                return (
                  <td
                    key={day.toString()}
                    className={[
                      calendarClasses.dayCell,
                      dayState.isHighlighting && calendarClasses.cellInRange,
                      dayState.isStartOfHighlighting && calendarClasses.cellRangeStart,
                      dayState.isEndOfHighlighting && calendarClasses.cellRangeEnd,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-selected={dayState.selected || dayState.isHighlighting || false}
                    role="gridcell"
                    data-in-range={dayState.isHighlighting}
                    data-range-start={dayState.isStartOfHighlighting}
                    data-range-end={dayState.isEndOfHighlighting}
                    data-preview={dayState.isPreviewing}
                    data-preview-start={dayState.isStartOfPreviewing}
                    data-preview-end={dayState.isEndOfPreviewing}
                  >
                    {renderedDay}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
  const choices =
    view === 'month'
      ? Array.from({ length: 12 }, (_, index) => {
          const date = month.with({ month: index + 1 });

          return {
            date,
            label: formats.monthShort.format(date),
            selected: Boolean(selected && sameMonth(selected, date)),
            disabled:
              disabled ||
              Temporal.PlainDate.compare(date.with({ day: date.daysInMonth }), min) < 0 ||
              Temporal.PlainDate.compare(date, max) > 0 ||
              Boolean(shouldDisableMonth?.(date)) ||
              Boolean(shouldDisableYear?.(date.with({ month: 1 }))),
          };
        })
      : Array.from({ length: view === 'year' ? Math.max(0, max.year - min.year + 1) : 0 }, (_, index) => {
          const year = yearsOrder === 'asc' ? min.year + index : max.year - index;
          const date = month.with({ year });

          return {
            date,
            label: formats.year.format(date),
            selected: selected?.year === year,
            disabled: disabled || Boolean(shouldDisableYear?.(date.with({ month: 1 }))),
          };
        });

  const heading = (
    <span id={headingId} aria-live="polite" aria-atomic="true" className={calendarClasses.headingLabel}>
      {formats.month.format(month)}
    </span>
  );

  const header = createSlotElement(
    slots?.calendarHeader ?? 'div',
    {
      ...mergeSlotProps<'div'>(
        { className: [calendarHeader, calendarClasses.calendarHeader, classes?.header].filter(Boolean).join(' ') },
        headerProps,
      ),
      'data-calendar-header': '',
    },
    <div className={calendarClasses.heading} data-calendar-heading="">
      {views.length > 1 ? (
        <BaseButton
          {...mergeSlotProps<'button'>(
            {
              'className': calendarClasses.switchViewButton,
              'aria-label': `${formats.month.format(month)}. ${text.switchView(nextHeaderView)}`,
              'onClick': (event) => {
                if (!event.defaultPrevented) {
                  changeView(nextHeaderView);
                }
              },
            },
            switchProps,
          )}
          render={slotRender(slots?.switchViewButton ? createElement(slots.switchViewButton) : undefined)}
          nativeButton={
            !slots?.switchViewButton ||
            typeof slots.switchViewButton !== 'string' ||
            slots.switchViewButton === 'button'
          }
          type="button"
          role="button"
          data-calendar-heading-button=""
          disabled={disabled || Boolean(switchProps?.disabled)}
        >
          {heading}
          {calendarIcon(
            slots?.switchViewIcon,
            mergeSlotProps<'svg'>({ className: calendarClasses.switchViewIcon }, switchIconProps),
            <path fill="currentColor" d={view === 'day' ? 'm7 10 5 5 5-5z' : 'm7 14 5-5 5 5z'} />,
          )}
        </BaseButton>
      ) : (
        heading
      )}
    </div>,
    navigationButton(
      slots?.previousIconButton,
      {
        ...mergeSlotProps<'button'>(
          {
            'className': calendarClasses.previousIconButton,
            'aria-label': text.previousMonth,
            'onClick': (event) => {
              if (!event.defaultPrevented) {
                changeMonth(month.subtract({ months: 1 }));
              }
            },
          },
          previousProps,
        ),
        'type': 'button',
        'role': 'button',
        'disabled':
          disabled ||
          Boolean(previousProps?.disabled) ||
          view !== 'day' ||
          Temporal.PlainDate.compare(month, monthStart(min)) <= 0,
        'data-calendar-previous-button': '',
      },
      calendarIcon(
        slots?.leftArrowIcon,
        {
          ...mergeSlotProps<'svg'>({ className: calendarClasses.leftArrowIcon }, leftIconProps),
          'data-calendar-arrow': '',
        },
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m15 6-6 6 6 6"
        />,
      ),
    ),
    navigationButton(
      slots?.nextIconButton,
      {
        ...mergeSlotProps<'button'>(
          {
            'className': calendarClasses.nextIconButton,
            'aria-label': text.nextMonth,
            'onClick': (event) => {
              if (!event.defaultPrevented) {
                changeMonth(month.add({ months: 1 }));
              }
            },
          },
          nextProps,
        ),
        'type': 'button',
        'role': 'button',
        'disabled':
          disabled ||
          Boolean(nextProps?.disabled) ||
          view !== 'day' ||
          Temporal.PlainDate.compare(month, monthStart(max)) >= 0,
        'data-calendar-next-button': '',
      },
      calendarIcon(
        slots?.rightArrowIcon,
        {
          ...mergeSlotProps<'svg'>({ className: calendarClasses.rightArrowIcon }, rightIconProps),
          'data-calendar-arrow': '',
        },
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9 6 6 6-6 6"
        />,
      ),
    ),
  );
  const content = loading ? (
    <div className={`${calendarLoading} ${calendarClasses.loading}`} role="status">
      {renderLoading?.() ?? text.loading}
    </div>
  ) : (
    createSlotElement(
      slots?.grid ?? 'div',
      {
        ...mergeSlotProps<'div'>({ className: calendarClasses.grid }, gridProps),
        'role': view === 'day' ? 'grid' : undefined,
        'aria-labelledby': view === 'day' ? headingId : undefined,
        'aria-readonly': view === 'day' ? readOnly || undefined : undefined,
        'aria-multiselectable': view === 'day' ? gridProps?.['aria-multiselectable'] : undefined,
        'data-md3-calendar-grid': view === 'day' ? '' : undefined,
      },
      view === 'day' && weekdayHeader,
      <CalendarTransition
        transitionKey={`${view}-${monthKey}`}
        order={month.year * 12 + month.month}
        reduceAnimations={reduceAnimations}
        className={classes?.viewTransitionContainer}
        root={slots?.viewTransitionContainer}
        rootProps={transitionProps}
      >
        {view === 'day' ? (
          <div className={calendarClasses.dayView} data-calendar-day-view="">
            {dayContent}
          </div>
        ) : (
          <CalendarChoices
            items={choices}
            columns={view === 'month' ? monthsPerRow : yearsPerRow}
            label={text.switchView(view)}
            active={Math.max(
              0,
              choices.findIndex((item) =>
                view === 'month' ? item.date.month === month.month : item.date.year === month.year,
              ),
            )}
            readOnly={readOnly}
            ownerState={ownerState}
            buttonSlot={view === 'month' ? slots?.monthButton : slots?.yearButton}
            buttonProps={view === 'month' ? slotProps?.monthButton : slotProps?.yearButton}
            onSelect={(date, choice) => {
              // A year/month choice retains the day where possible and respects boundary dates.
              const day = clampDate(
                date.with({ day: Math.min((selected ?? focused).day, date.daysInMonth) }),
                min,
                max,
              );
              const first = view === 'year' ? date.with({ month: 1, day: 1 }) : monthStart(date);
              const last = view === 'year' ? date.with({ month: 12, day: 31 }) : date.with({ day: date.daysInMonth });
              const lower = Temporal.PlainDate.compare(first, min) < 0 ? min : first;
              const upper = Temporal.PlainDate.compare(last, max) > 0 ? max : last;
              const enabled =
                findEnabledDate(day, 1, lower, upper, isDisabled) ?? findEnabledDate(day, -1, lower, upper, isDisabled);

              if (enabled) {
                selectDate(enabled, choice);
              }
            }}
          />
        )}
      </CalendarTransition>,
    )
  );

  return createSlotElement(
    slots?.root ?? 'div',
    {
      ...mergeSlotProps<'div'>(
        {
          'className': [
            calendarRoot,
            calendarClasses.root,
            displayWeekNumber && calendarClasses.weekNumbers,
            classes?.root,
          ]
            .filter(Boolean)
            .join(' '),
          'aria-label': text.calendarLabel,
          'onFocus': (event) => {
            if (!event.defaultPrevented) {
              revealCalendarFocus(event.currentTarget, event.target);

              if (!event.currentTarget.contains(event.relatedTarget)) {
                onFocusedViewChange?.(view, true);
              }
            }
          },
          'onBlur': (event) => {
            if (!event.defaultPrevented && !event.currentTarget.contains(event.relatedTarget)) {
              onFocusedViewChange?.(view, false);
            }
          },
        },
        rootProps,
      ),
      'ref': mergedRootRef,
      'role': 'group',
      'aria-disabled': disabled || undefined,
      'aria-busy': loading || undefined,
      'data-md3-calendar': '',
      'data-view': view,
      'data-week-numbers': displayWeekNumber,
    },
    header,
    content,
  );
}
