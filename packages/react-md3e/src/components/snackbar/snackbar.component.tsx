'use client';

import { useState } from 'react';
import { Toast as BaseToast } from '@base-ui/react/toast';
import { usePortalContainer } from '../../internal/hooks/use-portal-container.hook';
import { useSnackbarTimer } from '../../internal/hooks/use-snackbar-timer.hook';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSnackbarSlotProps } from './snackbar-slots';
import { SnackbarView } from './snackbar-view/snackbar-view.component';
import type { SnackbarProps, SnackbarCloseReason, SnackbarOwnerState } from './snackbar.types';

export function Snackbar({
  open,
  defaultOpen = false,
  onOpenChange,
  onClose,
  autoHideDuration = null,
  disableWindowBlurListener = false,
  message,
  action,
  priority = 'polite',
  anchorOrigin = { vertical: 'bottom', horizontal: 'center' },
  showCloseButton = false,
  closeText = 'Close notification',
  notificationsLabel = 'Notifications',
  container,
  slots,
  slotProps,
}: SnackbarProps) {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const shown = open ?? localOpen;
  const { anchorRef, host, direction } = usePortalContainer(container, shown);
  const close = (event: Event | null, reason: SnackbarCloseReason) => {
    const prevented = event?.defaultPrevented ?? false;
    const cancelled = onClose?.(event, reason) === false;

    if (!cancelled && (prevented || !event?.defaultPrevented)) {
      const changeCancelled = onOpenChange?.(false, event) === false;

      if (!changeCancelled && (prevented || !event?.defaultPrevented) && open === undefined) {
        setLocalOpen(false);
      }
    }
  };
  const timer = useSnackbarTimer(shown, autoHideDuration, disableWindowBlurListener, () => close(null, 'timeout'));
  const ownerState: SnackbarOwnerState = {
    message,
    action,
    open: shown,
    autoHideDuration,
    disableWindowBlurListener,
    priority,
    anchorOrigin,
    showCloseButton,
    closeText,
    notificationsLabel,
  };
  const resolvedSlotProps = resolveSnackbarSlotProps(slotProps, ownerState);
  const dir =
    resolvedSlotProps.content?.dir ?? resolvedSlotProps.root?.dir ?? resolvedSlotProps.portal?.dir ?? direction;

  if (autoHideDuration !== null && (!Number.isFinite(autoHideDuration) || autoHideDuration < 0)) {
    throw new TypeError('autoHideDuration must be null or a non-negative duration.');
  }

  return (
    <BaseToast.Provider timeout={0} limit={1}>
      <span hidden ref={anchorRef} />
      <SnackbarView
        ownerState={ownerState}
        host={host}
        dir={dir}
        close={close}
        timer={timer}
        slots={slots}
        slotProps={resolvedSlotProps}
      />
    </BaseToast.Provider>
  );
}

registerSlotComponent(Snackbar, 'content');
