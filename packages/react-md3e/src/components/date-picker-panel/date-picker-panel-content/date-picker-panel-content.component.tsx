'use client';

import type { FocusEvent, ReactNode, RefObject } from 'react';
import type { useDatePickerState } from '../../../internal/hooks/use-date-picker-state.hook';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { SlotElement } from '../../../internal/slots/slot-element.component';
import { pickerAccessibleName } from '../date-picker-panel-slots';
import { Button } from '../../button';
import { IconButton } from '../../icon-button';
import { Typography } from '../../typography';
import { Divider } from '../../divider';
import { Calendar } from '../../calendar';
import type { CalendarProps } from '../../calendar/calendar.types';
import { RangeCalendar } from '../../range-calendar';
import type { RangeCalendarProps, RangePosition } from '../../range-calendar/range-calendar.types';
import { DateEntry } from '../../date-entry/date-entry.component';
import type { DatePickerLocaleText, DateValidationProps } from '../../date-entry/date-entry.types';
import type { TextFieldProps } from '../../text-field';
import type {
  DatePickerPanelOwnerState,
  DatePickerPanelSlots,
  DatePickerPanelSlotProps,
  DatePickerPanelPresentation,
} from '../date-picker-panel-slots.types';

type Dates = readonly (Temporal.PlainDate | null)[];

const ignoreValidation = () => {};

export interface DatePickerPanelContentProps {
  readonly state: ReturnType<typeof useDatePickerState>;
  readonly ownerState: DatePickerPanelOwnerState;
  readonly slots: DatePickerPanelSlots;
  readonly slotProps: DatePickerPanelSlotProps;
  readonly rules: DateValidationProps;
  readonly fieldProps: TextFieldProps;
  readonly calendarProps: CalendarProps | undefined;
  readonly rangeCalendarProps: RangeCalendarProps | undefined;
  readonly shouldDisableDate: ((day: Temporal.PlainDate, position: RangePosition) => boolean) | undefined;
  readonly calendarFits: boolean;
  readonly rangeMonth: Temporal.PlainDate;
  readonly firstRangeMonth: Temporal.PlainDate;
  readonly lastRangeMonth: Temporal.PlainDate;
  readonly changeRangeMonth: (month: Temporal.PlainDate) => void;
  readonly changeCalendar: (next: Dates, selectionState: 'partial' | 'finish') => void;
  readonly setMode: (mode: 'calendar' | 'input') => void;
  readonly title: string;
  readonly titleId: string;
  readonly text: DatePickerLocaleText;
  readonly headlineFormat: Intl.DateTimeFormat;
  readonly bodyRef: RefObject<HTMLDivElement | null>;
  readonly focusRef: RefObject<HTMLElement | null>;
  readonly format: string | undefined;
  readonly localeText: Partial<DatePickerLocaleText> | undefined;
  readonly startLabel: ReactNode;
  readonly endLabel: ReactNode;
  readonly presentation?: DatePickerPanelPresentation;
}

