import type { ElementType, ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type {
  TypographyAlign,
  TypographyColor,
  TypographyOwnerState,
  TypographyVariant,
} from '../typography/typography.types';

export type LinkUnderline = 'always' | 'hover' | 'none';

interface LinkElements<C extends ElementType> {
  readonly root: C;
}

export interface LinkOwnerState extends TypographyOwnerState {
  readonly underline: LinkUnderline;
}

export type LinkSlots<C extends ElementType = 'a'> = Slots<LinkElements<C>>;
export type LinkSlotProps<C extends ElementType = 'a'> = SlotPropsMap<LinkElements<C>, LinkOwnerState>;

interface LinkOwnProps<C extends ElementType> {
  /** Native anchor by default; independent of the visual typography variant. */
  readonly component?: C | undefined;
  readonly underline?: LinkUnderline;
  readonly variant?: TypographyVariant;
  readonly emphasized?: boolean;
  readonly color?: TypographyColor;
  readonly align?: TypographyAlign;
  readonly noWrap?: boolean;
  readonly children?: ReactNode;
  /** A replacement forwarding native props, children and ref. Takes precedence over component. */
  readonly slots?: LinkSlots<C>;
}

type LinkRootProps<C extends ElementType> =
  Record<never, never> extends SlotProps<C>
    ? { readonly slotProps?: LinkSlotProps<C> }
    : { readonly slotProps: Required<LinkSlotProps<C>> };

/** Native href, target, rel, events and ref belong to slotProps.root. */
export type LinkProps<C extends ElementType = 'a'> = LinkOwnProps<C> & LinkRootProps<C>;
