import type { ElementType } from 'react';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { Typography } from '../../typography/typography.component';
import { timelineContentClasses } from './timeline-content.classes';
import { timelineContentRoot } from './timeline-content.styles';
import type { TimelineContentOwnerState, TimelineContentProps } from './timeline-content.types';

export function TimelineContent<C extends ElementType = 'div'>({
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
}: TimelineContentProps<C>) {
  const ownerState: TimelineContentOwnerState = { variant, color, align, emphasized, noWrap, gutterBottom, paragraph };
  const rootProps = mergeSlotProps<ElementType>(
    mergeSlotProps<ElementType>(
      {
        className: [
          timelineContentRoot,
          timelineContentClasses.root,
          classes?.root,
          gutterBottom && timelineContentClasses.gutterBottom,
          gutterBottom && classes?.gutterBottom,
          paragraph && timelineContentClasses.paragraph,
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

registerSlotComponent(TimelineContent, 'root');
