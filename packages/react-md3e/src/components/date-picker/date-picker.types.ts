import type { CalendarProps, CalendarSlotProps, CalendarSlots, CalendarValueFormat } from '../calendar/calendar.types';
import type { DateFieldProps } from '../date-field/date-field.types';
import type { DialogContainer } from '../dialog';
import type {
  DatePickerPanelOwnerState,
  DatePickerPanelSlots,
  DatePickerPanelSlotProps,
} from '../date-picker-panel/date-picker-panel-slots.types';

export type DatePickerVariant = 'docked' | 'modal' | 'responsive';
export type DatePickerCloseReason = 'accept' | 'cancel' | 'escapeKeyDown' | 'clickAway' | 'triggerClick' | 'focusOut';
export type DatePickerOwnerState = DatePickerPanelOwnerState;
type RangeOnlyPickerParts =
  'monthNavigation' | 'previousMonthsButton' | 'nextMonthsButton' | 'previousMonthsIcon' | 'nextMonthsIcon';
export type DatePickerSlots = Omit<DatePickerPanelSlots, RangeOnlyPickerParts> &
  Omit<CalendarSlots, 'root'> & {
    readonly calendarRoot?: CalendarSlots['root'];
  };
export type DatePickerSlotProps = Omit<DatePickerPanelSlotProps, RangeOnlyPickerParts> &
  Omit<CalendarSlotProps, 'root'> & {
    readonly calendarRoot?: CalendarSlotProps['root'];
  };

export interface DatePickerPresentationProps {
  readonly variant?: DatePickerVariant;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpen?: () => void;
  readonly onClose?: (reason: DatePickerCloseReason) => void;
  readonly closeOnSelect?: boolean;
  readonly defaultMode?: 'calendar' | 'input';
  /** Range modals fill compact viewports by default; override explicitly when needed. */
  readonly fullScreen?: boolean;
  readonly container?: DialogContainer;
  readonly reduceAnimations?: boolean;
  readonly slots?: DatePickerPanelSlots;
  readonly slotProps?: DatePickerPanelSlotProps;
}

export type DatePickerProps<Format extends CalendarValueFormat = 'temporal'> = Omit<
  DateFieldProps<Format>,
  'variant' | 'slots' | 'slotProps'
> &
  Omit<DatePickerPresentationProps, 'slots' | 'slotProps'> &
  Pick<
    CalendarProps<Format>,
    | 'views'
    | 'view'
    | 'openTo'
    | 'onViewChange'
    | 'onMonthChange'
    | 'onYearChange'
    | 'showDaysOutsideCurrentMonth'
    | 'weekStartsOn'
    | 'disableHighlightToday'
    | 'fixedWeekNumber'
    | 'displayWeekNumber'
    | 'loading'
    | 'renderLoading'
    | 'monthsPerRow'
    | 'yearsPerRow'
    | 'yearsOrder'
  > & {
    readonly onAccept?: DateFieldProps<Format>['onChange'];
    readonly slots?: DatePickerSlots;
    readonly slotProps?: DatePickerSlotProps;
  };
