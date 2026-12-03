import { createRef } from 'react';
import { CardContent } from '../card-content.component';
import type { CardContentProps, CardContentSlotProps, CardContentSlots } from '../card-content.types';

export const slots: CardContentSlots = { root: 'section' };
export const slotProps: CardContentSlotProps = {
  root: ({ children }) => ({
    'id': 'content',
    'dir': 'rtl',
    'aria-label': children ? 'Populated card body' : 'Empty card body',
    'className': 'custom-content',
    'style': { paddingInline: 20 },
    'data-content': true,
    'ref': createRef<HTMLDivElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
};
export const content = (
  <CardContent slots={slots} slotProps={slotProps}>
    Body content
  </CardContent>
);
// @ts-expect-error Native className belongs in slotProps.root.
export const topClass: CardContentProps = { className: 'legacy' };
// @ts-expect-error Native IDs belong in slotProps.root.
export const topId: CardContentProps = { id: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const topRef: CardContentProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native handlers belong in slotProps.root.
export const topHandler: CardContentProps = { onClick: () => {} };
// @ts-expect-error Only the actual root part can be replaced.
export const unknownSlot: CardContentSlots = { label: 'span' };
// @ts-expect-error CardContent owns its children.
export const overriddenChildren: CardContentSlotProps = { root: { children: 'override' } };
// @ts-expect-error CardContent owns its content and excludes raw HTML.
export const rawHtml: CardContentSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'override' } } };
