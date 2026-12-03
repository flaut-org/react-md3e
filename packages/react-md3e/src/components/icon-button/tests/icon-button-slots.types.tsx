import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { IconButton } from '../icon-button.component';
import type {
  IconButtonOwnerState,
  IconButtonProps,
  IconButtonRootSlotProps,
  IconButtonSlotProps,
  IconButtonSlots,
} from '../icon-button.types';

function Root(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

export const slots: IconButtonSlots = { root: Root };
export const namedRoot: IconButtonRootSlotProps = {
  'aria-label': 'Save',
  'className': 'save',
  'ref': createRef<HTMLButtonElement>(),
  'onClick': (event) => event.currentTarget.focus(),
  'data-testid': 'save',
  'type': 'submit',
};
export const slotProps: IconButtonSlotProps = {
  root: (state) => ({
    'aria-label': state.selected ? 'Remove favorite' : 'Add favorite',
    'data-owner-variant': state.variant,
    'data-owner-size': state.size,
    'data-owner-shape': state.shape,
    'data-owner-width': state.width,
    'data-owner-selected': state.selected,
    'data-owner-disabled': state.disabled,
    'data-owner-ripple': state.disableRipple,
    'ref': createRef<HTMLButtonElement>(),
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
};
export const customRoot = (
  <IconButton slots={slots} slotProps={slotProps} variant="tonal" selected>
    ★
  </IconButton>
);
export const labelledCallback = (
  <IconButton slotProps={{ root: () => ({ 'aria-labelledby': 'action-label' }) }}>★</IconButton>
);
export const ownerState: IconButtonOwnerState = {
  variant: 'standard',
  size: 'extraSmall',
  shape: 'square',
  width: 'wide',
  selected: undefined,
  disabled: false,
  disableRipple: false,
};

// @ts-expect-error A root with an accessible name is required.
export const missingName = <IconButton slotProps={{ root: { title: 'Save' } }}>★</IconButton>;
// @ts-expect-error Callback roots must also return an accessible name.
export const unnamedCallback = <IconButton slotProps={{ root: () => ({ title: 'Save' }) }}>★</IconButton>;
// @ts-expect-error The root slot cannot be omitted.
export const missingRoot = <IconButton slotProps={{}}>★</IconButton>;
export const loadingSlot = (
  // @ts-expect-error Loading is not an implemented IconButton feature or slot.
  <IconButton slots={{ loadingIndicator: 'span' }} slotProps={{ root: namedRoot }}>
    ★
  </IconButton>
);
// @ts-expect-error Root native props do not allow a link destination.
export const nativeLink = <IconButton slotProps={{ root: { 'aria-label': 'Home', 'href': '/' } }}>★</IconButton>;
export const slotChildren = (
  // @ts-expect-error The icon content remains owned by IconButton.
  <IconButton slotProps={{ root: { 'aria-label': 'Save', 'children': 'Other' } }}>★</IconButton>
);
export const topLevelNative = (
  // @ts-expect-error Native props belong to root, never the component top level.
  <IconButton id="save" slotProps={{ root: namedRoot }}>
    ★
  </IconButton>
);
export const topLevelRef = (
  // @ts-expect-error Native refs belong to the interactive root.
  <IconButton ref={createRef<HTMLButtonElement>()} slotProps={{ root: namedRoot }}>
    ★
  </IconButton>
);
export const topLevelStyle = (
  // @ts-expect-error Native classes/styles belong to root.
  <IconButton className="save" style={{ color: 'red' }} slotProps={{ root: namedRoot }}>
    ★
  </IconButton>
);
export const topLevelHandler = (
  // @ts-expect-error Native event handlers belong to root.
  <IconButton onClick={() => {}} slotProps={{ root: namedRoot }}>
    ★
  </IconButton>
);
export const topLevelType = (
  // @ts-expect-error Native form type belongs to root.
  <IconButton type="submit" slotProps={{ root: namedRoot }}>
    ★
  </IconButton>
);
export const topLevelAria: IconButtonProps = {
  'children': '★',
  'slotProps': { root: namedRoot },
  // @ts-expect-error Accessible names belong to the native root.
  'aria-label': 'Save',
};
export const wrongState: IconButtonSlotProps = {
  // @ts-expect-error Owner state contains MD3 appearances.
  root: (state: { variant: 'contained' }) => ({ 'aria-label': state.variant }),
};
