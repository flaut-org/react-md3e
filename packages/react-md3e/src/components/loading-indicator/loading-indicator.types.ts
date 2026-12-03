import type { CSSProperties } from 'react';
import type { IndicatorColor, IndicatorLabel } from '../../internal/indicators/indicator.types';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type LoadingIndicatorVariant = 'contained' | 'uncontained';
export type LoadingIndicatorColor = IndicatorColor;

interface LoadingIndicatorElements {
  readonly root: 'span';
  readonly rotor: 'span';
  readonly shape: 'span';
}

/** Validated configuration, independent of the CSS animation's current playhead. */
export interface LoadingIndicatorOwnerState {
  readonly variant: LoadingIndicatorVariant;
  readonly color: LoadingIndicatorColor;
  readonly size?: CSSProperties['width'];
  /** Clamped value, or undefined while indeterminate. */
  readonly value: number | undefined;
  readonly min: number;
  readonly max: number;
  readonly fraction: number;
  readonly indeterminate: boolean;
}

export type LoadingIndicatorSlots = Slots<LoadingIndicatorElements>;
export type LoadingIndicatorRootSlotProps = Omit<
  SlotProps<'span'>,
  'role' | 'aria-valuenow' | 'aria-valuemin' | 'aria-valuemax' | 'aria-label' | 'aria-labelledby' | 'aria-hidden'
> &
  IndicatorLabel;
export type LoadingIndicatorSlotProps = Omit<
  SlotPropsMap<LoadingIndicatorElements, LoadingIndicatorOwnerState>,
  'root'
> & {
  /** A name or explicit decorative aria-hidden is required on the progressbar root. */
  readonly root: SlotPropsValue<LoadingIndicatorRootSlotProps, LoadingIndicatorOwnerState>;
};

export interface LoadingIndicatorProps {
  readonly variant?: LoadingIndicatorVariant;
  readonly color?: LoadingIndicatorColor;
  readonly size?: CSSProperties['width'];
  /** Omit/null for the seven-shape loop. Numeric values morph circle to soft burst. */
  readonly value?: number | null;
  readonly min?: number;
  readonly max?: number;
  /** Forwarding replacements for the existing frame, rotating carrier and CSS contour. */
  readonly slots?: LoadingIndicatorSlots;
  /** Native attributes, events, classes, styles, refs and accessible naming belong to their part. */
  readonly slotProps: LoadingIndicatorSlotProps;
}
