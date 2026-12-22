'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { createElement } from 'react';
import { slotRender } from '../../internal/slots/render-slot-element';
import { usePortalContainer } from '../../internal/hooks/use-portal-container.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { observeDialogContent } from './observe-dialog-content';
import { dialogPortal, dialogBackdrop, dialogViewport, dialogPopup } from './dialog.styles';
import { dialogClasses } from './dialog.classes';
import type { DialogOwnerState, DialogProps } from './dialog.types';

const maxWidthClasses = {
  xs: dialogClasses.maxWidthXs,
  sm: dialogClasses.maxWidthSm,
  md: dialogClasses.maxWidthMd,
  lg: dialogClasses.maxWidthLg,
  xl: dialogClasses.maxWidthXl,
} as const;

export function Dialog(inProps: DialogProps) {
  const {
    open,
    onClose,
    fullScreen = false,
    fullWidth = false,
    maxWidth,
    scroll = 'paper',
    keepMounted = false,
    disableEscapeKeyDown = false,
    container,
    initialFocus,
    finalFocus,
    role = fullScreen ? 'dialog' : 'alertdialog',
    children,
    slots,
    slotProps,
  } = inProps;
  const { anchorRef, host, direction } = usePortalContainer(container, open, keepMounted);
  const scrollMode = fullScreen ? 'paper' : scroll;
  const layoutClasses = [
    fullScreen && dialogClasses.fullScreen,
    scrollMode === 'body' ? dialogClasses.scrollBody : dialogClasses.scrollPaper,
  ];
  const ownerState: DialogOwnerState = {
    ...inProps,
    fullScreen,
    fullWidth,
    scroll,
    keepMounted,
    disableEscapeKeyDown,
    role,
  };
  const rootProps = mergeSlotProps<'div'>(
    { className: `${dialogPortal} ${dialogClasses.root}`, dir: direction },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const backdropProps = mergeSlotProps<'div'>(
    {
      className: `${dialogBackdrop} ${dialogClasses.backdrop}`,
      // Outside dismissal is requested on click. Do not blur the active field before the
      // controlled consumer decides whether to accept that request.
      onMouseDown: (event) => event.preventDefault(),
    },
    resolveSlotProps(slotProps?.backdrop, ownerState),
  );
  const containerProps = mergeSlotProps<'div'>(
    {
      className: [dialogViewport, dialogClasses.container, ...layoutClasses].filter(Boolean).join(' '),
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) {
          event.preventDefault();
        }
      },
    },
    resolveSlotProps(slotProps?.container, ownerState),
  );
  const paperSlotProps = resolveSlotProps(slotProps?.paper, ownerState);
  const paperProps = mergeSlotProps<'div'>(
    {
      className: [
        dialogPopup,
        dialogClasses.paper,
        ...layoutClasses,
        fullWidth && dialogClasses.fullWidth,
        maxWidth === false ? dialogClasses.maxWidthFalse : maxWidth && maxWidthClasses[maxWidth],
      ]
        .filter(Boolean)
        .join(' '),
      dir: containerProps.dir ?? rootProps.dir,
    },
    paperSlotProps,
  );

  const handleOpenChange = (nextOpen: boolean, details: BaseDialog.Root.ChangeEventDetails) => {
    if (!nextOpen) {
      if (details.reason === 'escape-key') {
        if (disableEscapeKeyDown) {
          details.cancel();
        } else {
          onClose?.(details.event, 'escapeKeyDown');
        }
      }

      if (details.reason === 'outside-press') {
        onClose?.(details.event, 'backdropClick');
      }
    }
  };

  return (
    <BaseDialog.Root open={open} onOpenChange={handleOpenChange}>
      <span hidden ref={anchorRef} data-md3-dialog-anchor="" />
      <BaseDialog.Portal
        {...rootProps}
        container={host}
        keepMounted={keepMounted}
        render={slotRender(slots?.root ? createElement(slots.root) : undefined)}
      >
        <BaseDialog.Backdrop
          {...backdropProps}
          forceRender
          data-md3-dialog-backdrop=""
          render={slotRender(slots?.backdrop ? createElement(slots.backdrop) : undefined)}
        />
        <BaseDialog.Viewport
          {...containerProps}
          data-full-screen={fullScreen}
          data-scroll={scrollMode}
          data-md3-dialog-viewport=""
          render={slotRender(slots?.container ? createElement(slots.container) : undefined)}
        >
          <BaseDialog.Popup
            {...paperProps}
            ref={mergeSlotRefs<HTMLDivElement>(
              paperProps.ref,
              scrollMode === 'paper' ? observeDialogContent : undefined,
            )}
            role={role}
            aria-modal="true"
            initialFocus={initialFocus}
            finalFocus={finalFocus}
            data-md3-dialog=""
            data-full-screen={fullScreen}
            data-full-width={fullWidth}
            data-max-width={maxWidth}
            data-scroll={scrollMode}
            render={slotRender(slots?.paper ? createElement(slots.paper) : undefined)}
          >
            {children}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
