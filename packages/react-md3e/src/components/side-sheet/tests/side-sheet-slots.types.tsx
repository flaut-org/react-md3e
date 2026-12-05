import { createRef } from 'react';
import { SideSheet } from '../side-sheet.component';
import type { SideSheetProps, SideSheetSlots, SideSheetSlotProps } from '../side-sheet.types';
import { sideSheetClasses } from '../side-sheet.classes';
import type { SideSheetClassKey } from '../side-sheet.classes';
import { sideSheetTokens } from '../side-sheet.tokens';
import type { SideSheetTokenKey } from '../side-sheet.tokens';

export const slots: SideSheetSlots = {
  root: 'section',
  docked: 'section',
  portal: 'section',
  backdrop: 'div',
  viewport: 'div',
  paper: 'div',
  header: 'div',
  headerContent: 'div',
  closeButton: 'button',
  closeIcon: 'svg',
  content: 'div',
  actions: 'div',
};
export const slotProps: SideSheetSlotProps = {
  paper: (state) => ({
    'aria-label': state.open ? 'Open options' : 'Options',
    'dir': state.anchor === 'start' ? 'rtl' : 'ltr',
    'ref': createRef<HTMLDivElement>(),
  }),
  root: (state) => ({ 'data-variant': state.variant }),
  docked: { id: 'standard-root' },
  portal: { className: 'portal' },
  backdrop: { 'data-scrim': true },
  viewport: { dir: 'rtl' },
  header: { className: 'header' },
  headerContent: { id: 'title' },
  closeButton: { onClick: (event) => event.preventDefault() },
  closeIcon: { width: 24 },
  content: { onScroll: (event) => event.currentTarget.scrollTop },
  actions: { className: 'actions' },
  trigger: { id: 'options-toggle', ref: createRef<HTMLButtonElement>() },
};
export const sheet = <SideSheet anchor="start" slots={slots} slotProps={slotProps} header="Options" />;
export const classKey: SideSheetClassKey = 'right';
export const tokenKey: SideSheetTokenKey = 'standardBorderRadius';
export const customizedSheet = (
  <SideSheet
    variant="standard"
    slots={{ paper: 'aside' }}
    slotProps={{
      root: { style: { [sideSheetTokens.width]: '320px', '--consumer-setting': 1 } },
      paper: { 'aria-label': 'Options', 'className': sideSheetClasses.paper },
      content: { style: { [sideSheetTokens.contentPadding]: '20px' } },
    }}
  />
);
// @ts-expect-error Public class maps are readonly.
sideSheetClasses.paper = 'consumer';
// @ts-expect-error Public token maps are readonly.
sideSheetTokens.width = '--consumer-width';
// @ts-expect-error SideSheet has no decorative BottomSheet handle class.
export const absentClass: SideSheetClassKey = 'dragHandle';
// @ts-expect-error The token map does not expose private motion measurements.
export const privateToken: SideSheetTokenKey = 'swipeOffset';
// @ts-expect-error Generic DOM attributes belong to native slots.
export const topNative: SideSheetProps = { id: 'legacy', slotProps: { paper: { 'aria-label': 'Options' } } };
// @ts-expect-error Generic ARIA belongs to the named paper slot.
export const topAria: SideSheetProps = { 'aria-label': 'Options' };
export const topDirection: SideSheetProps = {
  // @ts-expect-error Direction belongs to paper, viewport or another concrete native slot.
  dir: 'rtl',
  slotProps: { paper: { 'aria-label': 'Options' } },
};
export const topRef: SideSheetProps = {
  // @ts-expect-error Ref belongs to paper, root or another concrete native part.
  ref: createRef<HTMLDivElement>(),
  slotProps: { paper: { 'aria-label': 'Options' } },
};
// @ts-expect-error CSS owns transitions; no inert RTG transition is exposed.
export const transition: SideSheetSlots = { transition: 'div' };
// @ts-expect-error SideSheet does not render the BottomSheet drag handle anatomy.
export const handle: SideSheetSlots = { dragHandle: 'div' };
// @ts-expect-error Trigger replacement remains the own trigger element.
export const trigger: SideSheetSlots = { trigger: 'button' };
export const logicalState: SideSheetSlotProps = {
  paper: (state) => {
    // @ts-expect-error Native direction is resolved after callbacks; only logical anchor is exposed.
    const physicalEdge = state.edge;

    return { 'aria-label': physicalEdge as string };
  },
};
// @ts-expect-error Children remain component-owned.
export const children: SideSheetSlotProps = { paper: { 'aria-label': 'Options', 'children': 'Override' } };
