import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { DateEntrySlots, DateEntrySlotProps } from '../date-entry/date-entry-slots.types';
import type { DateValidationError } from '../date-entry/date-entry.types';
import type { DatePickerVariant } from '../date-picker/date-picker.types';

export interface DatePickerPanelOwnerState {
  readonly value: Temporal.PlainDate | null;
  readonly values: readonly (Temporal.PlainDate | null)[];
  readonly open: boolean;
  readonly range: boolean;
  readonly variant: DatePickerVariant;
  readonly modal: boolean;
  readonly pickerVariant: 'desktop' | 'mobile';
  readonly fullScreen: boolean;
  readonly mode: 'calendar' | 'input';
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly clearable: boolean;
  readonly closeOnSelect: boolean;
  readonly reduceAnimations: boolean;
  readonly validationError: DateValidationError;
}

export interface DatePickerPanelElements {
  readonly root: 'div';
  readonly field: 'div';
  readonly popper: 'div';
  readonly dialog: 'div';
  readonly desktopPaper: 'div';
  readonly mobilePaper: 'div';
  readonly layout: 'div';
  readonly toolbar: 'div';
  readonly actionBar: 'div';
  readonly content: 'div';
  readonly inputView: 'div';
  readonly openPickerButton: 'button';
  readonly openPickerIcon: 'svg';
  readonly switchModeButton: 'button';
  readonly switchModeIcon: 'svg';
  readonly monthNavigation: 'div';
  readonly previousMonthsButton: 'button';
  readonly nextMonthsButton: 'button';
  readonly previousMonthsIcon: 'svg';
  readonly nextMonthsIcon: 'svg';
}

export type DatePickerPanelSlots = Slots<DatePickerPanelElements> &
  Pick<DateEntrySlots, 'textField' | 'clearButton' | 'clearIcon'>;
export type DatePickerPanelSlotProps = SlotPropsMap<DatePickerPanelElements, DatePickerPanelOwnerState> &
  Pick<DateEntrySlotProps, 'textField' | 'clearButton' | 'clearIcon'>;

/** Private native-class bridge; the public owner supplies literals, not runtime styles. */
export type DatePickerPanelPresentation = Readonly<
  Record<
    | 'root'
    | 'field'
    | 'textField'
    | 'clearButton'
    | 'clearIcon'
    | 'openPickerButton'
    | 'openPickerIcon'
    | 'popper'
    | 'dialog'
    | 'layout'
    | 'desktopPaper'
    | 'mobilePaper'
    | 'toolbar'
    | 'toolbarLabel'
    | 'headlineRow'
    | 'headline'
    | 'switchModeButton'
    | 'switchModeIcon'
    | 'content'
    | 'inputView'
    | 'actionBar'
    | 'clearAction'
    | 'fullWidth'
    | 'modal'
    | 'docked'
    | 'calendarMode'
    | 'inputMode'
    | 'fullScreen'
    | 'weekNumbers'
    | 'reduceAnimations'
    | 'panel',
    string
  > &
    Partial<
      Record<
        'monthNavigation' | 'previousMonthsButton' | 'nextMonthsButton' | 'previousMonthsIcon' | 'nextMonthsIcon',
        string
      >
    >
>;
