import type {
  SnackbarCloseReason,
  SnackbarOwnerState,
  SnackbarResolvedSlotProps,
  SnackbarSlots,
} from '../snackbar.types';

export interface SnackbarViewProps {
  readonly ownerState: SnackbarOwnerState;
  readonly slots: SnackbarSlots | undefined;
  readonly slotProps: SnackbarResolvedSlotProps;
  readonly host: HTMLElement | null;
  readonly dir: string | undefined;
  readonly close: (event: Event | null, reason: SnackbarCloseReason) => void;
  readonly timer: { pause: (reason: string) => void; resume: (reason: string) => void };
}
