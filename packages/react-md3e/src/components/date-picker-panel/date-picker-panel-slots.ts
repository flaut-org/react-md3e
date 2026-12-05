import type { ElementType } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../internal/slots/slots.types';
import type { CalendarSlots, CalendarSlotProps } from '../calendar/calendar.types';
import type { RangeCalendarSlots, RangeCalendarSlotProps } from '../range-calendar/range-calendar.types';
import type { DatePickerSlots, DatePickerSlotProps } from '../date-picker/date-picker.types';
import type {
  DatePickerPanelOwnerState,
  DatePickerPanelSlotProps,
  DatePickerPanelSlots,
} from './date-picker-panel-slots.types';

export function pickerSlotAlias(first: ElementType | undefined, second: ElementType | undefined, name: string) {
  if (first && second && first !== second) {
    throw new TypeError(`DatePicker ${name} refer to the same native part; choose one replacement.`);
  }

  return second ?? first;
}

type PickerAccessibleName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };

export function pickerAccessibleName<
  Props extends { readonly 'aria-label'?: string | undefined; readonly 'aria-labelledby'?: string | undefined },
>(props: Props, fallback: string): Omit<Props, 'aria-label' | 'aria-labelledby'> & PickerAccessibleName {
  const { 'aria-label': label, 'aria-labelledby': labelledBy, ...native } = props;

  if (labelledBy !== undefined) {
    return { ...native, 'aria-labelledby': labelledBy, ...(label !== undefined ? { 'aria-label': label } : {}) };
  }

  return { ...native, 'aria-label': label ?? fallback };
}

export function mergePickerNativeProps(
  first: SlotProps<'div'> | undefined,
  second: SlotProps<'div'> | undefined,
): SlotProps<'div'> {
  const merged = mergeSlotProps<'div'>(first ?? {}, second);
  const ref = mergeSlotRefs(first?.ref, second?.ref);

  return { ...merged, ...(ref ? { ref } : {}) };
}

export function pickerPaperSlots(
  slots: DatePickerPanelSlots,
  slotProps: DatePickerPanelSlotProps,
  ownerState: DatePickerPanelOwnerState,
) {
  const paperName = ownerState.modal ? 'mobilePaper' : 'desktopPaper';
  const component = pickerSlotAlias(slots.layout, slots[paperName], `layout/${paperName}`);
  const props = mergePickerNativeProps(
    resolveSlotProps(slotProps.layout, ownerState),
    resolveSlotProps(slotProps[paperName], ownerState),
  );

  return { component, props };
}

function pickProperties<Props extends object, Key extends keyof Props>(props: Props, keys: readonly Key[]) {
  const result = {} as Pick<Props, Key>;

  for (const key of keys) {
    if (props[key] !== undefined) {
      Object.assign(result, { [key]: props[key] });
    }
  }

  return result;
}

const calendarKeys = [
  'calendarHeader',
  'day',
  'previousIconButton',
  'nextIconButton',
  'leftArrowIcon',
  'rightArrowIcon',
  'switchViewButton',
  'switchViewIcon',
  'monthButton',
  'yearButton',
  'viewTransitionContainer',
  'grid',
] as const satisfies readonly (keyof CalendarSlots)[];
const rangeKeys = [
  'calendarHeader',
  'day',
  'previousIconButton',
  'nextIconButton',
  'leftArrowIcon',
  'rightArrowIcon',
  'viewTransitionContainer',
  'grid',
  'monthContainer',
] as const satisfies readonly (keyof RangeCalendarSlots)[];

export function pickerCalendarSlots(slots: DatePickerSlots = {}): CalendarSlots {
  return { ...pickProperties(slots, calendarKeys), ...(slots.calendarRoot ? { root: slots.calendarRoot } : {}) };
}

export function pickerCalendarSlotProps(
  slotProps: DatePickerSlotProps = {},
  rootClassName?: string,
): CalendarSlotProps {
  const root: CalendarSlotProps['root'] = rootClassName
    ? (state) => mergeSlotProps<'div'>({ className: rootClassName }, resolveSlotProps(slotProps.calendarRoot, state))
    : slotProps.calendarRoot;

  return {
    ...pickProperties(slotProps, calendarKeys),
    ...(root ? { root } : {}),
  };
}

export type RangePickerCalendarSlots = DatePickerPanelSlots &
  Omit<RangeCalendarSlots, 'root'> & {
    readonly calendarRoot?: RangeCalendarSlots['root'];
  };
export type RangePickerCalendarSlotProps = DatePickerPanelSlotProps &
  Omit<RangeCalendarSlotProps, 'root'> & {
    readonly calendarRoot?: RangeCalendarSlotProps['root'];
  };

export function pickerRangeCalendarSlots(slots: RangePickerCalendarSlots = {}): RangeCalendarSlots {
  return { ...pickProperties(slots, rangeKeys), ...(slots.calendarRoot ? { root: slots.calendarRoot } : {}) };
}

export function pickerRangeCalendarSlotProps(
  slotProps: RangePickerCalendarSlotProps = {},
  classes?: Readonly<{ calendarRoot: string; day: string }>,
): RangeCalendarSlotProps {
  const root: RangeCalendarSlotProps['root'] = classes
    ? (state) =>
        mergeSlotProps<'div'>({ className: classes.calendarRoot }, resolveSlotProps(slotProps.calendarRoot, state))
    : slotProps.calendarRoot;
  const day: RangeCalendarSlotProps['day'] = classes
    ? (state) => {
        const props = resolveSlotProps(slotProps.day, state);

        return { ...props, className: [classes.day, props?.className].filter(Boolean).join(' ') };
      }
    : slotProps.day;

  return {
    ...pickProperties(slotProps, rangeKeys),
    ...(root ? { root } : {}),
    ...(day ? { day } : {}),
  };
}
