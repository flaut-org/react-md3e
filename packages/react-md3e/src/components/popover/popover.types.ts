import type { ReactElement, ReactNode, RefObject } from 'react';
import type { SlotProps, SlotPropsMap, SlotPropsValue, Slots } from '../../internal/slots/slots.types';

type Side = 'top' | 'bottom' | 'left' | 'right';
export type PopoverPlacement = Side | `${Side}-${'start' | 'end'}`;
export type PopoverCloseReason =
  'escapeKeyDown' | 'clickAway' | 'triggerClick' | 'focusOut' | 'closeButtonClick' | 'programmatic';
export type PopoverContainer = HTMLElement | null | (() => HTMLElement | null);
export type PopoverAnchor = Element | null | RefObject<Element | null> | (() => Element | null);
export type PopoverFocusTarget = boolean | RefObject<HTMLElement | null>;
type AccessibleName =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: string }
  | { readonly 'aria-label'?: string; readonly 'aria-labelledby': string };
interface TriggerProps {
  readonly id?: string;
  readonly disabled?: boolean;
}

interface PopoverOwnProps {
  readonly children?: ReactNode;
  /** A native button, or a component forwarding native button props and ref. */
  readonly trigger: ReactElement<TriggerProps>;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: Event) => void | boolean;
  readonly onClose?: (event: Event, reason: PopoverCloseReason) => void | boolean;
  readonly placement?: PopoverPlacement;
  readonly offset?: number;
  readonly collisionPadding?: number;
  /** Flip to the opposite side (default), or shift the full panel within the viewport. */
  readonly collisionStrategy?: 'flip' | 'shift';
  readonly positionMethod?: 'absolute' | 'fixed';
  readonly anchorEl?: PopoverAnchor | undefined;
  readonly container?: PopoverContainer | undefined;
  readonly initialFocus?: PopoverFocusTarget | undefined;
  readonly finalFocus?: PopoverFocusTarget | undefined;
  readonly disabled?: boolean;
  readonly modal?: boolean;
  readonly keepMounted?: boolean;
  readonly matchAnchorWidth?: boolean;
  readonly disablePadding?: boolean;
  readonly disableEscapeKeyDown?: boolean;
  readonly closeText?: string;
}

interface PopoverElements {
  readonly root: 'div';
  readonly backdrop: 'div';
  readonly positioner: 'div';
  readonly paper: 'div';
  readonly dismiss: 'button';
}

interface PopoverPropElements extends PopoverElements {
  readonly trigger: 'button';
}

/** The supplied trigger element is already the trigger replacement API. */
export type PopoverSlots = Slots<PopoverElements>;

/** Current accepted open state and resolved defaults; Base UI lifecycle details stay private. */
export type PopoverOwnerState = Omit<
  PopoverOwnProps,
  | 'open'
  | 'disabled'
  | 'modal'
  | 'keepMounted'
  | 'matchAnchorWidth'
  | 'disablePadding'
  | 'disableEscapeKeyDown'
  | 'placement'
  | 'offset'
  | 'collisionPadding'
  | 'collisionStrategy'
  | 'positionMethod'
  | 'closeText'
> & {
  readonly open: boolean;
  readonly disabled: boolean;
  readonly modal: boolean;
  readonly keepMounted: boolean;
  readonly matchAnchorWidth: boolean;
  readonly disablePadding: boolean;
  readonly disableEscapeKeyDown: boolean;
  readonly placement: PopoverPlacement;
  readonly offset: number;
  readonly collisionPadding: number;
  readonly collisionStrategy: 'flip' | 'shift';
  readonly positionMethod: 'absolute' | 'fixed';
  readonly closeText: string;
};

/** Popup dialog semantics stay component-owned; a nonempty accessible name is required. */
export type PopoverPaperSlotProps = Omit<SlotProps<'div'>, 'role' | 'aria-modal' | 'aria-label' | 'aria-labelledby'> &
  AccessibleName;

export type PopoverSlotProps = Omit<SlotPropsMap<PopoverPropElements, PopoverOwnerState>, 'paper'> & {
  readonly paper: SlotPropsValue<PopoverPaperSlotProps, PopoverOwnerState>;
};

export interface PopoverProps extends PopoverOwnProps {
  /** Existing portal, positioned wrapper, popup surface, opt-in backdrop and modal dismiss button. */
  readonly slots?: PopoverSlots;
  /** Native attributes/events/ref belong to the relevant slot. The paper needs an accessible name. */
  readonly slotProps: PopoverSlotProps;
}
