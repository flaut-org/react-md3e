import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Skeleton } from '../skeleton.component';
import type { SkeletonOwnerState, SkeletonProps, SkeletonSlotProps, SkeletonSlots } from '../skeleton.types';

function CustomRoot(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

export const slots: SkeletonSlots = { root: CustomRoot };
export const callbackProps: SkeletonSlotProps = {
  root: (state) => {
    const ownerState: SkeletonOwnerState = state;
    const hasChildren: boolean = state.hasChildren;

    return {
      'id': `placeholder-${ownerState.variant}`,
      'dir': 'rtl',
      'data-animation': state.animation,
      'data-has-children': hasChildren,
      'className': 'consumer-placeholder',
      'style': { width: state.width, height: state.height },
      'ref': createRef<HTMLSpanElement>(),
      'onClick': (event) => {
        const root: HTMLSpanElement = event.currentTarget;

        root.focus();
      },
    };
  },
};
export const placeholder = (
  <Skeleton variant="rounded" animation={false} width="100%" height={80} slots={slots} slotProps={callbackProps}>
    <span>Sizing content</span>
  </Skeleton>
);
export const replaced = <Skeleton slots={{ root: 'div' }} slotProps={{ root: { title: 'Placeholder' } }} />;
export const staticProps: SkeletonSlotProps = { root: { 'data-testid': 'placeholder', 'aria-hidden': true } };

// @ts-expect-error native attributes belong to slotProps.root.
export const topId = <Skeleton id="placeholder" />;
// @ts-expect-error native direction belongs to slotProps.root.
export const topDir = <Skeleton dir="rtl" />;
// @ts-expect-error generic events belong to slotProps.root.
export const topEvent = <Skeleton onClick={() => undefined} />;
// @ts-expect-error native classes belong to slotProps.root.
export const topClass = <Skeleton className="placeholder" />;
// @ts-expect-error native styles belong to slotProps.root.
export const topStyle = <Skeleton style={{ width: 80 }} />;
// @ts-expect-error native refs belong to slotProps.root.
export const topRef = <Skeleton ref={createRef<HTMLSpanElement>()} />;
export const topAria: SkeletonProps = {
  // @ts-expect-error object assignment rejects native dashed attributes at the component level.
  'aria-label': 'Loading',
};
export const topData: SkeletonProps = {
  // @ts-expect-error no catch-all data attributes are declared at the component level.
  'data-placeholder': 'loading',
};
// @ts-expect-error Skeleton exposes only its real root slot.
export const unknownSlot = <Skeleton slots={{ content: 'span' }} />;
// @ts-expect-error Skeleton has no content slot props.
export const unknownSlotProps = <Skeleton slotProps={{ content: { id: 'content' } }} />;
// @ts-expect-error replacement selection alone does not change native span prop typing.
export const replacementProps = <Skeleton slots={{ root: 'a' }} slotProps={{ root: { href: '/trips' } }} />;
// @ts-expect-error children remain owned by the top-level children prop.
export const slotChildren = <Skeleton slotProps={{ root: { children: 'replacement' } }} />;
export const slotHtml = (
  // @ts-expect-error inner HTML cannot replace the sizing content.
  <Skeleton slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'replacement' } } }} />
);
