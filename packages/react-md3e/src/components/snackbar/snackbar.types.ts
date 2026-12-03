import type { ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type SnackbarCloseReason = 'timeout' | 'escapeKeyDown' | 'closeButtonClick';

interface SnackbarSlotElements {
  readonly portal: 'div';
  readonly root: 'div';
  readonly content: 'div';
  readonly message: 'h2';
  readonly action: 'div';
  readonly closeButton: 'button';
  readonly closeIcon: 'svg';
}

/** Current accepted visibility and normalized configuration, without Base UI implementation state. */
export interface SnackbarOwnerState {
  readonly message: ReactNode;
  readonly action: ReactNode;
  readonly open: boolean;
  readonly autoHideDuration: number | null;
  readonly disableWindowBlurListener: boolean;
  readonly priority: 'polite' | 'assertive';
  readonly anchorOrigin: { readonly vertical: 'top' | 'bottom'; readonly horizontal: 'left' | 'center' | 'right' };
  readonly showCloseButton: boolean;
  readonly closeText: string;
  readonly notificationsLabel: string;
}

export type SnackbarSlots = Slots<SnackbarSlotElements>;
export type SnackbarSlotProps = SlotPropsMap<SnackbarSlotElements, SnackbarOwnerState>;

/** Private resolved representation shared with the view; callbacks are evaluated by Snackbar. */
export type SnackbarResolvedSlotProps = {
  readonly [Name in keyof SnackbarSlotElements]: SlotProps<SnackbarSlotElements[Name]> | undefined;
};

export interface SnackbarProps {
  readonly message: ReactNode;
  readonly action?: ReactNode;
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean, event: Event | null) => void | boolean) | undefined;
  readonly onClose?: ((event: Event | null, reason: SnackbarCloseReason) => void | boolean) | undefined;
  readonly autoHideDuration?: number | null;
  readonly disableWindowBlurListener?: boolean;
  readonly priority?: 'polite' | 'assertive';
  readonly anchorOrigin?: { readonly vertical: 'top' | 'bottom'; readonly horizontal: 'left' | 'center' | 'right' };
  readonly showCloseButton?: boolean;
  readonly closeText?: string;
  readonly notificationsLabel?: string;
  readonly container?: HTMLElement | null | (() => HTMLElement | null);
  readonly slots?: SnackbarSlots;
  readonly slotProps?: SnackbarSlotProps;
}
