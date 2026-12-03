import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Chip } from '../chip.component';
import type { ChipProps, ChipSlotProps } from '../chip.types';

function Root(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

function Action(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

export const slotProps: ChipSlotProps = {
  root: (state) => ({
    'className': 'root-slot',
    'style': { maxWidth: 180 },
    'dir': 'rtl',
    'ref': createRef<HTMLDivElement>(),
    'data-owner-kind': state.kind,
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
  action: (state) => ({
    'ref': createRef<HTMLButtonElement>(),
    'aria-label': state.selected ? 'Remove filter' : 'Apply filter',
    'onClick': (event) => event.currentTarget.focus(),
  }),
  label: { ref: createRef<HTMLSpanElement>(), title: 'Complete label' },
  icon: { ref: createRef<HTMLSpanElement>() },
  avatar: { ref: createRef<HTMLSpanElement>() },
  selectedIcon: { ref: createRef<HTMLSpanElement>() },
  trailingIcon: { ref: createRef<HTMLSpanElement>() },
  deleteButton: (state) => ({
    'ref': createRef<HTMLButtonElement>(),
    'data-owner-removable': state.removable,
    'onClick': (event) => event.preventDefault(),
  }),
  deleteIcon: { ref: createRef<HTMLSpanElement>() },
};

export const filter = (
  <Chip
    kind="filter"
    label="Nonstop"
    defaultSelected
    onSelectedChange={(_event, selected) => selected}
    onDelete={(event) => event.preventDefault()}
    slots={{ root: Root, action: Action, label: 'strong', icon: 'span', deleteButton: Action, deleteIcon: 'span' }}
    slotProps={slotProps}
  />
);

export const passive = <Chip kind="input" label="Alex" readOnly avatar="AM" slots={{ avatar: 'span' }} />;
export const action = (
  <Chip kind="assist" label="Save" type="submit" name="intent" value="save" form="booking" slots={{ action: Action }} />
);

// @ts-expect-error Native root props belong in slotProps.root.
export const rootClass: ChipProps = { kind: 'assist', label: 'Save', className: 'root' };
// @ts-expect-error Native refs belong in slotProps.root.
export const rootRef: ChipProps = { kind: 'input', label: 'Alex', ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native primary events belong in slotProps.action.
export const primaryClick: ChipProps = { kind: 'assist', label: 'Save', onClick: () => {} };
// @ts-expect-error Native keyboard events belong in the relevant slot.
export const rootKey: ChipProps = { kind: 'input', label: 'Alex', onKeyDown: () => {} };
// @ts-expect-error The component owns label content.
export const labelChildren: ChipSlotProps = { label: { children: 'Replacement' } };
// @ts-expect-error Native refs retain the default slot element type.
export const wrongActionRef: ChipSlotProps = { action: { ref: createRef<HTMLDivElement>() } };
