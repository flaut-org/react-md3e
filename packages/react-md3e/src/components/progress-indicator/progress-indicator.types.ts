import type { CSSProperties } from 'react';
import type { IndicatorColor, IndicatorLabel } from '../../internal/indicators/indicator.types';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type ProgressIndicatorType = 'linear' | 'circular';
export type ProgressIndicatorVariant = 'determinate' | 'indeterminate';
export type ProgressIndicatorAppearance = 'flat' | 'wavy';
export type ProgressIndicatorColor = IndicatorColor;

interface ProgressIndicatorElements {
  readonly root: 'span';
  readonly svg: 'svg';
  readonly track: 'rect' | 'path';
  readonly bar1: 'rect';
  readonly bar2: 'rect';
  readonly circle: 'path';
  readonly orbit: 'g';
  readonly stopIndicator: 'span';
}

/** Current normalized configuration, independent of the CSS animation playhead. */
export interface ProgressIndicatorOwnerState {
  readonly type: ProgressIndicatorType;
  readonly variant: ProgressIndicatorVariant;
  readonly appearance: ProgressIndicatorAppearance;
  readonly color: ProgressIndicatorColor;
  readonly thickness: 4 | 8;
  readonly size?: CSSProperties['width'];
  readonly value: number | undefined;
  readonly min: number;
  readonly max: number;
  readonly fraction: number;
  readonly indeterminate: boolean;
  readonly wave: boolean;
  readonly trackVisible: boolean;
}

export type ProgressIndicatorSlots = Slots<ProgressIndicatorElements>;
export type ProgressIndicatorRootSlotProps = Omit<
  SlotProps<'span'>,
  'role' | 'aria-valuenow' | 'aria-valuemin' | 'aria-valuemax' | 'aria-label' | 'aria-labelledby' | 'aria-hidden'
> &
  IndicatorLabel;
export type ProgressIndicatorSlotProps = Omit<
  SlotPropsMap<ProgressIndicatorElements, ProgressIndicatorOwnerState>,
  'root'
> & {
  /** Native attributes and a name, or explicit decorative aria-hidden=true. */
  readonly root: SlotPropsValue<ProgressIndicatorRootSlotProps, ProgressIndicatorOwnerState>;
};

type ValueProps =
  | { readonly variant: 'determinate'; readonly value: number }
  | { readonly variant: 'indeterminate'; readonly value?: number | null }
  | { readonly variant?: undefined; readonly value?: number | null };

export type ProgressIndicatorProps = ValueProps & {
  readonly type?: ProgressIndicatorType;
  readonly appearance?: ProgressIndicatorAppearance;
  readonly color?: ProgressIndicatorColor;
  readonly thickness?: 4 | 8;
  /** Circular diameter or linear width. */
  readonly size?: CSSProperties['width'];
  readonly min?: number;
  readonly max?: number;
  readonly slots?: ProgressIndicatorSlots;
  /** Native props belong to the corresponding part; the progressbar root must be named. */
  readonly slotProps: ProgressIndicatorSlotProps;
};
