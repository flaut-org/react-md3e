'use client';

import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { createElement, useId, useState } from 'react';
import type { ReactNode } from 'react';
import { usePortalContainer } from '../../../internal/hooks/use-portal-container.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { getSlotElementId, renderSlotElement, slotRender } from '../../../internal/slots/render-slot-element';
import { sheetCloseReason } from '../../sheet/sheet.helpers';
import { navigationPanelDirection } from '../navigation.helpers';
import type {
  NavigationClassNames,
  NavigationModalOptions,
  NavigationResolvedSlotProps,
  NavigationSlots,
} from '../navigation.types';
import { navigationAnatomyClasses } from '../navigation-anatomy.classes';
import { navigationPortal, navigationBackdrop, navigationViewport, navigationPopup } from './navigation-panel.styles';

type Props = NavigationModalOptions & {
  readonly 'kind': 'bar' | 'rail' | 'drawer';
  readonly 'children': ReactNode;
  readonly 'aria-label': string | undefined;
  readonly 'aria-labelledby': string | undefined;
  readonly 'dir': string | undefined;
  readonly 'classNames'?: NavigationClassNames | undefined;
  readonly 'slots'?: NavigationSlots | undefined;
  readonly 'slotProps'?: NavigationResolvedSlotProps | undefined;
};

const paperClasses = {
  bar: '',
  rail: navigationAnatomyClasses.railPaper,
  drawer: navigationAnatomyClasses.drawerPaper,
} as const;

/** Base UI owns modal focus, scroll locking, dismissal, swipe and exit retention. */
export function NavigationPanel({
  kind,
  children,
  dir,
  container,
  open,
  defaultOpen,
  trigger,
  onOpenChange,
  onOpenChangeComplete,
  onClose,
  keepMounted = false,
  disableEscapeKeyDown = false,
  disableSwipe = false,
  initialFocus,
  finalFocus,
  classNames,
  slots,
  slotProps,
  ...name
}: Props) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const { anchorRef, host, direction } = usePortalContainer(container, open ?? uncontrolledOpen, keepMounted);
  const generatedId = useId();
  const resolvedDirection = navigationPanelDirection(dir, slotProps, direction);
  const edge = resolvedDirection === 'rtl' ? 'right' : 'left';
  const triggerId = slotProps?.trigger?.id ?? getSlotElementId(trigger) ?? generatedId;

  return (
    <DirectionProvider direction={resolvedDirection === 'rtl' ? 'rtl' : 'ltr'}>
      <BaseDrawer.Root
        open={open}
        defaultOpen={defaultOpen}
        triggerId={trigger ? triggerId : undefined}
        swipeDirection={edge}
        onOpenChangeComplete={onOpenChangeComplete}
        onOpenChange={(next, details) => {
          const reason = sheetCloseReason(details.reason);
          const prevented = details.event.defaultPrevented;

          if (!next && ((disableEscapeKeyDown && reason === 'escapeKeyDown') || (disableSwipe && reason === 'swipe'))) {
            details.cancel();
          } else {
            const canceled = !next && onClose?.(details.event, reason) === false;

            if (canceled || (!prevented && details.event.defaultPrevented)) {
              details.cancel();
            } else if (
              onOpenChange?.(next, details.event) === false ||
              (!prevented && details.event.defaultPrevented)
            ) {
              details.cancel();
            }
          }

          if (!details.isCanceled && open === undefined) {
            setUncontrolledOpen(next);
          }
        }}
      >
        <span hidden ref={anchorRef} />
        {trigger && (
          <BaseDrawer.Trigger
            {...mergeSlotProps<'button'>({ className: classNames?.trigger }, slotProps?.trigger)}
            id={triggerId}
            disabled={slotProps?.trigger?.disabled ?? trigger.props.disabled}
            render={(primitiveProps) => renderSlotElement(trigger, primitiveProps)}
          />
        )}
        <BaseDrawer.Portal
          {...mergeSlotProps<'div'>(
            { className: `${navigationPortal} ${classNames?.portal ?? ''}` },
            slotProps?.portal,
          )}
          container={host}
          keepMounted={keepMounted}
          dir={resolvedDirection}
          render={slotRender(slots?.portal ? createElement(slots.portal) : undefined)}
        >
          <BaseDrawer.Backdrop
            {...mergeSlotProps<'div'>(
              { className: `${navigationBackdrop} ${classNames?.backdrop ?? ''}` },
              slotProps?.backdrop,
            )}
            data-md3-navigation-backdrop=""
            render={slotRender(slots?.backdrop ? createElement(slots.backdrop) : undefined)}
          />
          <BaseDrawer.Viewport
            {...mergeSlotProps<'div'>(
              { className: `${navigationViewport} ${classNames?.viewport ?? ''}` },
              slotProps?.viewport,
            )}
            data-edge={edge}
            render={slotRender(slots?.viewport ? createElement(slots.viewport) : undefined)}
          >
            <BaseDrawer.Popup
              {...mergeSlotProps<'div'>(
                { className: `${navigationPopup} ${paperClasses[kind]} ${classNames?.paper ?? ''}` },
                slotProps?.paper,
              )}
              {...name}
              role="dialog"
              aria-modal="true"
              initialFocus={initialFocus ?? true}
              finalFocus={finalFocus ?? true}
              dir={resolvedDirection}
              data-md3-navigation-popup={kind}
              data-edge={edge}
              data-base-ui-swipe-ignore={disableSwipe ? '' : undefined}
              render={slotRender(slots?.paper ? createElement(slots.paper) : undefined)}
            >
              <BaseDrawer.Content
                {...mergeSlotProps<'div'>(
                  { className: `${navigationAnatomyClasses.content} ${classNames?.content ?? ''}` },
                  slotProps?.content,
                )}
                data-md3-navigation-content=""
                render={slotRender(slots?.content ? createElement(slots.content) : undefined)}
              >
                {children}
              </BaseDrawer.Content>
            </BaseDrawer.Popup>
          </BaseDrawer.Viewport>
        </BaseDrawer.Portal>
      </BaseDrawer.Root>
    </DirectionProvider>
  );
}
