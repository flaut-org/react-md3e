import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { renderTimelineRoot } from '../timeline-root';
import { timelineSeparatorClasses } from './timeline-separator.classes';
import { timelineSeparatorRoot } from './timeline-separator.styles';
import type { TimelineSeparatorOwnerState, TimelineSeparatorProps } from './timeline-separator.types';

export function TimelineSeparator<C extends ElementType = 'div'>({
  component,
  children,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: TimelineSeparatorProps<C>) {
  const ownerState: TimelineSeparatorOwnerState = {};
  const className = [timelineSeparatorRoot, timelineSeparatorClasses.root, classes?.root].filter(Boolean).join(' ');

  return renderTimelineRoot(
    slots?.root ?? component ?? 'div',
    className,
    nativeProps,
    slotProps?.root,
    ownerState,
    children,
  );
}

registerSlotComponent(TimelineSeparator, 'root');
