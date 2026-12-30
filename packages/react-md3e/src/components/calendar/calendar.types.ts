/// <reference lib="esnext.temporal" preserve="true" />

import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { ComponentStyle } from '../../styles/component-style.types';

/** Dates have no time zone. Exact instants require an explicit timezone. */
export type CalendarDateInput =
  string | Temporal.PlainDate | Temporal.PlainDateTime | Temporal.ZonedDateTime | Temporal.Instant;
export type CalendarValueFormat = 'temporal' | 'iso';
export type CalendarValue<Format extends CalendarValueFormat = 'temporal'> = Format extends 'iso'
  ? string
  : Temporal.PlainDate;
export type CalendarView = 'day' | 'month' | 'year';
export type CalendarSelectionState = 'partial' | 'finish';

export interface CalendarLocaleText {
  readonly previousMonth: string;
  readonly nextMonth: string;
  readonly calendarLabel: string;
  readonly loading: string;
  readonly weekNumber: string;
  readonly switchView: (view: CalendarView) => string;
}

export interface CalendarDayState {
  readonly day: Temporal.PlainDate;
  readonly selected: boolean;
  readonly today: boolean;
  readonly outsideCurrentMonth: boolean;
  readonly disabled: boolean;
  readonly isHighlighting?: boolean;
  readonly isStartOfHighlighting?: boolean;
  readonly isEndOfHighlighting?: boolean;
  readonly isPreviewing?: boolean;
  readonly isStartOfPreviewing?: boolean;
  readonly isEndOfPreviewing?: boolean;
}

export interface CalendarDaySlotElements {
  readonly root: 'button';
}

export type CalendarDaySlots = Slots<CalendarDaySlotElements>;
/** CalendarDay's own root decorations, distinct from Calendar's semantic `slotProps.day`. */
export interface CalendarDayComponentSlotProps {
  readonly root?: SlotPropsValue<
    Omit<SlotProps<'button'>, 'type'> & { readonly type?: 'button' | undefined },
    CalendarDayState
  >;
}

export interface CalendarDayProps extends CalendarDayState {
  readonly children?: ReactNode;
  readonly slots?: CalendarDaySlots;
  readonly slotProps?: CalendarDayComponentSlotProps;
}

/** Calendar day decorations route native props to the actual button, preserving semantic flags and content. */
export type CalendarDaySlotProps = Omit<ComponentPropsWithRef<'button'>, 'value' | 'disabled' | 'style' | 'type'> & {
  readonly type?: 'button' | undefined;
  readonly style?: CSSProperties | ComponentStyle | undefined;
} & Partial<Omit<CalendarDayState, 'day'>> &
  Readonly<Record<`data-${string}`, string | number | boolean | undefined>>;

/** Resolved calendar state supplied to non-day slot-prop callbacks. */
export interface CalendarOwnerState {
  readonly value: Temporal.PlainDate | null;
  readonly currentMonth: Temporal.PlainDate;
  readonly view: CalendarView;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly loading: boolean;
  readonly reduceAnimations: boolean;
  readonly showDaysOutsideCurrentMonth: boolean;
  readonly displayWeekNumber: boolean;
}

/** The actual month/year represented by an individual choice button. */
export interface CalendarChoiceState extends CalendarOwnerState {
  readonly date: Temporal.PlainDate;
  readonly selected: boolean;
}

export interface CalendarSlotElements {
  readonly root: 'div';
  readonly calendarHeader: 'div';
  readonly grid: 'div';
  readonly viewTransitionContainer: 'div';
  readonly day: 'button';
  readonly previousIconButton: 'button';
  readonly nextIconButton: 'button';
  readonly leftArrowIcon: 'svg';
  readonly rightArrowIcon: 'svg';
  readonly switchViewButton: 'button';
  readonly switchViewIcon: 'svg';
  readonly monthButton: 'button';
  readonly yearButton: 'button';
}

export type CalendarSlots = Slots<CalendarSlotElements>;
export type CalendarSlotProps = SlotPropsMap<
  Omit<CalendarSlotElements, 'day' | 'monthButton' | 'yearButton'>,
  CalendarOwnerState
> & {
  /** Legacy semantic day decorations remain supported, including range states and children. */
  readonly day?: SlotPropsValue<CalendarDaySlotProps, CalendarDayState>;
  readonly monthButton?: SlotPropsValue<SlotProps<'button'>, CalendarChoiceState>;
  readonly yearButton?: SlotPropsValue<SlotProps<'button'>, CalendarChoiceState>;
};

export interface CalendarClasses {
  readonly root?: string;
  readonly header?: string;
  readonly viewTransitionContainer?: string;
  readonly day?: string;
}

export interface CalendarCommonProps {
  readonly locale?: string;
  readonly localeText?: Partial<CalendarLocaleText>;
  readonly timezone?: string;
  readonly today?: CalendarDateInput;
  readonly referenceDate?: CalendarDateInput;
  readonly minDate?: CalendarDateInput;
  readonly maxDate?: CalendarDateInput;
  readonly disablePast?: boolean;
  readonly disableFuture?: boolean;
  readonly shouldDisableMonth?: (month: Temporal.PlainDate) => boolean;
  readonly shouldDisableYear?: (year: Temporal.PlainDate) => boolean;
  readonly disableHighlightToday?: boolean;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly autoFocus?: boolean;
  readonly reduceAnimations?: boolean;
  readonly loading?: boolean;
  readonly renderLoading?: () => ReactNode;
  readonly showDaysOutsideCurrentMonth?: boolean;
  readonly fixedWeekNumber?: number;
  readonly displayWeekNumber?: boolean;
  /** ISO day of week: Monday = 1, Sunday = 7. Defaults to Intl.Locale's first day. */
  readonly weekStartsOn?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  readonly dayOfWeekFormatter?: (day: Temporal.PlainDate) => string;
  readonly onMonthChange?: (month: Temporal.PlainDate) => void;
  readonly onFocusedViewChange?: (view: CalendarView, hasFocus: boolean) => void;
  readonly slots?: CalendarSlots;
  readonly slotProps?: CalendarSlotProps;
  readonly classes?: CalendarClasses;
}

export type CalendarProps<Format extends CalendarValueFormat = 'temporal'> = CalendarCommonProps & {
  readonly value?: CalendarDateInput | null;
  readonly defaultValue?: CalendarDateInput | null;
  /** Callback representation; inputs accept either representation regardless of this setting. */
  readonly valueFormat?: Format;
  readonly onChange?: (
    value: CalendarValue<Format>,
    selectionState: CalendarSelectionState,
    selectedView: CalendarView,
  ) => void;
  readonly views?: readonly CalendarView[];
  readonly view?: CalendarView;
  readonly openTo?: CalendarView;
  readonly onViewChange?: (view: CalendarView) => void;
  readonly onYearChange?: (year: Temporal.PlainDate) => void;
  readonly shouldDisableDate?: (day: Temporal.PlainDate) => boolean;
  readonly monthsPerRow?: 3 | 4;
  readonly yearsPerRow?: 3 | 4;
  readonly yearsOrder?: 'asc' | 'desc';
  /** Optional controlled display/focus for composing multiple calendars. */
  readonly currentMonth?: CalendarDateInput;
  readonly focusedDate?: CalendarDateInput | null;
  readonly onFocusedDateChange?: (day: Temporal.PlainDate) => void;
};
