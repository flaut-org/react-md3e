import type { ComponentPropsWithRef, DOMAttributes, ReactNode, Ref } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../../internal/slots/slots.types';
import type { ListItemContentProps } from '../../list-item-content/list-item-content.types';

interface ListItemElements {
  readonly root: 'li';
  readonly actionRow: 'div';
  readonly leadingAction: 'span';
  readonly secondaryAction: 'span';
  readonly leading: 'span';
  readonly content: 'span';
  readonly primary: 'span';
  readonly secondary: 'span';
  readonly overline: 'span';
  readonly trailing: 'span';
  readonly selectionIndicator: 'span';
  readonly expansionIndicator: 'span';
  readonly expansionPanel: 'div';
  readonly expansionContent: 'div';
  readonly ripple: 'span';
}

export interface ListItemOwnerState {
  readonly kind: 'static' | 'selectable' | 'action' | 'expandable';
  readonly value: string | undefined;
  readonly lines: 1 | 2 | 3;
  readonly divider: boolean;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly disableRipple: boolean;
  readonly selected: boolean;
  readonly expanded: boolean;
}

export type ListItemSlots = Slots<ListItemElements & { readonly action: 'button' }>;

/** The default primary control is a button; a link action retains its native anchor attributes. */
export type ListItemActionSlotProps = (
  | Omit<SlotProps<'button'>, keyof DOMAttributes<HTMLElement> | 'ref'>
  | Omit<SlotProps<'a'>, keyof DOMAttributes<HTMLElement> | 'ref'>
) &
  Omit<DOMAttributes<HTMLButtonElement | HTMLAnchorElement>, 'children' | 'dangerouslySetInnerHTML'> & {
    readonly ref?: Ref<HTMLButtonElement | HTMLAnchorElement> | undefined;
  };

export type ListItemSlotProps = SlotPropsMap<ListItemElements, ListItemOwnerState> & {
  readonly action?: SlotPropsValue<ListItemActionSlotProps, ListItemOwnerState>;
};

interface ItemOwnProps extends ListItemContentProps {
  readonly divider?: boolean;
  readonly slots?: ListItemSlots;
  readonly slotProps?: ListItemSlotProps;
}

export type StaticListItemProps = ItemOwnProps & {
  readonly value?: never;
  readonly disabled?: never;
  readonly readOnly?: never;
  readonly disableRipple?: never;
  readonly textValue?: never;
  readonly action?: never;
  readonly expansion?: never;
  readonly leadingAction?: never;
  readonly trailingAction?: never;
};

export type SelectableListItemProps = ItemOwnProps & {
  readonly value: string;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly disableRipple?: boolean;
  /** Plain label for typeahead when primary/children contains custom markup. */
  readonly textValue?: string;
  readonly action?: never;
  readonly expansion?: never;
  readonly leadingAction?: never;
  readonly trailingAction?: never;
};

type ActionOwnedProps = 'children' | 'disabled' | 'aria-pressed' | 'aria-selected' | 'aria-expanded' | 'aria-controls';

/** Native attributes belong to the primary action, while ListItem's ref and DOM props belong to li. */
export type ListItemActionProps =
  | (Omit<ComponentPropsWithRef<'button'>, ActionOwnedProps | 'value' | 'defaultValue'> & { readonly href?: never })
  | (Omit<ComponentPropsWithRef<'a'>, ActionOwnedProps | 'href'> & { readonly href: string });

export interface ListItemExpansionProps {
  readonly content: ReactNode;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: Event) => void | boolean;
  readonly keepMounted?: boolean;
  readonly panelProps?: ComponentPropsWithRef<'div'>;
}

type ActionItemProps = ItemOwnProps & {
  readonly value?: never;
  readonly readOnly?: never;
  readonly textValue?: never;
  readonly disabled?: boolean;
  readonly disableRipple?: boolean;
  /** Independent controls; decorative visuals continue to use leading/trailing. */
  readonly leadingAction?: ReactNode;
  readonly trailingAction?: ReactNode;
};

export type ActionListItemProps = ActionItemProps & {
  readonly action: ListItemActionProps;
  readonly expansion?: never;
};

export type ExpandableListItemProps = ActionItemProps & {
  readonly action?: never;
  readonly expansion: ListItemExpansionProps;
};

export type ListItemProps =
  StaticListItemProps | SelectableListItemProps | ActionListItemProps | ExpandableListItemProps;
