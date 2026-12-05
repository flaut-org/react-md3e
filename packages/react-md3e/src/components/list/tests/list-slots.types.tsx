import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { List } from '../list.component';
import { listClasses } from '../list.classes';
import type { ListClassKey } from '../list.classes';
import { listTokens } from '../list.tokens';
import type { ListTokenKey } from '../list.tokens';
import type { ListOwnerState, ListProps, ListSlotProps, ListSlots } from '../list.types';

function ForwardingList(props: ComponentPropsWithRef<'ul'>) {
  return <ul {...props} />;
}

const slots: ListSlots = { root: ForwardingList };
const slotProps: ListSlotProps = {
  root: (state) => ({
    'ref': createRef<HTMLUListElement>(),
    'id': 'static-list',
    'dir': 'rtl',
    'className': 'custom-list',
    'style': { maxWidth: 320 },
    'data-variant-label': state.variant,
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
};

export const staticSlots = (
  <List slots={slots} slotProps={slotProps}>
    <li>Read-only row</li>
  </List>
);

export const singleSlots = (
  <List
    selectionMode="single"
    value="en"
    onValueChange={(value) => value.toUpperCase()}
    slots={slots}
    slotProps={{
      root: (state: ListOwnerState) => ({
        'aria-label': 'Languages',
        'data-mode': state.selectionMode,
        'ref': createRef<HTMLUListElement>(),
      }),
    }}
  />
);

export const multipleSlots: ListProps = {
  selectionMode: 'multiple',
  value: ['en'],
  slotProps: { root: { 'aria-labelledby': 'list-heading' } },
  onValueChange: (values) => values.map((value) => value.toUpperCase()),
};

// @ts-expect-error Native id belongs to the root slot.
export const nativeId: ListProps = { id: 'list' };

// @ts-expect-error Native styles belong to the root slot.
export const nativeStyle: ListProps = { style: { padding: 4 } };

// @ts-expect-error Native ref belongs to the root slot.
export const nativeRef: ListProps = { ref: createRef<HTMLUListElement>() };

// @ts-expect-error Native events belong to the root slot.
export const nativeEvent: ListProps = { onClick: () => undefined };

// @ts-expect-error Raw ARIA belongs to the root slot.
export const nativeAria: ListProps = { 'aria-label': 'List' };

// @ts-expect-error Selectable root callbacks must supply an accessible name.
export const unnamedCallback: ListProps = { selectionMode: 'single', slotProps: { root: () => ({ id: 'list' }) } };

// @ts-expect-error List root content is owned by children.
export const slotChildren: ListSlotProps = { root: { children: 'Wrong owner' } };

// @ts-expect-error List has no invented subheader part.
export const unknownSlot: ListSlots = { subheader: 'li' };

// @ts-expect-error The default root ref is a list, not a button.
export const wrongRef: ListSlotProps = { root: { ref: createRef<HTMLButtonElement>() } };

export const customizationClasses: ListClassKey[] = ['root', 'selectionSingle', 'controlStart', 'indicatorCheckmark'];
export const customizationTokens: ListTokenKey[] = ['gap', 'paddingBlock', 'innerCornerRadius'];
export const customTokenStyles: ListSlotProps = {
  root: {
    className: listClasses.root,
    style: { [listTokens.gap]: '12px', [listTokens.outerCornerRadius]: '20px', '--consumer-property': 2 },
  },
};

// @ts-expect-error Stable classes remain readonly.
listClasses.root = 'changed';

// @ts-expect-error Component tokens remain readonly.
listTokens.gap = '--changed';

// @ts-expect-error Browser focus is not mirrored as a List class.
export const focusedClass: ListClassKey = 'focused';

// @ts-expect-error List does not own the ListItem label skin.
export const labelToken: ListTokenKey = 'labelColor';

// @ts-expect-error Ordinary CSS properties still reject misspellings.
export const invalidOrdinaryStyle: ListSlotProps = { root: { style: { paddding: 2 } } };
