'use client';

import { createElement, useId, useState } from 'react';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { usePortalContainer } from '../../internal/hooks/use-portal-container.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import {
  createSlotElement,
  getSlotElementId,
  renderSlotElement,
  slotRender,
} from '../../internal/slots/render-slot-element';
import { resolveSheetLayout, resolveSheetSlotProps, sheetCloseReason, sheetRootSlot } from './sheet.helpers';
import { SheetPanel } from './sheet-panel/sheet-panel.component';
import { sheetPortal, sheetBackdrop, sheetViewport, sheetInline } from './sheet.styles';
import type { SheetInternalProps, SheetOwnerState } from './sheet.types';

/** Shared interaction owner for both public sheet components. */
export function Sheet({
  edge: initialEdge,
  logicalAnchor,
  variant = 'modal',
  open,
  defaultOpen,
  trigger,
  onOpenChange,
  onClose,
  onOpenChangeComplete,
  keepMounted = false,
  disableEscapeKeyDown = false,
  disableSwipe = false,
  showCloseButton = true,
  showDragHandle = false,
  closeText = 'Close sheet',
  header,
  actions,
  children,
  initialFocus,
  finalFocus,
  container,
  dir,
  slots,
  slotProps,
  classNames,
}: SheetInternalProps) {
  const generatedId = useId();
  const [inlineHost, setInlineHost] = useState<HTMLDivElement | null>(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const modal = variant === 'modal';
  const variantClassName = classNames?.[variant] ?? '';
  const initialOwnerState: SheetOwnerState = {
    open: open ?? uncontrolledOpen,
    variant,
    edge: initialEdge,
    keepMounted,
    disableEscapeKeyDown,
    disableSwipe,
    showCloseButton,
    showDragHandle,
    closeText,
    header,
    actions,
    children,
  };
  const { anchorRef, host, direction } = usePortalContainer(container, initialOwnerState.open, keepMounted);
  const resolved = resolveSheetSlotProps(slotProps, initialOwnerState);
  const Root = sheetRootSlot(slots, modal);
  const {
    rootNativeProps,
    portalNativeProps,
    direction: resolvedDirection,
    ownerState,
  } = resolveSheetLayout(resolved, initialOwnerState, { logicalAnchor, dir, inheritedDirection: direction });
  const { edge } = ownerState;
  const edgeClassName = edge === 'bottom' ? '' : (classNames?.[edge] ?? '');
  const triggerId = resolved.trigger?.id ?? getSlotElementId(trigger) ?? generatedId;
  const panel = (
    <SheetPanel
      ownerState={ownerState}
      slots={slots}
      slotProps={resolved}
      direction={resolvedDirection}
      initialFocus={initialFocus}
      finalFocus={finalFocus}
      classNames={classNames}
    />
  );
  const content = modal ? (
    <BaseDrawer.Portal
      {...mergeSlotProps<'div'>(
        {
          className: `${sheetPortal} ${classNames?.root ?? ''} ${classNames?.portal ?? ''} ${variantClassName}`,
        },
        portalNativeProps,
      )}
      container={host}
      keepMounted={keepMounted}
      dir={resolvedDirection}
      render={slotRender(Root ? createElement(Root) : undefined)}
    >
      <BaseDrawer.Backdrop
        {...mergeSlotProps<'div'>({ className: `${sheetBackdrop} ${classNames?.backdrop ?? ''}` }, resolved.backdrop)}
        data-md3-sheet-backdrop=""
        render={slotRender(slots?.backdrop ? createElement(slots.backdrop) : undefined)}
      />
      <BaseDrawer.Viewport
        {...mergeSlotProps<'div'>(
          { className: `${sheetViewport} ${classNames?.viewport ?? ''} ${variantClassName} ${edgeClassName}` },
          resolved.viewport,
        )}
        data-edge={edge}
        render={slotRender(slots?.viewport ? createElement(slots.viewport) : undefined)}
      >
        {panel}
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  ) : (
    createSlotElement(
      Root ?? 'div',
      {
        ...mergeSlotProps<'div'>(
          { className: `${sheetInline} ${classNames?.root ?? ''} ${classNames?.docked ?? ''} ${variantClassName}` },
          rootNativeProps,
        ),
        ref: mergeSlotRefs(setInlineHost, rootNativeProps.ref),
      },
      inlineHost && (
        <BaseDrawer.Portal
          {...mergeSlotProps<'div'>(
            { className: `${sheetInline} ${classNames?.portal ?? ''} ${variantClassName}` },
            portalNativeProps,
          )}
          container={inlineHost}
          keepMounted={keepMounted}
          render={slotRender(slots?.portal ? createElement(slots.portal) : undefined)}
        >
          <BaseDrawer.Viewport
            {...mergeSlotProps<'div'>(
              { className: `${sheetInline} ${classNames?.viewport ?? ''} ${variantClassName} ${edgeClassName}` },
              resolved.viewport,
            )}
            render={slotRender(slots?.viewport ? createElement(slots.viewport) : undefined)}
          >
            {panel}
          </BaseDrawer.Viewport>
        </BaseDrawer.Portal>
      ),
    )
  );

  return (
    <DirectionProvider direction={resolvedDirection === 'rtl' ? 'rtl' : 'ltr'}>
      <BaseDrawer.Root
        open={open}
        defaultOpen={defaultOpen}
        modal={modal}
        triggerId={trigger ? triggerId : undefined}
        disablePointerDismissal={!modal}
        swipeDirection={edge === 'bottom' ? 'down' : edge}
        onOpenChangeComplete={onOpenChangeComplete}
        onOpenChange={(next, details) => {
          const reason = sheetCloseReason(details.reason);
          const prevented = details.event.defaultPrevented;

          if (!next && ((disableEscapeKeyDown && reason === 'escapeKeyDown') || (disableSwipe && reason === 'swipe'))) {
            details.cancel();
          } else {
            const cancelled = !next && onClose?.(details.event, reason) === false;

            if (cancelled || (!prevented && details.event.defaultPrevented)) {
              details.cancel();
            } else if (
              onOpenChange?.(next, details.event) === false ||
              (!prevented && details.event.defaultPrevented)
            ) {
              details.cancel();
            }
          }

          if (!details.isCanceled) {
            setUncontrolledOpen(next);
          }
        }}
      >
        <span hidden ref={anchorRef} />
        {trigger && (
          <BaseDrawer.Trigger
            {...mergeSlotProps<'button'>({ className: classNames?.trigger }, resolved.trigger)}
            id={triggerId}
            disabled={resolved.trigger?.disabled ?? trigger.props.disabled}
            render={(primitiveProps) => renderSlotElement(trigger, primitiveProps)}
          />
        )}
        {edge === 'bottom' ? (
          <BaseDrawer.VirtualKeyboardProvider>{content}</BaseDrawer.VirtualKeyboardProvider>
        ) : (
          content
        )}
      </BaseDrawer.Root>
    </DirectionProvider>
  );
}
