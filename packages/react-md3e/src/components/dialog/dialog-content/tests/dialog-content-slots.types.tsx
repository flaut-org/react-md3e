import { createRef } from 'react';
import { DialogContent } from '../dialog-content.component';
import type { DialogContentProps, DialogContentSlotProps, DialogContentSlots } from '../dialog-content.types';

export const slots: DialogContentSlots = { root: 'section' };
export const slotProps: DialogContentSlotProps = {
  root: ({ children, dividers }) => ({
    'id': 'dialog-body',
    'dir': 'rtl',
    'className': 'custom-body',
    'style': { maxBlockSize: 300 },
    'aria-label': dividers ? 'Bounded content' : 'Dialog content',
    'data-has-content': children !== undefined,
    'ref': createRef<HTMLDivElement>(),
    'onScroll': (event) => event.currentTarget.scrollTop.toFixed(),
  }),
};
export const content = (
  <DialogContent dividers slots={slots} slotProps={slotProps}>
    <p>Detailed dialog content.</p>
  </DialogContent>
);
// @ts-expect-error Native className belongs in slotProps.root.
export const topClass: DialogContentProps = { className: 'legacy' };
// @ts-expect-error Native IDs belong in slotProps.root.
export const topId: DialogContentProps = { id: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const topRef: DialogContentProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Generic native handlers belong in slotProps.root.
export const topHandler: DialogContentProps = { onClick: () => {} };
// @ts-expect-error Native ARIA belongs in slotProps.root.
export const topAria: DialogContentProps = { 'aria-label': 'legacy' };
// @ts-expect-error Only the actual root can be replaced.
export const unknownSlot: DialogContentSlots = { content: 'div' };
// @ts-expect-error DialogContent owns its children.
export const overriddenChildren: DialogContentSlotProps = { root: { children: 'override' } };
// @ts-expect-error DialogContent owns its content and excludes raw HTML.
export const rawHtml: DialogContentSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'override' } } };
