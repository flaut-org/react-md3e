import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { TabPanel } from '../tab-panel.component';
import type {
  TabPanelOwnerState,
  TabPanelProps,
  TabPanelRootSlotProps,
  TabPanelSlotProps,
  TabPanelSlots,
} from '../../tabs.types';

function NativeRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: TabPanelSlots = { root: NativeRoot };
export const slotProps: TabPanelSlotProps = {
  root: (state) => ({
    'className': state.hidden ? 'hidden-panel' : 'visible-panel',
    'style': { padding: 8 },
    'aria-labelledby': 'flights-tab',
    'data-value': state.value,
    'data-transition': state.transitionStatus,
    'data-direction': state.activationDirection,
    'dir': 'rtl',
    'onKeyDown': (event) => event.currentTarget.focus(),
    'ref': createRef<HTMLDivElement>(),
  }),
};
export const composition = (
  <TabPanel value="flights" keepMounted slots={slots} slotProps={slotProps}>
    Flights
  </TabPanel>
);
export const nativeRoot: TabPanelRootSlotProps = {
  'title': 'Flight results',
  'aria-label': 'Flight results',
  'data-testid': 'flights-panel',
};
export const lifecycle: Pick<TabPanelOwnerState, 'hidden' | 'transitionStatus' | 'keepMounted'> = {
  hidden: false,
  transitionStatus: 'ending',
  keepMounted: true,
};
// @ts-expect-error Native classes belong to slotProps.root.
export const oldClass: TabPanelProps = { value: 'one', className: 'old' };
// @ts-expect-error Native styles belong to slotProps.root.
export const oldStyle: TabPanelProps = { value: 'one', style: { padding: 8 } };
// @ts-expect-error Native refs belong to slotProps.root.
export const oldRef: TabPanelProps = { value: 'one', ref: createRef<HTMLDivElement>() };
// @ts-expect-error Generic events belong to slotProps.root.
export const oldEvent: TabPanelProps = { value: 'one', onClick: () => {} };
// @ts-expect-error Generic direction belongs to slotProps.root.
export const oldDirection: TabPanelProps = { value: 'one', dir: 'rtl' };
// @ts-expect-error Native ARIA belongs to slotProps.root.
export const oldName: TabPanelProps = { 'value': 'one', 'aria-label': 'Old' };
// @ts-expect-error No component-wide native data index is exposed.
export const oldData: TabPanelProps = { 'value': 'one', 'data-testid': 'old' };
// @ts-expect-error Panel IDs remain primitive-owned to preserve registration.
export const oldId: TabPanelProps = { value: 'one', id: 'old' };
// @ts-expect-error Installed Base UI does not register arbitrary panel root IDs.
export const staticIdentity: TabPanelSlotProps = { root: { id: 'wrong' } };
// @ts-expect-error A live callback cannot replace primitive registration identity.
export const callbackIdentity: TabPanelSlotProps = { root: () => ({ id: 'wrong' }) };
// @ts-expect-error Additional native fields cannot smuggle an ID through structural typing.
export const callbackIdentityWithClass: TabPanelSlotProps = { root: () => ({ id: 'wrong', className: 'extra' }) };
// @ts-expect-error Owner-rendered content is not a slot prop.
export const replacedContent: TabPanelSlotProps = { root: { children: 'Other' } };
// @ts-expect-error Raw HTML is not a slot content API.
export const rawContent: TabPanelSlotProps = { root: { dangerouslySetInnerHTML: { __html: '<b>Other</b>' } } };
// @ts-expect-error TabPanel exposes only its existing root.
export const unknownSlot: TabPanelSlots = { content: 'div' };
// @ts-expect-error Panel selection requires a stable string or number.
export const invalidValue: TabPanelProps = { value: {} };
