import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { renderTimelineRoot } from '../timeline-root';
import { timelineConnectorClasses } from './timeline-connector.classes';
import { timelineConnectorRoot } from './timeline-connector.styles';
import type { TimelineConnectorOwnerState, TimelineConnectorProps } from './timeline-connector.types';

export function TimelineConnector<C extends ElementType = 'span'>({
  component,
  children,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: TimelineConnectorProps<C>) {
  const ownerState: TimelineConnectorOwnerState = {};
  const className = [timelineConnectorRoot, timelineConnectorClasses.root, classes?.root].filter(Boolean).join(' ');

  return renderTimelineRoot(
    slots?.root ?? component ?? 'span',
    className,
    nativeProps,
    slotProps?.root,
    ownerState,
    children,
    { 'aria-hidden': true },
  );
}

registerSlotComponent(TimelineConnector, 'root');
