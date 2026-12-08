import type { ElementType } from 'react';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { renderTimelineRoot, timelinePositionKeys } from './timeline-root';
import { timelineClasses } from './timeline.classes';
import { timelineRoot } from './timeline.styles';
import type { TimelineOwnerState, TimelineProps } from './timeline.types';

export function Timeline<C extends ElementType = 'ul'>({
  position = 'right',
  component,
  children,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: TimelineProps<C>) {
  const ownerState: TimelineOwnerState = { position };
  const className = [
    timelineRoot,
    timelineClasses.root,
    classes?.root,
    position && timelineClasses[timelinePositionKeys[position]],
    position && classes?.[timelinePositionKeys[position]],
  ]
    .filter(Boolean)
    .join(' ');

  return renderTimelineRoot(
    slots?.root ?? component ?? 'ul',
    className,
    nativeProps,
    slotProps?.root,
    ownerState,
    children,
    { role: 'list' },
  );
}

registerSlotComponent(Timeline, 'root');
