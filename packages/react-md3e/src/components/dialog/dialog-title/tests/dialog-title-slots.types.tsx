import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { DialogTitle } from '../dialog-title.component';
import type { DialogTitleProps, DialogTitleSlotProps, DialogTitleSlots } from '../dialog-title.types';

function Heading({ children, ...props }: ComponentPropsWithRef<'h2'>) {
  return <h2 {...props}>{children}</h2>;
}

export const slots: DialogTitleSlots = { root: Heading, icon: 'span' };
export const slotProps: DialogTitleSlotProps = {
  root: (state) => ({
    'id': state.hasIcon ? 'illustrated-title' : 'plain-title',
    'className': 'dialog-heading',
    'ref': createRef<HTMLHeadingElement>(),
    'dir': 'rtl',
    'onClick': (event) => event.currentTarget.focus(),
    'data-content-kind': typeof state.children,
  }),
  icon: (state) => ({ 'data-has-icon': state.hasIcon, 'ref': createRef<HTMLSpanElement>() }),
};
export const title = (
  <DialogTitle icon="◆" slots={slots} slotProps={slotProps}>
    Choose a journey
  </DialogTitle>
);
// @ts-expect-error Native className belongs in slotProps.root.
export const legacyClassName: DialogTitleProps = { className: 'legacy' };
// @ts-expect-error Native id belongs in slotProps.root.
export const legacyId: DialogTitleProps = { id: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const legacyRef: DialogTitleProps = { ref: createRef<HTMLHeadingElement>() };
// @ts-expect-error Generic native events belong in slotProps.root.
export const legacyEvent: DialogTitleProps = { onClick: () => {} };
// @ts-expect-error Native ARIA belongs in slotProps.root.
export const legacyAria: DialogTitleProps = { 'aria-label': 'Heading' };
// @ts-expect-error Content belongs to the own children prop.
export const rootChildren: DialogTitleSlotProps = { root: { children: 'Replacement' } };
// @ts-expect-error Raw HTML cannot replace owner-controlled heading content.
export const iconHtml: DialogTitleSlotProps = { icon: { dangerouslySetInnerHTML: { __html: 'Replacement' } } };
// @ts-expect-error Typography inheritance is not part of this title API.
export const typographyProps: DialogTitleProps = { variant: 'h1' };
// @ts-expect-error There is no transition part on the heading.
export const missingSlot: DialogTitleSlots = { transition: 'div' };
