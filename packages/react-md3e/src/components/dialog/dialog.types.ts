import type { ReactNode, RefObject } from 'react';

import type { Breakpoint } from '../../theme/theme.types';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type DialogCloseReason = 'backdropClick' | 'escapeKeyDown';

export type DialogScroll = 'paper' | 'body';

export type DialogContainer = HTMLElement | null | (() => HTMLElement | null);

export type DialogFocusTarget = boolean | RefObject<HTMLElement | null>;

interface DialogElements {
  readonly root: 'div';
  readonly backdrop: 'div';
  readonly container: 'div';
  readonly paper: 'div';
}

export type DialogSlots = Slots<DialogElements>;
export type DialogOwnerState = Omit<
  DialogProps,
  'slots' | 'slotProps' | 'fullScreen' | 'fullWidth' | 'scroll' | 'keepMounted' | 'disableEscapeKeyDown' | 'role'
> & {
  readonly fullScreen: boolean;
  readonly fullWidth: boolean;
  readonly scroll: DialogScroll;
  readonly keepMounted: boolean;
  readonly disableEscapeKeyDown: boolean;
  readonly role: 'dialog' | 'alertdialog';
};
export type DialogSlotProps = SlotPropsMap<DialogElements, DialogOwnerState>;

export interface DialogProps {
  readonly children?: ReactNode;
  readonly open: boolean;
  readonly onClose?: (event: Event, reason: DialogCloseReason) => void;
  readonly fullScreen?: boolean;
  readonly fullWidth?: boolean;
  /** Omit for the MD3 560px cap; false removes the cap while keeping viewport gutters. */
  readonly maxWidth?: Breakpoint | false;
  readonly scroll?: DialogScroll;
  readonly keepMounted?: boolean;
  readonly disableEscapeKeyDown?: boolean;
  readonly container?: DialogContainer;
  readonly initialFocus?: DialogFocusTarget | undefined;
  readonly finalFocus?: DialogFocusTarget | undefined;
  /** MD3 basic dialogs default to alertdialog; full-screen tasks default to dialog. */
  readonly role?: 'dialog' | 'alertdialog' | undefined;
  /** MUI-compatible names for the actual portal, backdrop, positioning container and popup. */
  readonly slots?: DialogSlots;
  /** Native props or an owner-state callback for each actual DOM slot. */
  readonly slotProps?: DialogSlotProps;
}
