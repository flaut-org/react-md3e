import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { skeletonClasses } from './skeleton.classes';
import { skeletonRoot } from './skeleton.styles';
import type { SkeletonOwnerState, SkeletonProps } from './skeleton.types';

/** A decorative, inert placeholder. Loading announcements belong to the surrounding region. */
export function Skeleton({
  variant = 'text',
  animation = 'pulse',
  width,
  height,
  children,
  slots,
  slotProps,
}: SkeletonProps) {
  const ownerState: SkeletonOwnerState = { variant, animation, width, height, hasChildren: Boolean(children) };
  const rootProps = mergeSlotProps<'span'>(
    {
      className: [
        skeletonRoot,
        skeletonClasses.root,
        skeletonClasses[variant],
        animation && skeletonClasses[animation],
        ownerState.hasChildren && skeletonClasses.withChildren,
      ]
        .filter(Boolean)
        .join(' '),
      style: { width, height },
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return createSlotElement(
    slots?.root ?? 'span',
    {
      ...rootProps,
      'role': 'presentation',
      'aria-hidden': true,
      'inert': true,
      'data-md3-skeleton': '',
      'data-variant': variant,
      'data-animation': animation,
    },
    children == null || typeof children === 'boolean' || children === '' ? null : <span>{children}</span>,
  );
}

registerSlotComponent(Skeleton, 'root');
