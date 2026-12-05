import { createRef } from 'react';
import { BottomSheet } from '../bottom-sheet.component';
import { bottomSheetClasses, bottomSheetTokens } from '..';
import type { BottomSheetClassKey, BottomSheetTokenKey } from '..';
import type { BottomSheetProps, BottomSheetSlots, BottomSheetSlotProps } from '../bottom-sheet.types';

export const slots: BottomSheetSlots = {
  root: 'section',
  docked: 'section',
  portal: 'section',
  paper: 'div',
  viewport: 'div',
  backdrop: 'div',
  dragHandle: 'div',
  dragHandleIndicator: 'span',
  header: 'div',
  headerContent: 'div',
  content: 'div',
  actions: 'div',
  closeButton: 'button',
  closeIcon: 'svg',
};
export const slotProps: BottomSheetSlotProps = {
  paper: (state) => ({
    'aria-label': state.open ? 'Open passengers' : 'Passengers',
    'ref': createRef<HTMLDivElement>(),
  }),
  root: (state) => ({ 'data-variant': state.variant, 'dir': 'rtl' }),
  docked: { id: 'standard-root' },
  portal: { className: 'portal' },
  backdrop: { 'data-scrim': true },
  viewport: { 'data-viewport': true },
  dragHandle: { title: 'Drag' },
  dragHandleIndicator: { className: 'handle' },
  header: { className: 'header' },
  headerContent: { id: 'title' },
  content: { onScroll: (event) => event.currentTarget.scrollTop },
  actions: { className: 'actions' },
  closeButton: { onClick: (event) => event.preventDefault() },
  closeIcon: { width: 24 },
  trigger: { ref: createRef<HTMLButtonElement>(), id: 'toggle' },
};
export const sheet = <BottomSheet slots={slots} slotProps={slotProps} showDragHandle header="Passengers" />;
export const classKey: BottomSheetClassKey = 'dragHandleIndicator';
export const tokenKey: BottomSheetTokenKey = 'contentPadding';
export const tokenStyles = (
  <BottomSheet
    slotProps={{
      root: {
        style: { [bottomSheetTokens.contentPadding]: '18px', [bottomSheetTokens.dragHandleIndicatorOpacity]: 0.7 },
      },
      paper: { 'aria-label': 'Token sheet', 'className': bottomSheetClasses.paper },
    }}
  />
);
// @ts-expect-error Class maps are readonly literal contracts.
bottomSheetClasses.paper = 'consumer-paper';
// @ts-expect-error Token maps are readonly literal contracts.
bottomSheetTokens.contentPadding = '--consumer-padding';
// @ts-expect-error Undocumented tokens are not part of the contract.
export const invalidToken: BottomSheetTokenKey = 'swipeOffset';
// @ts-expect-error Generic DOM attributes belong to native slots.
export const topNative: BottomSheetProps = { id: 'legacy', slotProps: { paper: { 'aria-label': 'Passengers' } } };
// @ts-expect-error Generic ARIA belongs to the named paper slot.
export const topAria: BottomSheetProps = { 'aria-label': 'Passengers' };
export const topRef: BottomSheetProps = {
  // @ts-expect-error Ref belongs to paper, root or another concrete native part.
  ref: createRef<HTMLDivElement>(),
  slotProps: { paper: { 'aria-label': 'Passengers' } },
};
// @ts-expect-error An accessible panel name is required.
export const unnamed = <BottomSheet />;
// @ts-expect-error CSS owns transitions; no inert RTG transition slot is exposed.
export const transition: BottomSheetSlots = { transition: 'div' };
// @ts-expect-error Children remain component-owned.
export const children: BottomSheetSlotProps = { paper: { 'aria-label': 'Passengers', 'children': 'Override' } };
