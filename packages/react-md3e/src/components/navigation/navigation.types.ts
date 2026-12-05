import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';
import type { SheetProps } from '../sheet/sheet.types';

export type NavigationValue = string | number;

export interface NavigationSelectionProps {
  readonly value?: NavigationValue | null | undefined;
  readonly defaultValue?: NavigationValue | null | undefined;
  /** Return false or newly prevent the event to cancel selection and link navigation. */
  readonly onChange?: ((event: Event, value: NavigationValue) => void | boolean) | undefined;
}

export type NavigationName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };

/** Native navigation semantics are owned by the family, even with a replacement root. */
export type NavigationRootSlotProps = Omit<SlotProps<'nav'>, 'role' | 'aria-label' | 'aria-labelledby'> &
  NavigationName;

export interface NavigationElements {
  readonly root: 'nav';
  readonly header: 'div';
  readonly items: 'div';
  readonly footer: 'div';
  readonly portal: 'div';
  readonly backdrop: 'div';
  readonly viewport: 'div';
  readonly paper: 'div';
  readonly content: 'div';
}

interface NavigationPropElements extends NavigationElements {
  readonly trigger: 'button';
}

/** Plain native class bridge supplied by each passive family owner, never a public API. */
export type NavigationClassNames = Readonly<Partial<Record<keyof NavigationPropElements, string>>>;

/** The modal dialog inherits its required accessible name from the actual navigation landmark. */
export type NavigationPaperSlotProps = Omit<SlotProps<'div'>, 'role' | 'aria-modal' | 'aria-label' | 'aria-labelledby'>;

export type NavigationSlots = Slots<NavigationElements>;
export type NavigationSlotProps<OwnerState> = Omit<
  SlotPropsMap<NavigationPropElements, OwnerState>,
  'root' | 'paper'
> & {
  readonly root: SlotPropsValue<NavigationRootSlotProps, OwnerState>;
  readonly paper?: SlotPropsValue<NavigationPaperSlotProps, OwnerState>;
};
/** The public family component resolves its own owner-state callbacks before the shared layout. */
export type NavigationResolvedSlotProps = {
  readonly [Name in keyof NavigationPropElements]?: SlotProps<NavigationPropElements[Name]> | undefined;
};

export type NavigationModalOptions = Pick<
  SheetProps,
  | 'open'
  | 'defaultOpen'
  | 'trigger'
  | 'onOpenChange'
  | 'onOpenChangeComplete'
  | 'onClose'
  | 'keepMounted'
  | 'disableEscapeKeyDown'
  | 'disableSwipe'
  | 'container'
  | 'initialFocus'
  | 'finalFocus'
>;

export interface NavigationLayoutProps {
  readonly header?: ReactNode;
  readonly footer?: ReactNode;
}

export type NavigationInternalProps = NavigationSelectionProps &
  NavigationLayoutProps &
  NavigationModalOptions & {
    readonly children?: ReactNode;
    readonly kind: 'bar' | 'rail' | 'drawer';
    readonly modal?: boolean;
    readonly classNames?: NavigationClassNames | undefined;
    readonly slots?: NavigationSlots | undefined;
    readonly slotProps: NavigationResolvedSlotProps;
  };
