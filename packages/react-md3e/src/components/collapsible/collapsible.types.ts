import type { ComponentPropsWithRef, ReactElement, ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

interface CollapsibleElements {
  readonly root: 'div';
  readonly wrapper: 'div';
  readonly wrapperInner: 'div';
}

export interface CollapsibleOwnerState {
  readonly open: boolean;
  readonly disabled: boolean;
  readonly keepMounted: boolean;
}

export type CollapsibleSlots = Slots<CollapsibleElements>;
export type CollapsibleSlotProps = SlotPropsMap<
  CollapsibleElements & { readonly trigger: 'button' },
  CollapsibleOwnerState
>;

export interface CollapsibleProps {
  readonly children?: ReactNode;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: Event) => void | boolean;
  /** A button, non-native element, or component forwarding DOM props and its root ref. */
  readonly trigger?: ReactElement;
  readonly disabled?: boolean;
  readonly keepMounted?: boolean;
  /** Legacy panel decorations. New wrapper slot props take ordinary-attribute precedence. */
  readonly panelProps?: ComponentPropsWithRef<'div'>;
  readonly slots?: CollapsibleSlots;
  readonly slotProps?: CollapsibleSlotProps;
}
