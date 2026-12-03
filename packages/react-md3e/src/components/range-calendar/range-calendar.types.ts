import type { SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type {
  CalendarCommonProps,
  CalendarDateInput,
  CalendarDaySlotProps,
  CalendarDayState,
  CalendarOwnerState,
  CalendarSelectionState,
  CalendarSlotElements,
  CalendarValue,
  CalendarValueFormat,
} from '../calendar/calendar.types';

export type RangePosition = 'start' | 'end';
export type RangeCalendarInput = readonly [CalendarDateInput | null, CalendarDateInput | null];
export type RangeCalendarValue<Format extends CalendarValueFormat = 'temporal'> = [
  CalendarValue<Format> | null,
  CalendarValue<Format> | null,
];

/** Shared resolved state; currentMonth is the anchor at currentMonthCalendarPosition. */
export interface RangeCalendarOwnerState extends Omit<CalendarOwnerState, 'value' | 'view'> {
  readonly value: readonly [Temporal.PlainDate | null, Temporal.PlainDate | null];
  readonly view: 'day';
  readonly firstMonth: Temporal.PlainDate;
  readonly calendars: 1 | 2 | 3;
  readonly currentMonthCalendarPosition: 1 | 2 | 3;
  readonly rangePosition: RangePosition;
  readonly disableAutoMonthSwitching: boolean;
  readonly disableDragEditing: boolean;
  readonly dragging: boolean;
}

/** State for a rendered panel; currentMonth is that panel's actual month. */
export interface RangeCalendarMonthState extends RangeCalendarOwnerState {
  /** Zero-based index within the visible month window. */
  readonly calendarIndex: number;
}

export interface RangeCalendarSlotElements extends Omit<
  CalendarSlotElements,
  'switchViewButton' | 'switchViewIcon' | 'monthButton' | 'yearButton'
> {
  readonly monthContainer: 'div';
}

export type RangeCalendarSlots = Slots<RangeCalendarSlotElements>;
export type RangeCalendarSlotProps = SlotPropsMap<Pick<RangeCalendarSlotElements, 'root'>, RangeCalendarOwnerState> &
  SlotPropsMap<Omit<RangeCalendarSlotElements, 'root' | 'day'>, RangeCalendarMonthState> & {
    /** Calendar's existing semantic day decorations, including range flags and children. */
    readonly day?: SlotPropsValue<CalendarDaySlotProps, CalendarDayState>;
  };

export type RangeCalendarProps<Format extends CalendarValueFormat = 'temporal'> = Omit<
  CalendarCommonProps,
  'referenceDate' | 'slots' | 'slotProps'
> & {
  readonly value?: RangeCalendarInput;
  readonly defaultValue?: RangeCalendarInput;
  readonly valueFormat?: Format;
  readonly onChange?: (
    value: RangeCalendarValue<Format>,
    selectionState: CalendarSelectionState,
    selectedView: 'day',
  ) => void;
  readonly calendars?: 1 | 2 | 3;
  readonly currentMonthCalendarPosition?: 1 | 2 | 3;
  readonly referenceDate?: CalendarDateInput | RangeCalendarInput;
  readonly rangePosition?: RangePosition;
  readonly defaultRangePosition?: RangePosition;
  readonly availableRangePositions?: readonly RangePosition[];
  readonly onRangePositionChange?: (position: RangePosition) => void;
  readonly shouldDisableDate?: (day: Temporal.PlainDate, position: RangePosition) => boolean;
  readonly disableAutoMonthSwitching?: boolean;
  readonly disableDragEditing?: boolean;
  readonly currentMonth?: CalendarDateInput;
  readonly view?: 'day';
  readonly views?: readonly ['day'];
  readonly openTo?: 'day';
  readonly onViewChange?: (view: 'day') => void;
  readonly slots?: RangeCalendarSlots;
  readonly slotProps?: RangeCalendarSlotProps;
};
