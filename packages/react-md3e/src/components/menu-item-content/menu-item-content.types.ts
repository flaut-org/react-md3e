import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export interface MenuItemContentProps {
  readonly children?: ReactNode;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  readonly supportingText?: ReactNode;
}

interface MenuItemContentElements {
  readonly leadingIcon: 'span';
  readonly label: 'span';
  readonly supportingText: 'span';
  readonly trailing: 'span';
}

/** Resolved static slots shared by the menu adapters; no public component API is inherited. */
export interface MenuItemContentAdapterProps extends MenuItemContentProps {
  readonly checked?: boolean;
  readonly labelId?: string | undefined;
  readonly descriptionId?: string | undefined;
  readonly slots?: Slots<MenuItemContentElements> | undefined;
  readonly slotProps?: SlotPropsMap<MenuItemContentElements> | undefined;
  readonly classNames?:
    | {
        readonly textLayout?: string | undefined;
        readonly primary?: string | undefined;
        readonly secondary?: string | undefined;
        readonly trailingContainer?: string | undefined;
      }
    | undefined;
}
