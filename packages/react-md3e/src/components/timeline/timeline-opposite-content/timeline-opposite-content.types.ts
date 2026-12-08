import type { ElementType } from 'react';
import type {
  TimelineNativeProps,
  TimelineRootOwnProps,
  TimelineRootSlots,
  TimelineRootSlotProps,
} from '../timeline-root.types';
import type { TimelineOppositeContentClassKey } from './timeline-opposite-content.classes';
import type { TypographyAlign, TypographyColor, TypographyVariant } from '../../typography/typography.types';

export interface TimelineOppositeContentOwnerState {
  readonly variant: TypographyVariant;
  readonly color: TypographyColor;
  readonly align: TypographyAlign;
  readonly emphasized: boolean;
  readonly noWrap: boolean;
  readonly gutterBottom: boolean;
  readonly paragraph: boolean;
}

export type TimelineOppositeContentSlots<C extends ElementType = 'div'> = TimelineRootSlots<C>;
export type TimelineOppositeContentSlotProps<C extends ElementType = 'div'> = TimelineRootSlotProps<
  C,
  TimelineOppositeContentOwnerState
>;

interface TimelineOppositeContentOwnProps<C extends ElementType> extends TimelineRootOwnProps<
  C,
  TimelineOppositeContentOwnerState,
  TimelineOppositeContentClassKey
> {
  readonly variant?: TypographyVariant;
  readonly color?: TypographyColor;
  readonly align?: TypographyAlign;
  readonly emphasized?: boolean;
  readonly noWrap?: boolean;
  readonly gutterBottom?: boolean;
  readonly paragraph?: boolean;
}

export type TimelineOppositeContentProps<C extends ElementType = 'div'> = TimelineOppositeContentOwnProps<C> &
  TimelineNativeProps<C, TimelineOppositeContentOwnProps<C>>;
