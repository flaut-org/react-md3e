import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { TabList } from '../tab-list.component';
import type {
  TabListIndicatorOwnerState,
  TabListOwnerState,
  TabListProps,
  TabListSlotProps,
  TabListSlots,
} from '../../tabs.types';

function ListRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: TabListSlots = { root: ListRoot, list: ListRoot, scroller: ListRoot, indicator: 'span' };
export const slotProps: TabListSlotProps = {
  root: (state) => ({
    'aria-label': 'Travel views',
    'dir': 'rtl',
    'className': state.scrollable ? 'scrollable' : 'fixed',
    'data-loop': state.loopFocus,
    'ref': createRef<HTMLDivElement>(),
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
  scroller: { style: { maxWidth: 400 }, ref: createRef<HTMLDivElement>() },
  list: (state) => ({ 'data-activation': state.selectionFollowsFocus, 'title': state.orientation }),
  indicator: (state) => ({
    'data-left': state.activeTabPosition?.left ?? 0,
    'data-width': state.activeTabSize?.width ?? 0,
    'ref': createRef<HTMLSpanElement>(),
  }),
};
export const composition = (
  <TabList scrollable slots={slots} slotProps={slotProps}>
    Tabs
  </TabList>
);
export const labelAlias = <TabList slotProps={{ list: { 'aria-labelledby': 'travel-heading' } }} />;
export const scrollerAlias = (
  <TabList slots={{ scroller: 'section' }} slotProps={{ scroller: { 'aria-label': 'Travel' } }} />
);
export const config: TabListOwnerState = {
  children: 'Tabs',
  scrollable: false,
  selectionFollowsFocus: false,
  loopFocus: true,
  orientation: 'horizontal',
};
export const initialIndicator: TabListIndicatorOwnerState = { ...config, activeTabPosition: null, activeTabSize: null };

// @ts-expect-error Native class names belong in slotProps.root.
export const oldClass: TabListProps = { className: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const oldRef: TabListProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native direction belongs in slotProps.root.
export const oldDir: TabListProps = { dir: 'rtl' };
// @ts-expect-error Native IDs belong in slotProps.root.
export const oldId: TabListProps = { id: 'legacy' };
// @ts-expect-error Native names belong in a root/list/scroller slot.
export const oldName: TabListProps = { 'aria-label': 'legacy' };
// @ts-expect-error Native events belong in slotProps.root.
export const oldEvent: TabListProps = { onKeyDown: () => {} };
// @ts-expect-error No top-level native data index is inherited.
export const oldData: TabListProps = { 'data-value': 'legacy' };
// @ts-expect-error Scroll pagination buttons are not existing anatomy.
export const phantom: TabListSlots = { scrollButtons: 'button' };
// @ts-expect-error Slot props cannot replace owned children.
export const children: TabListSlotProps = { root: { children: 'wrong' } };
// @ts-expect-error Slot props cannot inject raw HTML.
export const html: TabListSlotProps = { indicator: { dangerouslySetInnerHTML: { __html: 'wrong' } } };
// @ts-expect-error Owner state is configuration, not a selected value mirror.
export const selected: TabListOwnerState = { ...config, value: 'first' };
