'use client';

import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { usePickerMedia } from '../../internal/hooks/use-picker-media.hook';
import { useDatePickerState } from '../../internal/hooks/use-date-picker-state.hook';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { SlotElement } from '../../internal/slots/slot-element.component';
import { IconButton } from '../icon-button';
import { Dialog } from '../dialog';
import { Popover } from '../popover';
import { calendarBounds, clampDate, dateFormatter, monthStart, toCalendarDate } from '../calendar/calendar-date';
import type { CalendarProps } from '../calendar/calendar.types';
import type { RangeCalendarProps, RangePosition } from '../range-calendar/range-calendar.types';
import { DateEntry } from '../date-entry/date-entry.component';
import { mergeDateEntryFieldProps } from '../date-entry/date-entry-field-props';
import { dateEntryLocale } from '../date-entry/date-entry-locale';
import { validateDates } from '../date-entry/date-entry-validation';
import type {
  DateChangeContext,
  DatePickerLocaleText,
  DateValidationError,
  DateValidationProps,
} from '../date-entry/date-entry.types';
import type { TextFieldProps } from '../text-field';
import type { DatePickerPresentationProps } from '../date-picker/date-picker.types';
import type { DatePickerPanelOwnerState, DatePickerPanelPresentation } from './date-picker-panel-slots.types';
import {
  mergePickerNativeProps,
  pickerAccessibleName,
  pickerPaperSlots,
  pickerSlotAlias,
} from './date-picker-panel-slots';
import { DatePickerPanelContent } from './date-picker-panel-content/date-picker-panel-content.component';

type Dates = readonly (Temporal.PlainDate | null)[];

const ignoreValidation = () => {};

export interface DatePickerPanelProps extends DatePickerPresentationProps {
  readonly value: Dates | undefined;
  readonly defaultValue: Dates;
  readonly onChange: (value: Dates, context: DateChangeContext) => void;
  readonly onAccept: (value: Dates, context: DateChangeContext) => void;
  readonly onError: (error: DateValidationError, value: Dates) => void;
  readonly rules: DateValidationProps;
  readonly shouldDisableDate?: ((day: Temporal.PlainDate, position: RangePosition) => boolean) | undefined;
  readonly fieldProps: TextFieldProps;
  readonly range?: boolean;
  readonly calendarProps?: CalendarProps | undefined;
  readonly rangeCalendarProps?: RangeCalendarProps | undefined;
  readonly format?: string | undefined;
  readonly localeText?: Partial<DatePickerLocaleText> | undefined;
  readonly clearable?: boolean | undefined;
  readonly fieldType?: 'single-input' | 'multi-input' | undefined;
  readonly startLabel?: ReactNode;
  readonly endLabel?: ReactNode;
  readonly startName?: string | undefined;
  readonly endName?: string | undefined;
  readonly presentation: DatePickerPanelPresentation;
}

