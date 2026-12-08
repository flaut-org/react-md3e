import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { Typography } from '../../typography/typography.component';
import { timelineOppositeContentClasses } from './timeline-opposite-content.classes';
import { timelineOppositeContentRoot } from './timeline-opposite-content.styles';
import type {
  TimelineOppositeContentOwnerState,
  TimelineOppositeContentProps,
} from './timeline-opposite-content.types';

export function TimelineOppositeContent<C extends ElementType = 'div'>({
  component,
  children,
  variant = 'bodyLarge',
  color = 'inherit',
  align = 'inherit',
  emphasized = false,
  noWrap = false,
  gutterBottom = false,
  paragraph = false,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: TimelineOppositeContentProps<C>) {
  const ownerState: TimelineOppositeContentOwnerState = {
    variant,
    color,
    align,
    emphasized,
    noWrap,
    gutterBottom,
    paragraph,
  };
  const rootProps = mergeSlotProps<ElementType>(
    mergeSlotProps<ElementType>(
      {
        className: [
          timelineOppositeContentRoot,
          timelineOppositeContentClasses.root,
          classes?.root,
          gutterBottom && timelineOppositeContentClasses.gutterBottom,
          gutterBottom && classes?.gutterBottom,
          paragraph && timelineOppositeContentClasses.paragraph,
          paragraph && classes?.paragraph,
        ]
          .filter(Boolean)
          .join(' '),
      },
      nativeProps,
    ),
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return (
    <Typography<ElementType>
      component={slots?.root ?? component ?? (paragraph ? 'p' : 'div')}
      variant={variant}
      color={color}
      align={align}
      emphasized={emphasized}
      noWrap={noWrap}
      slotProps={{ root: rootProps }}
    >
      {children}
    </Typography>
  );
}

registerSlotComponent(TimelineOppositeContent, 'root');
