import type { ElementType } from 'react';
import type {
  TimelineNativeProps,
  TimelineRootOwnProps,
  TimelineRootSlots,
  TimelineRootSlotProps,
} from '../timeline-root.types';
import type { TimelineContentClassKey } from './timeline-content.classes';
import type { TypographyAlign, TypographyColor, TypographyVariant } from '../../typography/typography.types';

export interface TimelineContentOwnerState {
  readonly variant: TypographyVariant;
  readonly color: TypographyColor;
  readonly align: TypographyAlign;
  readonly emphasized: boolean;
  readonly noWrap: boolean;
  readonly gutterBottom: boolean;
  readonly paragraph: boolean;
}

export type TimelineContentSlots<C extends ElementType = 'div'> = TimelineRootSlots<C>;
export type TimelineContentSlotProps<C extends ElementType = 'div'> = TimelineRootSlotProps<
  C,
  TimelineContentOwnerState
>;

interface TimelineContentOwnProps<C extends ElementType> extends TimelineRootOwnProps<
  C,
  TimelineContentOwnerState,
  TimelineContentClassKey
> {
  readonly variant?: TypographyVariant;
  readonly color?: TypographyColor;
  readonly align?: TypographyAlign;
  readonly emphasized?: boolean;
  readonly noWrap?: boolean;
  readonly gutterBottom?: boolean;
  readonly paragraph?: boolean;
}

export type TimelineContentProps<C extends ElementType = 'div'> = TimelineContentOwnProps<C> &
  TimelineNativeProps<C, TimelineContentOwnProps<C>>;
