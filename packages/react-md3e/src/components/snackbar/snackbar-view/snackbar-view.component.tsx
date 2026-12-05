'use client';

import { createElement, useEffect, useId } from 'react';
import { Toast as BaseToast } from '@base-ui/react/toast';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { slotRender } from '../../../internal/slots/render-slot-element';
import { snackbarActionElement, snackbarContentProps } from '../snackbar-slots';
import { snackbarClasses } from '../snackbar.classes';
import { snackbarPortal, snackbarViewport, snackbarMessage } from '../snackbar.styles';
import type { SnackbarViewProps } from './snackbar-view.types';

export function SnackbarView({ ownerState, host, close, timer, dir, slots, slotProps }: SnackbarViewProps) {
  const { open, message, priority, anchorOrigin, notificationsLabel } = ownerState;
  const id = useId();
  const messageId = slotProps.message?.id ?? `${id}-message`;
  const { toasts, add, close: closeToast } = BaseToast.useToastManager();
  const Portal = slots?.portal;
  const Root = slots?.root;
  const Content = slots?.content;
  const Message = slots?.message;
  const verticalClass = anchorOrigin.vertical === 'top' ? snackbarClasses.anchorTop : snackbarClasses.anchorBottom;
  const horizontalClass = {
    left: snackbarClasses.anchorLeft,
    center: snackbarClasses.anchorCenter,
    right: snackbarClasses.anchorRight,
  }[anchorOrigin.horizontal];

  useEffect(() => {
    if (open) {
      add({ id, title: message, priority: priority === 'assertive' ? 'high' : 'low', timeout: 0 });
    } else {
      closeToast(id);
    }
  }, [open, id, message, priority, add, closeToast]);

  return (
    <BaseToast.Portal
      {...mergeSlotProps<'div'>({ className: `${snackbarPortal} ${snackbarClasses.portal}` }, slotProps.portal)}
      container={host}
      render={slotRender(Portal ? createElement(Portal) : undefined)}
      dir={dir}
    >
      <BaseToast.Viewport
        {...mergeSlotProps<'div'>(
          { className: `${snackbarViewport} ${snackbarClasses.root} ${verticalClass} ${horizontalClass}` },
          slotProps.root,
        )}
        render={slotRender(Root ? createElement(Root) : undefined)}
        role="region"
        tabIndex={-1}
        aria-live="polite"
        aria-atomic={false}
        aria-relevant="additions text"
        aria-label={notificationsLabel}
        data-vertical={anchorOrigin.vertical}
        data-horizontal={anchorOrigin.horizontal}
        dir={dir}
      >
        {toasts.map((toast) => (
          <BaseToast.Root
            {...snackbarContentProps(slotProps.content, dir, timer, close)}
            key={toast.id}
            toast={toast}
            swipeDirection={[]}
            tabIndex={0}
            aria-labelledby={messageId}
            render={slotRender(Content ? createElement(Content) : undefined)}
          >
            <BaseToast.Title
              {...mergeSlotProps<'h2'>(
                { className: `${snackbarMessage} ${snackbarClasses.message}` },
                slotProps.message,
              )}
              id={messageId}
              render={slotRender(Message ? createElement(Message) : undefined)}
            >
              {toast.title}
            </BaseToast.Title>
            {snackbarActionElement(ownerState, slots, slotProps, close)}
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}
