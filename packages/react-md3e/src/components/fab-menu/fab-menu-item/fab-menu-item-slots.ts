import type { FunctionComponent } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import type { SlotPropsValue } from '../../../internal/slots/slots.types';
import type {
  MenuItemOwnerState,
  MenuItemRootSlotProps,
  MenuItemSlotProps,
  MenuItemSlots,
} from '../../menu/menu.types';
import type {
  FabMenuItemOwnerState,
  FabMenuItemProps,
  FabMenuItemSlotProps,
  FabMenuItemSlots,
} from '../fab-menu.types';
import { fabMenuItem } from '../fab-menu.styles';

type OwnProps = Omit<FabMenuItemProps, 'slots' | 'slotProps'>;
type RootProps = FunctionComponent<MenuItemRootSlotProps>;

export function fabMenuItemSlots({ fab, ...slots }: FabMenuItemSlots): MenuItemSlots {
  if (fab !== undefined && slots.root !== undefined && fab !== slots.root) {
    throw new TypeError('FabMenuItem root and fab slots share one action and cannot use different replacements.');
  }

  const root = slots.root ?? fab;

  return root === undefined ? slots : { ...slots, root };
}

function mergeRootProps(fab: MenuItemRootSlotProps | undefined, root: MenuItemRootSlotProps | undefined) {
  const merged = mergeSlotProps<RootProps>(mergeSlotProps<RootProps>({ className: fabMenuItem }, fab), root);
  const ref = mergeSlotRefs(fab?.ref, root?.ref);

  return {
    ...merged,
    ...(ref ? { ref } : {}),
    'data-md3-fab-menu-item': '',
  };
}

/** Keep static server configuration static; dynamic callbacks receive Menu's effective state. */
export function fabMenuItemSlotProps(own: OwnProps, slotProps: FabMenuItemSlotProps): MenuItemSlotProps {
  const states = new WeakMap<MenuItemOwnerState, FabMenuItemOwnerState>();
  const stateFor = (state: MenuItemOwnerState) => {
    const existing = states.get(state);

    if (existing) {
      return existing;
    }

    const current: FabMenuItemOwnerState = {
      ...own,
      disabled: state.disabled,
      disableRipple: state.disableRipple,
    };

    states.set(state, current);

    return current;
  };
  const adaptSpan = (value: FabMenuItemSlotProps['content']): MenuItemSlotProps['content'] =>
    typeof value === 'function' ? (state) => value(stateFor(state)) : value;
  let root: SlotPropsValue<MenuItemRootSlotProps, MenuItemOwnerState>;

  if (typeof slotProps.root === 'function' || typeof slotProps.fab === 'function') {
    root = (state) => {
      const current = stateFor(state);

      return mergeRootProps(resolveSlotProps(slotProps.fab, current), resolveSlotProps(slotProps.root, current));
    };
  } else {
    root = mergeRootProps(slotProps.fab, slotProps.root);
  }

  const content = adaptSpan(slotProps.content);
  const leadingIcon = adaptSpan(slotProps.leadingIcon);
  const label = adaptSpan(slotProps.label);

  return {
    root,
    ...(content !== undefined ? { content } : {}),
    ...(leadingIcon !== undefined ? { leadingIcon } : {}),
    ...(label !== undefined ? { label } : {}),
  };
}