/** Deferred inside the real overlay so its native part callbacks follow that overlay's lifecycle. */
export function DatePickerPanelContent({
  state,
  ownerState,
  slots,
  slotProps,
  rules,
  fieldProps,
  calendarProps,
  rangeCalendarProps,
  shouldDisableDate,
  calendarFits,
  rangeMonth,
  firstRangeMonth,
  lastRangeMonth,
  changeRangeMonth,
  changeCalendar,
  setMode,
  title,
  titleId,
  text,
  headlineFormat,
  bodyRef,
  focusRef,
  format,
  localeText,
  startLabel,
  endLabel,
  presentation,
}: DatePickerPanelContentProps) {
  const { modal, range, mode, disabled, readOnly, reduceAnimations, clearable, closeOnSelect } = ownerState;
  const toolbarProps = modal ? resolveSlotProps(slotProps.toolbar, ownerState) : undefined;
  const modeButtonProps = modal ? resolveSlotProps(slotProps.switchModeButton, ownerState) : undefined;
  const modeIconProps = modal ? resolveSlotProps(slotProps.switchModeIcon, ownerState) : undefined;
  const contentProps = resolveSlotProps(slotProps.content, ownerState);
  const inputViewProps = modal ? resolveSlotProps(slotProps.inputView, ownerState) : undefined;
  const actionProps = modal || !closeOnSelect ? resolveSlotProps(slotProps.actionBar, ownerState) : undefined;
  const monthNavigationProps = range && modal ? resolveSlotProps(slotProps.monthNavigation, ownerState) : undefined;
  const previousProps = range && modal ? resolveSlotProps(slotProps.previousMonthsButton, ownerState) : undefined;
  const nextProps = range && modal ? resolveSlotProps(slotProps.nextMonthsButton, ownerState) : undefined;
  const previousIconProps = range && modal ? resolveSlotProps(slotProps.previousMonthsIcon, ownerState) : undefined;
  const nextIconProps = range && modal ? resolveSlotProps(slotProps.nextMonthsIcon, ownerState) : undefined;

  return (
    <>
      {modal && (
        <>
          <SlotElement
            elementType={slots.toolbar ?? 'div'}
            nativeProps={{
              ...mergeSlotProps<'div'>({ className: presentation?.toolbar }, toolbarProps),
              'data-picker-header': '',
            }}
          >
            <Typography
              component="h2"
              variant="labelLarge"
              slotProps={{ root: { 'id': titleId, 'className': presentation?.toolbarLabel, 'data-picker-label': '' } }}
            >
              {title}
            </Typography>
            <div className={presentation?.headlineRow} data-picker-headline-row="">
              <Typography
                variant={range ? 'titleLarge' : 'headlineLarge'}
                slotProps={{ root: { 'className': presentation?.headline, 'data-picker-headline': '' } }}
              >
                {state.current
                  .map((day, index) => {
                    if (day) {
                      return headlineFormat.format(day);
                    }

                    return range ? [text.start, text.end][index] : '—';
                  })
                  .join(range ? ' – ' : '')}
              </Typography>
              <IconButton
                variant="standard"
                disabled={!calendarFits}
                {...(slots.switchModeButton ? { slots: { root: slots.switchModeButton } } : {})}
                slotProps={{
                  root: {
                    ...pickerAccessibleName(
                      mergeSlotProps<'button'>({ className: presentation?.switchModeButton }, modeButtonProps),
                      mode === 'calendar' ? text.inputMode : text.calendarMode,
                    ),
                    onClick: (event) => {
                      modeButtonProps?.onClick?.(event);

                      if (!event.defaultPrevented) {
                        const next = mode === 'calendar' ? 'input' : 'calendar';

                        setMode(next);
                        requestAnimationFrame(() => {
                          bodyRef.current
                            ?.querySelector<HTMLElement>(
                              next === 'input'
                                ? '[data-picker-input] input:not([type="hidden"])'
                                : '[data-calendar-current] button[tabindex="0"]',
                            )
                            ?.focus();
                        });
                      }
                    },
                  },
                }}
              >
                <SlotElement
                  elementType={slots.switchModeIcon ?? 'svg'}
                  nativeProps={{
                    ...mergeSlotProps<'svg'>({ className: presentation?.switchModeIcon }, modeIconProps),
                    ...(modeIconProps?.tabIndex !== undefined ? { tabIndex: -1 } : {}),
                    ...(modeIconProps?.focusable !== undefined ? { focusable: false } : {}),
                    'viewBox': modeIconProps?.viewBox ?? '0 0 24 24',
                    'aria-hidden': true,
                  }}
                >
                  <path
                    fill="currentColor"
                    d={
                      mode === 'calendar'
                        ? 'm3 17 0 4 4 0L19 9l-4-4zM16 4l2-2 4 4-2 2z'
                        : 'M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zM5 10h14v10H5z'
                    }
                  />
                </SlotElement>
              </IconButton>
            </div>
          </SlotElement>
          <Divider />
        </>
      )}
      <SlotElement
        elementType={slots.content ?? 'div'}
        nativeProps={{
          ...mergeSlotProps<'div'>({ className: presentation?.content }, contentProps),
          'data-picker-content': '',
          'onFocusCapture': (event: FocusEvent<HTMLDivElement>) => {
            contentProps?.onFocusCapture?.(event);

            if (
              !event.defaultPrevented &&
              event.target instanceof HTMLElement &&
              event.target.closest('[data-md3-calendar]')
            ) {
              event.target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
            }
          },
          'ref': (node: HTMLDivElement | null) => {
            const body = bodyRef;
            const focus = focusRef;
            const attach = (current: HTMLDivElement | null) => {
              body.current = current;
              focus.current =
                current?.querySelector<HTMLElement>(
                  mode === 'input' && modal
                    ? '[data-picker-input] input:not([type="hidden"])'
                    : '[data-calendar-current] button[tabindex="0"]',
                ) ?? current;
            };
            const merged = mergeSlotRefs(attach, contentProps?.ref);

            return typeof merged === 'function' ? merged(node) : undefined;
          },
          'tabIndex': -1,
        }}
      >
        {modal && (
          <SlotElement
            elementType={slots.inputView ?? 'div'}
            nativeProps={{
              ...mergeSlotProps<'div'>({ className: presentation?.inputView }, inputViewProps),
              'data-picker-input': '',
              'hidden': mode !== 'input',
              'inert': mode !== 'input',
            }}
          >
            <DateEntry
              {...(presentation
                ? {
                    presentation: {
                      root: '',
                      textField: presentation.textField,
                      clearButton: '',
                      clearIcon: '',
                    },
                  }
                : {})}
              key={`input-${state.epoch}`}
              values={state.current}
              rules={rules}
              shouldDisableDate={shouldDisableDate}
              fieldProps={{
                variant: fieldProps.variant ?? 'outlined',
                required: Boolean(fieldProps.required),
                disabled,
                readOnly,
                label: range ? text.chooseRange : text.chooseDate,
              }}
              slots={{ ...(slots.textField ? { textField: slots.textField } : {}) }}
              slotProps={{ ...(slotProps.textField ? { textField: slotProps.textField } : {}) }}
              format={format}
              localeText={localeText}
              fieldType={range ? 'multi-input' : 'single-input'}
              startLabel={startLabel}
              endLabel={endLabel}
              onValuesChange={state.change}
              onValidation={ignoreValidation}
            />
          </SlotElement>
        )}
        {(!modal || mode === 'calendar') &&
          (range ? (
            <>
              {modal && (
                <SlotElement
                  elementType={slots.monthNavigation ?? 'div'}
                  nativeProps={{
                    ...mergeSlotProps<'div'>({ className: presentation?.monthNavigation }, monthNavigationProps),
                    'data-picker-month-actions': '',
                  }}
                >
                  <IconButton
                    variant="standard"
                    disabled={Temporal.PlainDate.compare(rangeMonth, firstRangeMonth) <= 0}
                    {...(slots.previousMonthsButton ? { slots: { root: slots.previousMonthsButton } } : {})}
                    slotProps={{
                      root: {
                        ...pickerAccessibleName(
                          mergeSlotProps<'button'>({ className: presentation?.previousMonthsButton }, previousProps),
                          text.previousMonths,
                        ),
                        onClick: (event) => {
                          previousProps?.onClick?.(event);

                          if (!event.defaultPrevented) {
                            changeRangeMonth(rangeMonth.subtract({ months: 3 }));
                          }
                        },
                      },
                    }}
                  >
                    <SlotElement
                      elementType={slots.previousMonthsIcon ?? 'svg'}
                      nativeProps={{
                        ...mergeSlotProps<'svg'>({ className: presentation?.previousMonthsIcon }, previousIconProps),
                        ...(previousIconProps?.tabIndex !== undefined ? { tabIndex: -1 } : {}),
                        ...(previousIconProps?.focusable !== undefined ? { focusable: false } : {}),
                        'data-picker-arrow': '',
                        'viewBox': previousIconProps?.viewBox ?? '0 0 24 24',
                        'aria-hidden': true,
                      }}
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m15 6-6 6 6 6"
                      />
                    </SlotElement>
                  </IconButton>
                  <IconButton
                    variant="standard"
                    disabled={Temporal.PlainDate.compare(rangeMonth, lastRangeMonth) >= 0}
                    {...(slots.nextMonthsButton ? { slots: { root: slots.nextMonthsButton } } : {})}
                    slotProps={{
                      root: {
                        ...pickerAccessibleName(
                          mergeSlotProps<'button'>({ className: presentation?.nextMonthsButton }, nextProps),
                          text.nextMonths,
                        ),
                        onClick: (event) => {
                          nextProps?.onClick?.(event);

                          if (!event.defaultPrevented) {
                            changeRangeMonth(rangeMonth.add({ months: 3 }));
                          }
                        },
                      },
                    }}
                  >
                    <SlotElement
                      elementType={slots.nextMonthsIcon ?? 'svg'}
                      nativeProps={{
                        ...mergeSlotProps<'svg'>({ className: presentation?.nextMonthsIcon }, nextIconProps),
                        ...(nextIconProps?.tabIndex !== undefined ? { tabIndex: -1 } : {}),
                        ...(nextIconProps?.focusable !== undefined ? { focusable: false } : {}),
                        'data-picker-arrow': '',
                        'viewBox': nextIconProps?.viewBox ?? '0 0 24 24',
                        'aria-hidden': true,
                      }}
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m9 6 6 6-6 6"
                      />
                    </SlotElement>
                  </IconButton>
                </SlotElement>
              )}
              <RangeCalendar
                {...rangeCalendarProps}
                {...rules}
                localeText={text}
                value={
                  state.viewValue[0] &&
                  state.viewValue[1] &&
                  Temporal.PlainDate.compare(state.viewValue[0], state.viewValue[1]) > 0
                    ? [state.viewValue[0], null]
                    : [state.viewValue[0] ?? null, state.viewValue[1] ?? null]
                }
                calendars={modal ? 3 : (rangeCalendarProps?.calendars ?? 2)}
                {...(modal ? { currentMonth: rangeMonth } : {})}
                disabled={disabled}
                readOnly={readOnly}
                autoFocus
                reduceAnimations={reduceAnimations}
                shouldDisableDate={(day, position) => Boolean(shouldDisableDate?.(day, position))}
                onMonthChange={(month) => {
                  if (modal) {
                    changeRangeMonth(month);
                  } else {
                    rangeCalendarProps?.onMonthChange?.(month);
                  }
                }}
                onChange={(next, selection) => changeCalendar(next, selection)}
              />
            </>
          ) : (
            <Calendar
              {...calendarProps}
              {...rules}
              localeText={text}
              value={state.viewValue[0] ?? null}
              disabled={disabled}
              readOnly={readOnly}
              autoFocus
              reduceAnimations={reduceAnimations}
              {...(shouldDisableDate
                ? { shouldDisableDate: (day: Temporal.PlainDate) => shouldDisableDate(day, 'start') }
                : {})}
              onChange={(day, selection) => changeCalendar([day], selection)}
            />
          ))}
      </SlotElement>
      {(modal || !closeOnSelect) && (
        <>
          <Divider />
          <SlotElement
            elementType={slots.actionBar ?? 'div'}
            nativeProps={{
              ...mergeSlotProps<'div'>({ className: presentation?.actionBar }, actionProps),
              'data-picker-actions': '',
            }}
          >
            {clearable && (
              <Button
                variant="text"
                disabled={disabled || readOnly}
                slotProps={{
                  root: {
                    'className': presentation?.clearAction,
                    'data-picker-clear': '',
                    'onClick': (event) => {
                      if (!event.defaultPrevented) {
                        state.change(range ? [null, null] : [null], {
                          validationError: fieldProps.required ? 'required' : null,
                          source: 'clear',
                        });
                      }
                    },
                  },
                }}
              >
                {text.clear}
              </Button>
            )}
            <Button
              variant="text"
              slotProps={{
                root: {
                  onClick: (event) => {
                    if (!event.defaultPrevented) {
                      state.cancel('cancel');
                    }
                  },
                },
              }}
            >
              {text.cancel}
            </Button>
            <Button
              variant="text"
              disabled={disabled || readOnly || state.error !== null}
              slotProps={{
                root: {
                  onClick: (event) => {
                    if (!event.defaultPrevented) {
                      state.accept();
                    }
                  },
                },
              }}
            >
              {text.accept}
            </Button>
          </SlotElement>
        </>
      )}
    </>
  );
}
