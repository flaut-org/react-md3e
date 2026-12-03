import type { CalendarValueFormat } from '../calendar/calendar.types';
import type { DateRangeFieldProps } from '../date-range-field/date-range-field.types';
import type { DatePickerPresentationProps } from '../date-picker/date-picker.types';
import type { RangeCalendarProps } from '../range-calendar/range-calendar.types';
import type { DatePickerPanelOwnerState } from '../date-picker-panel/date-picker-panel-slots.types';
import type {
  RangePickerCalendarSlots,
  RangePickerCalendarSlotProps,
} from '../date-picker-panel/date-picker-panel-slots';

export type DateRangePickerOwnerState = DatePickerPanelOwnerState;
export type DateRangePickerSlots = RangePickerCalendarSlots;
export type DateRangePickerSlotProps = RangePickerCalendarSlotProps;

export type DateRangePickerProps<Format extends CalendarValueFormat = 'temporal'> = Omit<
  DateRangeFieldProps<Format>,
  'variant' | 'slots' | 'slotProps'
> &
  Omit<DatePickerPresentationProps, 'slots' | 'slotProps'> &
  Pick<
    RangeCalendarProps<Format>,
    | 'calendars'
    | 'rangePosition'
    | 'defaultRangePosition'
    | 'onRangePositionChange'
    | 'disableAutoMonthSwitching'
    | 'disableDragEditing'
    | 'onMonthChange'
    | 'weekStartsOn'
    | 'showDaysOutsideCurrentMonth'
    | 'fixedWeekNumber'
    | 'displayWeekNumber'
    | 'disableHighlightToday'
    | 'loading'
    | 'renderLoading'
  > & {
    readonly onAccept?: DateRangeFieldProps<Format>['onChange'];
    readonly slots?: DateRangePickerSlots;
    readonly slotProps?: DateRangePickerSlotProps;
  };
