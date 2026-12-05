import type { ReactElement, ReactNode, RefObject } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

export type SheetCloseReason =
  'escapeKeyDown' | 'backdropClick' | 'closeButtonClick' | 'swipe' | 'focusOut' | 'programmatic';
export type SheetVariant = 'modal' | 'standard';
export type SheetContainer = HTMLElement | null | (() => HTMLElement | null);
export type SheetFocusTarget = boolean | RefObject<HTMLElement | null>;
export type SheetEdge = 'bottom' | 'left' | 'right';

interface SheetTriggerProps {
  readonly id?: string;
  readonly disabled?: boolean;
}

export interface SheetOwnProps {
  readonly children?: ReactNode;
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly trigger?: ReactElement<SheetTriggerProps> | undefined;
  readonly onOpenChange?: ((open: boolean, event: Event) => void | boolean) | undefined;
  readonly onClose?: ((event: Event, reason: SheetCloseReason) => void | boolean) | undefined;
  readonly onOpenChangeComplete?: ((open: boolean) => void) | undefined;
  readonly variant?: SheetVariant | undefined;
  readonly header?: ReactNode;
  readonly actions?: ReactNode;
  readonly keepMounted?: boolean | undefined;
  readonly disableEscapeKeyDown?: boolean | undefined;
  readonly disableSwipe?: boolean | undefined;
  readonly showCloseButton?: boolean | undefined;
  readonly closeText?: string | undefined;
  readonly container?: SheetContainer | undefined;
  readonly initialFocus?: SheetFocusTarget | undefined;
  readonly finalFocus?: SheetFocusTarget | undefined;
}

export interface SheetOwnerState {
  readonly open: boolean;
  readonly variant: SheetVariant;
  readonly edge: SheetEdge;
  readonly keepMounted: boolean;
  readonly disableEscapeKeyDown: boolean;
  readonly disableSwipe: boolean;
  readonly showCloseButton: boolean;
  readonly showDragHandle: boolean;
  readonly closeText: string;
  readonly header?: ReactNode;
  readonly actions?: ReactNode;
  readonly children?: ReactNode;
}

export interface SheetElements {
  readonly root: 'div';
  readonly docked: 'div';
  readonly portal: 'div';
  readonly backdrop: 'div';
  readonly viewport: 'div';
  readonly paper: 'div';
  readonly dragHandle: 'div';
  readonly dragHandleIndicator: 'span';
  readonly header: 'div';
  readonly headerContent: 'div';
  readonly closeButton: 'button';
  readonly closeIcon: 'svg';
  readonly content: 'div';
  readonly actions: 'div';
}

interface SheetPropElements extends SheetElements {
  readonly trigger: 'button';
}

/** Private passive handoff: public owners supply semantic and extracted class strings. */
export type SheetClassNames = Readonly<Record<keyof SheetPropElements | SheetVariant, string>> &
  Readonly<Partial<Record<'left' | 'right', string>>>;

type SheetName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };

export type SheetSlots = Slots<SheetElements>;
export type SheetPaperSlotProps = Omit<SlotProps<'div'>, 'role' | 'aria-modal' | 'aria-label' | 'aria-labelledby'> &
  SheetName;
export type SheetSlotProps<OwnerState = SheetOwnerState> = Omit<
  SlotPropsMap<SheetPropElements, OwnerState>,
  'paper'
> & {
  readonly paper: SlotPropsValue<SheetPaperSlotProps, OwnerState>;
};

export type SheetProps = SheetOwnProps & {
  readonly slots?: SheetSlots;
  readonly slotProps: SheetSlotProps;
};

export type SheetResolvedSlotProps = {
  readonly [Name in keyof SheetPropElements]: SlotProps<SheetPropElements[Name]> | undefined;
} & { readonly paper: SheetPaperSlotProps };

export type SheetInternalProps = SheetProps & {
  readonly edge: SheetEdge;
  readonly classNames?: SheetClassNames | undefined;
  readonly logicalAnchor?: 'start' | 'end';
  readonly showDragHandle?: boolean;
  /** Private inherited direction handoff; resolved native direction has precedence. */
  readonly dir?: string | undefined;
};
