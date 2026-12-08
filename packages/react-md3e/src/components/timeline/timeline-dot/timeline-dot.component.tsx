import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { renderTimelineRoot } from '../timeline-root';
import { timelineDotClasses } from './timeline-dot.classes';
import { timelineDotRoot } from './timeline-dot.styles';
import type {
  TimelineDotColor,
  TimelineDotOwnerState,
  TimelineDotProps,
  TimelineDotVariant,
} from './timeline-dot.types';
import type { TimelineDotClassKey } from './timeline-dot.classes';

const colorKeys = {
  grey: 'colorGrey',
  inherit: 'colorInherit',
  primary: 'colorPrimary',
  secondary: 'colorSecondary',
  error: 'colorError',
  info: 'colorInfo',
  success: 'colorSuccess',
  warning: 'colorWarning',
} as const satisfies Record<TimelineDotColor, keyof typeof timelineDotClasses>;

const combinationKeys: Record<TimelineDotVariant, Partial<Record<TimelineDotColor, TimelineDotClassKey>>> = {
  filled: { grey: 'filledGrey', primary: 'filledPrimary', secondary: 'filledSecondary' },
  outlined: { grey: 'outlinedGrey', primary: 'outlinedPrimary', secondary: 'outlinedSecondary' },
};

export function TimelineDot<C extends ElementType = 'span'>({
  component,
  children,
  color = 'grey',
  variant = 'filled',
  classes,
  slots,
  slotProps,
  ...nativeProps
}: TimelineDotProps<C>) {
  const ownerState: TimelineDotOwnerState = { color, variant };
  const combination = combinationKeys[variant][color];
  const className = [
    timelineDotRoot,
    timelineDotClasses.root,
    classes?.root,
    timelineDotClasses[variant],
    classes?.[variant],
    timelineDotClasses[colorKeys[color]],
    classes?.[colorKeys[color]],
    combination && timelineDotClasses[combination],
    combination && classes?.[combination],
  ]
    .filter(Boolean)
    .join(' ');

  return renderTimelineRoot(
    slots?.root ?? component ?? 'span',
    className,
    nativeProps,
    slotProps?.root,
    ownerState,
    children,
  );
}

registerSlotComponent(TimelineDot, 'root');