export function DatePickerPanel({
  value,
  defaultValue,
  onChange,
  onAccept,
  onError,
  rules,
  shouldDisableDate,
  fieldProps,
  range = false,
  calendarProps,
  rangeCalendarProps,
  format,
  localeText,
  clearable,
  fieldType,
  startLabel,
  endLabel,
  startName,
  endName,
  variant = 'responsive',
  open,
  defaultOpen,
  onOpen,
  onClose,
  closeOnSelect,
  defaultMode = 'calendar',
  fullScreen,
  container,
  reduceAnimations,
  slots = {},
  slotProps = {},
  presentation,
}: DatePickerPanelProps) {
  const weekNumbers = Boolean(range ? rangeCalendarProps?.displayWeekNumber : calendarProps?.displayWeekNumber);
  const calendarWidth = weekNumbers ? 408 : 360;
  const media = usePickerMedia(
    range ? (rangeCalendarProps?.calendars ?? 2) : 1,
    closeOnSelect === false,
    calendarWidth,
  );
  const modal = variant === 'modal' || (variant === 'responsive' && !media.desktop) || !media.dockFits;
  const fullscreen = modal && (fullScreen ?? ((range && media.compact) || !media.modalGutters));
  const [initialToday] = useState(() => calendarBounds(rules).today);
  const stableRules = { ...rules, today: rules.today ?? initialToday };
  const state = useDatePickerState({
    value,
    defaultValue,
    open,
    defaultOpen,
    onOpen,
    onClose,
    onChange,
    onAccept,
    onError,
    rules: stableRules,
    required: fieldProps.required,
    shouldDisableDate,
  });
  const [requestedMode, setMode] = useState(defaultMode);
  const calendarFits = Boolean(media.modalCalendar && (fullscreen || media.modalGutters));
  const mode = modal && !calendarFits ? 'input' : requestedMode;
  const anchorRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const focusRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const titleId = `${generatedId}-title`;
  const text = dateEntryLocale(rules.locale ?? 'en-US', localeText);
  const bounds = calendarBounds(stableRules);
  const reference = state.viewValue[0] ?? state.viewValue[1] ?? rules.referenceDate ?? bounds.today;
  const firstRangeMonth = monthStart(bounds.min);
  const lastRangeWindow = monthStart(bounds.max).subtract({ months: 2 });
  const lastRangeMonth =
    Temporal.PlainDate.compare(lastRangeWindow, firstRangeMonth) < 0 ? firstRangeMonth : lastRangeWindow;
  const constrainRangeMonth = (month: Temporal.PlainDate) =>
    clampDate(monthStart(month), firstRangeMonth, lastRangeMonth);
  const [rangeMonth, setRangeMonth] = useState(() => constrainRangeMonth(toCalendarDate(reference, rules.timezone)));
  const [wasOpen, setWasOpen] = useState(state.open);
  const headlineFormat = dateFormatter(rules.locale ?? 'en-US', {
    month: 'short',
    day: 'numeric',
    ...(range ? {} : { weekday: 'short' }),
  });
  const calendarTitle = range ? text.selectRange : text.selectDate;
  const inputTitle = range ? text.enterRange : text.enterDate;
  const title = mode === 'input' ? inputTitle : calendarTitle;
  const disabled = Boolean(fieldProps.disabled);
  const readOnly = Boolean(fieldProps.readOnly);
  const doCloseOnSelect = closeOnSelect ?? !modal;
  const ownerState: DatePickerPanelOwnerState = {
    value: state.current[0] ?? null,
    values: state.current,
    open: state.open && !disabled,
    range,
    variant,
    modal,
    pickerVariant: modal ? 'mobile' : 'desktop',
    fullScreen: fullscreen,
    mode,
    disabled,
    readOnly,
    required: Boolean(fieldProps.required),
    clearable: Boolean(clearable),
    closeOnSelect: doCloseOnSelect,
    reduceAnimations: Boolean(reduceAnimations),
    validationError: state.error,
  };
  const rootComponent = pickerSlotAlias(slots.root, slots.field, 'root/field');
  const rootProps = mergePickerNativeProps(
    resolveSlotProps(slotProps.root, ownerState),
    resolveSlotProps(slotProps.field, ownerState),
  );
  const mergedScopeRef = useMergedRefs(anchorRef, rootProps.ref);
  const paper = pickerPaperSlots(slots, slotProps, ownerState);
  const id = paper.props.id ?? generatedId;
  const popperProps = !modal ? resolveSlotProps(slotProps.popper, ownerState) : undefined;
  const dialogProps = modal ? resolveSlotProps(slotProps.dialog, ownerState) : undefined;
  const openButtonProps = resolveSlotProps(slotProps.openPickerButton, ownerState);
  const openIconProps = resolveSlotProps(slotProps.openPickerIcon, ownerState);
  const mergedTriggerRef = useMergedRefs(triggerRef, openButtonProps?.ref);

  if (wasOpen !== state.open) {
    setWasOpen(state.open);

    if (state.open) {
      setMode(defaultMode);
      setRangeMonth(constrainRangeMonth(toCalendarDate(reference, rules.timezone)));
    }
  }

  const changeCalendar = (next: Dates, selectionState: 'partial' | 'finish') => {
    const error = validateDates(next, stableRules, fieldProps.required, shouldDisableDate);

    state.change(next, { validationError: error, source: 'calendar', selectionState });

    if (selectionState === 'finish' && doCloseOnSelect && !error) {
      state.accept(next, 'calendar');
    }
  };
  const changeRangeMonth = (month: Temporal.PlainDate) => {
    const next = constrainRangeMonth(month);

    if (!next.equals(rangeMonth)) {
      setRangeMonth(next);
      rangeCalendarProps?.onMonthChange?.(next);
    }
  };
  const inputProps = mergeDateEntryFieldProps(
    {
      inputProps: {
        onKeyDown: (event) => {
          if (!event.defaultPrevented && event.altKey && event.key === 'ArrowDown' && !disabled) {
            event.preventDefault();
            state.requestOpen();
          }

          if (!event.defaultPrevented && event.key === 'Enter' && !state.open && !disabled && !readOnly) {
            state.accept(state.current, 'field');
          }
        },
      },
    },
    fieldProps,
  );
  const content = (
    <DatePickerPanelContent
      state={state}
      ownerState={ownerState}
      slots={slots}
      slotProps={slotProps}
      rules={stableRules}
      fieldProps={fieldProps}
      calendarProps={calendarProps}
      rangeCalendarProps={rangeCalendarProps}
      shouldDisableDate={shouldDisableDate}
      calendarFits={calendarFits}
      rangeMonth={rangeMonth}
      firstRangeMonth={firstRangeMonth}
      lastRangeMonth={lastRangeMonth}
      changeRangeMonth={changeRangeMonth}
      changeCalendar={changeCalendar}
      setMode={setMode}
      title={title}
      titleId={titleId}
      text={text}
      headlineFormat={headlineFormat}
      bodyRef={bodyRef}
      focusRef={focusRef}
      format={format}
      localeText={localeText}
      startLabel={startLabel}
      endLabel={endLabel}
      {...(presentation ? { presentation } : {})}
    />
  );
  const trigger = (
    <IconButton
      variant="standard"
      disabled={disabled}
      {...(slots.openPickerButton ? { slots: { root: slots.openPickerButton } } : {})}
      slotProps={{
        root: {
          ...pickerAccessibleName(
            mergeSlotProps<'button'>({ className: presentation?.openPickerButton }, openButtonProps),
            openButtonProps?.['aria-label'] ??
              `${range ? text.chooseRange : text.chooseDate}${state.value.some(Boolean) ? `, ${state.value.map((day) => (day ? headlineFormat.format(day) : '')).join(' – ')}` : ''}`,
          ),
          'ref': mergedTriggerRef,
          'aria-haspopup': 'dialog',
          'aria-expanded': state.open && !disabled,
          'aria-controls': state.open && !disabled ? id : undefined,
          ...(modal
            ? {
                onClick: (event) => {
                  openButtonProps?.onClick?.(event);

                  if (!event.defaultPrevented) {
                    if (state.open) {
                      state.cancel('triggerClick');
                    } else {
                      state.requestOpen();
                    }
                  }
                },
              }
            : {}),
        },
      }}
    >
      <SlotElement
        elementType={slots.openPickerIcon ?? 'svg'}
        nativeProps={{
          ...mergeSlotProps<'svg'>({ className: presentation?.openPickerIcon }, openIconProps),
          ...(openIconProps?.tabIndex !== undefined ? { tabIndex: -1 } : {}),
          ...(openIconProps?.focusable !== undefined ? { focusable: false } : {}),
          'viewBox': openIconProps?.viewBox ?? '0 0 24 24',
          'aria-hidden': true,
        }}
      >
        <path
          fill="currentColor"
          d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zM5 10h14v10H5z"
        />
      </SlotElement>
    </IconButton>
  );
  const paperProps = {
    ...mergeSlotProps<'div'>(
      {
        className: [
          presentation.panel,
          presentation.layout,
          modal ? presentation.mobilePaper : presentation.desktopPaper,
          modal ? presentation.modal : presentation.docked,
          mode === 'calendar' ? presentation.calendarMode : presentation.inputMode,
          fullscreen ? presentation.fullScreen : '',
          weekNumbers ? presentation.weekNumbers : '',
          reduceAnimations ? presentation.reduceAnimations : '',
        ]
          .filter(Boolean)
          .join(' '),
      },
      paper.props,
    ),
    'id': id,
    'dir': paper.props.dir ?? rootProps.dir,
    'data-picker-range': range,
    'data-picker-modal': String(modal),
    'data-picker-mode': mode,
    'data-picker-week-numbers': weekNumbers,
    'data-reduce-animations': reduceAnimations,
    ...(modal ? { 'data-picker-fullscreen': fullscreen } : {}),
  };
  const opener = modal ? (
    trigger
  ) : (
    <Popover
      trigger={trigger}
      open={state.open && !disabled}
      anchorEl={anchorRef}
      container={container}
      collisionStrategy="shift"
      initialFocus={focusRef}
      finalFocus={triggerRef}
      disablePadding
      slots={{
        ...(slots.popper ? { positioner: slots.popper } : {}),
        ...(paper.component ? { paper: paper.component } : {}),
      }}
      slotProps={{
        positioner: {
          ...mergeSlotProps<'div'>({ className: presentation?.popper }, popperProps),
          dir: popperProps?.dir ?? rootProps.dir,
        },
        paper: {
          ...pickerAccessibleName(paperProps, range ? text.selectRange : text.selectDate),
        },
      }}
      onOpenChange={(next) => {
        if (next) {
          state.requestOpen();
        }
      }}
      onClose={(_event, reason) =>
        state.cancel(reason === 'programmatic' || reason === 'closeButtonClick' ? 'cancel' : reason)
      }
    >
      {content}
    </Popover>
  );

  return (
    <>
      <DateEntry
        {...(presentation
          ? {
              presentation: {
                root: `${presentation.root} ${presentation.field}`,
                textField: presentation.textField,
                clearButton: presentation.clearButton,
                clearIcon: presentation.clearIcon,
                fullWidth: presentation.fullWidth,
              },
            }
          : {})}
        resetKey={state.epoch}
        values={state.current}
        rules={stableRules}
        shouldDisableDate={shouldDisableDate}
        slots={{
          ...(rootComponent ? { root: rootComponent } : {}),
          ...(slots.textField ? { textField: slots.textField } : {}),
          ...(slots.clearButton ? { clearButton: slots.clearButton } : {}),
          ...(slots.clearIcon ? { clearIcon: slots.clearIcon } : {}),
        }}
        slotProps={{
          root: { ...rootProps, ref: mergedScopeRef },
          ...(slotProps.textField ? { textField: slotProps.textField } : {}),
          ...(slotProps.clearButton ? { clearButton: slotProps.clearButton } : {}),
          ...(slotProps.clearIcon ? { clearIcon: slotProps.clearIcon } : {}),
        }}
        fieldProps={{ ...inputProps, name: undefined }}
        trailingContent={opener}
        format={format}
        localeText={localeText}
        clearable={clearable}
        fieldType={fieldType}
        startLabel={startLabel}
        endLabel={endLabel}
        onValuesChange={state.change}
        onValidation={ignoreValidation}
        onReset={state.reset}
      />
      {state.value.map((day, index) => (
        <input
          key={index === 0 ? 'start' : 'end'}
          type="hidden"
          form={fieldProps.form}
          disabled={disabled}
          name={
            range
              ? [
                  startName ?? (fieldProps.name ? `${fieldProps.name}.start` : undefined),
                  endName ?? (fieldProps.name ? `${fieldProps.name}.end` : undefined),
                ][index]
              : fieldProps.name
          }
          value={day?.toString() ?? ''}
        />
      ))}
      {modal && (
        <Dialog
          open={state.open && !disabled}
          role="dialog"
          fullScreen={fullscreen}
          maxWidth={false}
          {...(container !== undefined ? { container } : {})}
          initialFocus={focusRef}
          finalFocus={triggerRef}
          slots={{
            ...(slots.dialog ? { root: slots.dialog } : {}),
            ...(paper.component ? { paper: paper.component } : {}),
          }}
          slotProps={{
            root: mergeSlotProps<'div'>({ className: presentation?.dialog }, dialogProps),
            paper: {
              ...paperProps,
              'aria-labelledby':
                paper.props['aria-labelledby'] ?? (paper.props['aria-label'] !== undefined ? undefined : titleId),
            },
          }}
          onClose={(_event, reason) => state.cancel(reason === 'backdropClick' ? 'clickAway' : reason)}
        >
          {content}
        </Dialog>
      )}
    </>
  );
}
