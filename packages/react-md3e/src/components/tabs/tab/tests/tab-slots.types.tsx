import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Tab } from '../tab.component';
import type { TabOwnerState, TabProps, TabSlotProps, TabSlots } from '../../tabs.types';

function NativeRoot(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

export const slots: TabSlots = {
  root: NativeRoot,
  content: 'span',
  icon: 'span',
  label: 'span',
  badge: 'span',
  ripple: 'span',
  focusRing: 'span',
};
export const slotProps: TabSlotProps = {
  root: (state) => ({
    'className': state.selected ? 'current' : 'other',
    'aria-label': `View ${state.value}`,
    'data-disabled': state.disabled,
    'onClick': (event) => event.currentTarget.focus(),
    'ref': createRef<HTMLButtonElement>(),
  }),
  content: (state) => ({ 'data-current': state.selected, 'ref': createRef<HTMLSpanElement>() }),
  icon: (state) => ({ title: state.disabled ? 'Unavailable' : 'Available' }),
  label: (state) => ({ 'data-position': state.iconPosition, 'ref': createRef<HTMLSpanElement>() }),
  badge: { className: 'tab-badge' },
  ripple: { className: 'tab-ripple' },
  focusRing: { className: 'tab-focus' },
};
export const composition = (
  <Tab value="flights" label="Flights" icon="◇" badge="3" slots={slots} slotProps={slotProps} />
);
export const explicitIdentity = (
  <Tab value="flights" slotProps={{ root: { 'id': 'flights-tab', 'aria-label': 'Flights' } }} />
);
export const state: Pick<TabOwnerState, 'selected' | 'disabled' | 'orientation'> = {
  selected: true,
  disabled: false,
  orientation: 'horizontal',
};
// @ts-expect-error Native classes belong to slotProps.root.
export const oldClass: TabProps = { value: 'one', className: 'old' };
// @ts-expect-error Native refs belong to slotProps.root.
export const oldRef: TabProps = { value: 'one', ref: createRef<HTMLButtonElement>() };
// @ts-expect-error Generic click handlers belong to slotProps.root.
export const oldClick: TabProps = { value: 'one', onClick: () => {} };
// @ts-expect-error Generic IDs belong to a static slotProps.root object.
export const oldId: TabProps = { value: 'one', id: 'old' };
// @ts-expect-error Native ARIA belongs to slotProps.root.
export const oldName: TabProps = { 'value': 'one', 'aria-label': 'Old' };
// @ts-expect-error Live callbacks cannot change primitive metadata identities.
export const callbackIdentity: TabSlotProps = { root: () => ({ id: 'unstable' }) };
// @ts-expect-error A callback with additional fields still cannot smuggle an ID through structural typing.
export const callbackIdentityWithClass: TabSlotProps = { root: () => ({ id: 'unstable', className: 'extra' }) };
// @ts-expect-error No extra component-wide native data index is exposed.
export const oldData: TabProps = { 'value': 'one', 'data-value': 'old' };
// @ts-expect-error Owner-rendered label content cannot be replaced by slot props.
export const replacedContent: TabSlotProps = { label: { children: 'Other' } };
// @ts-expect-error Raw HTML is not a slot content API.
export const rawContent: TabSlotProps = { content: { dangerouslySetInnerHTML: { __html: '<b>Other</b>' } } };
// @ts-expect-error Tab slots contain only actual existing parts.
export const unknownSlot: TabSlots = { scrollButtons: 'span' };
