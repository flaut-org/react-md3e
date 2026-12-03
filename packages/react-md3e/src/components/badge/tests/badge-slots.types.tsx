import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Badge } from '../badge.component';
import type { BadgeOwnerState, BadgeProps, BadgeSlotProps, BadgeSlots } from '../badge.types';

function ForwardedSpan(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

export const slots: BadgeSlots = { root: ForwardedSpan, badge: 'mark' };
export const slotProps: BadgeSlotProps = {
  root: (state) => {
    const owner: BadgeOwnerState = state;

    return {
      'id': `badge-${owner.variant}`,
      'dir': 'rtl',
      'aria-label': 'Unread messages',
      'className': 'consumer-root',
      'style': { marginInline: 8 },
      'data-anchored-value': state.anchored,
      'ref': createRef<HTMLSpanElement>(),
      'onClick': (event) => {
        const span: HTMLSpanElement = event.currentTarget;

        span.focus();
      },
    };
  },
  badge: (state) => ({
    'title': state.label,
    'data-hidden': state.hidden,
    'data-content': state.badgeContent ?? undefined,
    'className': 'consumer-indicator',
    'style': { color: 'blue' },
    'ref': createRef<HTMLSpanElement>(),
  }),
};
export const callbackBadge = (
  <Badge badgeContent={123} max={99} showZero invisible={false} slots={slots} slotProps={slotProps}>
    Inbox
  </Badge>
);
export const staticBadge = <Badge slotProps={{ root: { 'data-testid': 'badge' }, badge: { title: 'New' } }} />;

// @ts-expect-error Native ids belong to slotProps.root.
export const topId = <Badge id="inbox" />;
// @ts-expect-error Native direction belongs to slotProps.root.
export const topDir = <Badge dir="rtl" />;
// @ts-expect-error Generic DOM events belong to slotProps.root.
export const topEvent = <Badge onClick={() => undefined} />;
// @ts-expect-error Native classes belong to slotProps.root.
export const topClass = <Badge className="inbox" />;
// @ts-expect-error Native styles belong to slotProps.root.
export const topStyle = <Badge style={{ margin: 8 }} />;
// @ts-expect-error Native refs belong to slotProps.root.
export const topRef = <Badge ref={createRef<HTMLSpanElement>()} />;
export const topAria: BadgeProps = {
  // @ts-expect-error Raw ARIA is not a Badge own prop.
  'aria-label': 'Unread',
};
export const topData: BadgeProps = {
  // @ts-expect-error There is no top-level catch-all data attribute API.
  'data-inbox': true,
};
// @ts-expect-error Badge exposes only root and badge slots.
export const unknownSlot = <Badge slots={{ label: 'span' }} />;
// @ts-expect-error Badge exposes only root and badge slot props.
export const unknownSlotProps = <Badge slotProps={{ label: { title: 'Unread' } }} />;
// @ts-expect-error Selecting a replacement does not infer its native props.
export const replacementProps = <Badge slots={{ root: 'a' }} slotProps={{ root: { href: '/inbox' } }} />;
// @ts-expect-error Badge controls the indicator's decorative semantics.
export const exposedIndicator = <Badge slotProps={{ badge: { 'aria-hidden': false } }} />;
// @ts-expect-error Badge controls the indicator's tab-stop behavior.
export const focusableIndicator = <Badge slotProps={{ badge: { tabIndex: 0 } }} />;
// @ts-expect-error Root content belongs to the top-level children prop.
export const rootChildren = <Badge slotProps={{ root: { children: 'Replacement' } }} />;
// @ts-expect-error The indicator content is derived from badgeContent.
export const indicatorChildren = <Badge slotProps={{ badge: { children: 'Replacement' } }} />;
export const rootHtml = (
  // @ts-expect-error Slot props cannot inject raw root HTML.
  <Badge slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'Replacement' } } }} />
);
export const indicatorHtml = (
  // @ts-expect-error Slot props cannot inject raw indicator HTML.
  <Badge slotProps={{ badge: { dangerouslySetInnerHTML: { __html: 'Replacement' } } }} />
);
