'use client';

import { createElement, useId, useState } from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { usePortalContainer } from '../../internal/hooks/use-portal-container.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { getSlotElementId, renderSlotElement, slotRender } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { getPopoverPlacement, getPopoverCloseReason } from './popover.helpers';
import { popoverPortal, popoverPositioner, popoverPopup, popoverBackdrop, popoverDismiss } from './popover.styles';
import { popoverClasses } from './popover.classes';
import type { PopoverOwnerState, PopoverProps } from './popover.types';

export function Popover(inProps: PopoverProps) {
  const { slots, slotProps, ...ownProps } = inProps;
  const {
    trigger,
    open,
    defaultOpen,
    onOpenChange,
    onClose,
    placement = 'bottom-start',
    offset = 8,
    collisionPadding = 8,
    collisionStrategy = 'flip',
    positionMethod = 'fixed',
    anchorEl,
    container,
    initialFocus,
    finalFocus,
    disabled = false,
    modal = false,
    keepMounted = false,
    matchAnchorWidth = false,
    disablePadding = false,
    disableEscapeKeyDown = false,
    closeText = 'Close popover',
    children,
  } = ownProps;
  const generatedId = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isDisabled = disabled || Boolean(trigger.props.disabled);
  const ownerState: PopoverOwnerState = {
    ...ownProps,
    open: open ?? uncontrolledOpen,
    disabled: isDisabled,
    modal,
    keepMounted,
    matchAnchorWidth,
    disablePadding,
    disableEscapeKeyDown,
    placement,
    offset,
    collisionPadding,
    collisionStrategy,
    positionMethod,
    closeText,
  };
  const triggerProps = resolveSlotProps(slotProps.trigger, ownerState);
  const rootSlotProps = resolveSlotProps(slotProps.root, ownerState);
  const backdropSlotProps = resolveSlotProps(slotProps.backdrop, ownerState);
  const positionerSlotProps = resolveSlotProps(slotProps.positioner, ownerState);
  const paperSlotProps = resolveSlotProps(slotProps.paper, ownerState);
  const dismissSlotProps = resolveSlotProps(slotProps.dismiss, ownerState);
  const triggerId = triggerProps?.id ?? getSlotElementId(trigger) ?? generatedId;
  const { anchorRef, host, direction } = usePortalContainer(container, ownerState.open, keepMounted);
  const { side, align } = getPopoverPlacement(placement);
  const resolvedDirection =
    paperSlotProps?.dir ?? positionerSlotProps?.dir ?? rootSlotProps?.dir ?? triggerProps?.dir ?? direction;
  const rootProps = mergeSlotProps<'div'>(
    { className: `${popoverPortal} ${popoverClasses.root}`, dir: resolvedDirection },
    rootSlotProps,
  );
  const backdropProps = mergeSlotProps<'div'>(
    { className: `${popoverBackdrop} ${popoverClasses.backdrop}` },
    backdropSlotProps,
  );
  const positionerProps = mergeSlotProps<'div'>(
    { className: `${popoverPositioner} ${popoverClasses.positioner}` },
    positionerSlotProps,
  );
  const paperProps = mergeSlotProps<'div'>(
    {
      className: [
        popoverPopup,
        popoverClasses.paper,
        matchAnchorWidth && popoverClasses.matchAnchorWidth,
        disablePadding && popoverClasses.noPadding,
      ]
        .filter(Boolean)
        .join(' '),
      dir: resolvedDirection,
    },
    paperSlotProps,
  );
  const dismissProps = mergeSlotProps<'button'>(
    { className: `${popoverDismiss} ${popoverClasses.dismiss}` },
    dismissSlotProps,
  );
  const handleOpenChange = (next: boolean, details: BasePopover.Root.ChangeEventDetails) => {
    const wasPrevented = details.event.defaultPrevented;

    if ((!next && disableEscapeKeyDown && details.reason === 'escape-key') || (next && isDisabled)) {
      details.cancel();
    } else {
      const closeCancelled = !next && onClose?.(details.event, getPopoverCloseReason(details.reason)) === false;

      if (closeCancelled || (!wasPrevented && details.event.defaultPrevented)) {
        details.cancel();
      } else {
        const changeCancelled = onOpenChange?.(next, details.event) === false;

        if (changeCancelled || (!wasPrevented && details.event.defaultPrevented)) {
          details.cancel();
        }
      }
    }

    if (!details.isCanceled) {
      setUncontrolledOpen(next);
    }
  };

  if (!paperProps['aria-label']?.trim() && !paperProps['aria-labelledby']?.trim()) {
    throw new TypeError('Popover requires a non-empty aria-label or aria-labelledby in slotProps.paper.');
  }

  if (typeof trigger.type === 'string' && trigger.type !== 'button') {
    throw new TypeError('Popover trigger must be a native button or a component rendering one.');
  }

  return (
    <DirectionProvider direction={resolvedDirection === 'rtl' ? 'rtl' : 'ltr'}>
      <BasePopover.Root
        open={open}
        defaultOpen={defaultOpen}
        triggerId={triggerId}
        onOpenChange={handleOpenChange}
        modal={modal}
      >
        <span hidden ref={anchorRef} />
        <BasePopover.Trigger
          {...triggerProps}
          id={triggerId}
          disabled={isDisabled}
          render={(primitiveProps) => renderSlotElement(trigger, primitiveProps)}
        />
        <BasePopover.Portal
          {...rootProps}
          container={host}
          keepMounted={keepMounted}
          render={slotRender(slots?.root ? createElement(slots.root) : undefined)}
        >
          {(slots?.backdrop || slotProps.backdrop) && (
            <BasePopover.Backdrop
              {...backdropProps}
              role="presentation"
              aria-hidden="true"
              data-md3-popover-backdrop=""
              render={slotRender(slots?.backdrop ? createElement(slots.backdrop) : undefined)}
            />
          )}
          <BasePopover.Positioner
            {...positionerProps}
            anchor={anchorEl}
            side={side}
            align={align}
            sideOffset={offset}
            collisionPadding={collisionPadding}
            {...(collisionStrategy === 'shift'
              ? {
                  collisionAvoidance: {
                    side: 'shift' as const,
                    align: 'shift' as const,
                    fallbackAxisSide: 'none' as const,
                  },
                }
              : {})}
            positionMethod={positionMethod}
            render={slotRender(slots?.positioner ? createElement(slots.positioner) : undefined)}
          >
            <BasePopover.Popup
              {...paperProps}
              role="dialog"
              aria-modal={modal || undefined}
              initialFocus={initialFocus}
              finalFocus={finalFocus}
              data-md3-popover=""
              data-match-anchor-width={matchAnchorWidth}
              data-disable-padding={disablePadding}
              render={slotRender(slots?.paper ? createElement(slots.paper) : undefined)}
            >
              {children}
              {modal && (
                <BasePopover.Close
                  {...dismissProps}
                  render={slotRender(slots?.dismiss ? createElement(slots.dismiss) : undefined)}
                >
                  {closeText}
                </BasePopover.Close>
              )}
            </BasePopover.Popup>
          </BasePopover.Positioner>
        </BasePopover.Portal>
      </BasePopover.Root>
    </DirectionProvider>
  );
}
