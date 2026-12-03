import type { ReactNode, Ref } from 'react';
import type { SlotProps, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type SliderSize = 'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge';
export type SliderVariant = 'standard' | 'centered' | 'range';
export type SliderRange = readonly [number, number];
export type SliderValueLabelDisplay = 'auto' | 'on' | 'off';

export interface SliderMark {
  readonly value: number;
  readonly label?: ReactNode;
}

export interface SliderOwnerState {
  readonly variant: SliderVariant;
  readonly size: SliderSize;
  readonly orientation: 'horizontal' | 'vertical';
  readonly disabled: boolean;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly shiftStep: number;
  readonly minStepsBetweenValues: number;
  readonly marks: readonly SliderMark[];
  readonly marked: boolean;
  readonly values: readonly number[];
  readonly activeThumbIndex: number;
  readonly dragging: boolean;
  readonly valueLabelDisplay: SliderValueLabelDisplay;
}

export interface SliderTrackOwnerState extends SliderOwnerState {
  readonly index: number;
  readonly part: 'before' | 'active' | 'after';
  readonly from: number;
  readonly to: number;
  readonly active: boolean;
}

export interface SliderThumbOwnerState extends SliderOwnerState {
  readonly index: number;
  readonly value: number;
  readonly active: boolean;
  readonly focused: boolean;
  readonly open: boolean;
}

export interface SliderMarkOwnerState extends SliderOwnerState {
  readonly index: number;
  readonly value: number;
  readonly active: boolean;
}

interface SliderSlotElements {
  readonly root: 'div';
  readonly rail: 'span';
  readonly track: 'span';
  readonly thumb: 'div';
  readonly input: 'input';
  readonly mark: 'span';
  readonly markLabel: 'span';
  readonly valueLabel: 'span';
}

export type SliderSlots = Slots<SliderSlotElements>;

export interface SliderSlotProps {
  readonly root?: SlotPropsValue<SlotProps<'div'>, SliderOwnerState>;
  /** Applied to each inactive split-track segment. */
  readonly rail?: SlotPropsValue<SlotProps<'span'>, SliderTrackOwnerState>;
  readonly track?: SlotPropsValue<SlotProps<'span'>, SliderTrackOwnerState>;
  readonly thumb?: SlotPropsValue<SlotProps<'div'>, SliderThumbOwnerState>;
  readonly input?: SlotPropsValue<SlotProps<'input'>, SliderThumbOwnerState>;
  /** Applied to step/custom marks and Material's endpoint stop dots. */
  readonly mark?: SlotPropsValue<SlotProps<'span'>, SliderMarkOwnerState>;
  readonly markLabel?: SlotPropsValue<SlotProps<'span'>, SliderMarkOwnerState>;
  readonly valueLabel?: SlotPropsValue<SlotProps<'span'>, SliderThumbOwnerState>;
}

export interface SliderCommonProps {
  readonly label?: ReactNode;
  readonly disabled?: boolean;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly shiftStep?: number;
  readonly orientation?: 'horizontal' | 'vertical';
  readonly marks?: boolean | readonly SliderMark[];
  readonly valueLabelDisplay?: SliderValueLabelDisplay;
  readonly valueLabelFormat?: (value: number, index: number) => ReactNode;
  readonly getAriaLabel?: (index: number) => string;
  readonly getAriaValueText?: (value: number, index: number) => string;
  readonly locale?: Intl.LocalesArgument;
  readonly format?: Intl.NumberFormatOptions;
  readonly name?: string;
  readonly form?: string;
  /** Ref to the first native range input. Root refs belong to slotProps.root. */
  readonly inputRef?: Ref<HTMLInputElement>;
  readonly slots?: SliderSlots;
  readonly slotProps?: SliderSlotProps;
}

interface SingleValueProps {
  readonly value?: number;
  readonly defaultValue?: number;
  readonly onChange?: (event: Event, value: number, activeThumb: number) => void | boolean;
  readonly onChangeCommitted?: (event: Event, value: number) => void;
}

type StandardPresentation =
  | { readonly size?: SliderSize; readonly icon?: never }
  | { readonly size: 'medium' | 'large' | 'extraLarge'; readonly icon: ReactNode };

export type SliderProps = SliderCommonProps &
  (
    | (SingleValueProps & StandardPresentation & { readonly variant?: 'standard' })
    | (SingleValueProps & { readonly variant: 'centered'; readonly size?: SliderSize; readonly icon?: never })
    | {
        readonly variant: 'range';
        readonly size?: SliderSize;
        readonly icon?: never;
        readonly value?: SliderRange;
        readonly defaultValue?: SliderRange;
        /** Distinguish the two handles, for example Minimum price and Maximum price. */
        readonly getAriaLabel: (index: number) => string;
        readonly minStepsBetweenValues?: number;
        readonly onChange?: (event: Event, value: [number, number], activeThumb: number) => void | boolean;
        readonly onChangeCommitted?: (event: Event, value: [number, number]) => void;
      }
  );
