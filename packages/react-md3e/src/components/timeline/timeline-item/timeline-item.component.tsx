import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { renderTimelineRoot, timelinePositionKeys } from '../timeline-root';
import { timelineItemClasses } from './timeline-item.classes';
import { timelineItemRoot } from './timeline-item.styles';
import type { TimelineItemOwnerState, TimelineItemProps } from './timeline-item.types';

export function TimelineItem<C extends ElementType = 'li'>({
  position,
  component,
  children,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: TimelineItemProps<C>) {
  const ownerState: TimelineItemOwnerState = { position };
  const className = [
    timelineItemRoot,
    timelineItemClasses.root,
    classes?.root,
    position && timelineItemClasses[timelinePositionKeys[position]],
    position && classes?.[timelinePositionKeys[position]],
  ]
    .filter(Boolean)
    .join(' ');

  return renderTimelineRoot(
    slots?.root ?? component ?? 'li',
    className,
    nativeProps,
    slotProps?.root,
    ownerState,
    children,
  );
}

registerSlotComponent(TimelineItem, 'root');
