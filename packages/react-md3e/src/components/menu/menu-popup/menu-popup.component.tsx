'use client';

import { createElement, useState } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { slotRender } from '../../../internal/slots/render-slot-element';
import { usePortalContainer } from '../../../internal/hooks/use-portal-container.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { MenuSurface } from '../../menu-surface/menu-surface.component';
import { menuSurface } from '../../menu-surface/menu-surface.styles';
import { menuClasses } from '../menu.classes';
import { menuBackdrop, menuPortal, menuPositioner, menuPopup } from '../menu.styles';
import type { MenuDensity, MenuPopupSlotProps, MenuPopupSlots, MenuProps, MenuSurfaceProps } from '../menu.types';

const densityClasses = {
  0: menuClasses.density0,
  [-1]: menuClasses.densityMinus1,
  [-2]: menuClasses.densityMinus2,
  [-3]: menuClasses.densityMinus3,
} satisfies Record<MenuDensity, string>;

interface MenuPopupProps extends MenuSurfaceProps {
  readonly onForwardTab?: (event: KeyboardEvent) => void;
  readonly onFocusExit?: (event: FocusEvent) => void;
  readonly rememberTab: (event: KeyboardEvent) => void;
  readonly open: boolean;
  readonly labelledBy: string;
  readonly side: 'top' | 'bottom' | 'left' | 'right' | 'inline-end';
  readonly align: 'start' | 'end' | 'center';
  readonly anchorEl?: MenuProps['anchorEl'];
  readonly nested?: boolean;
  readonly direction?: string | undefined;
  readonly slots?: MenuPopupSlots | undefined;
  readonly slotProps?: MenuPopupSlotProps | undefined;
}

export function MenuPopup({
  open,
  rememberTab,
  onFocusExit,
  onForwardTab,
  labelledBy,
  side,
  align,
  anchorEl,
  nested = false,
  container,
  keepMounted = true,
  offset = 4,
  collisionPadding = 8,
  positionMethod = 'fixed',
  variant = 'standard',
  density = 0,
  layout = 'standard',
  finalFocus,
  direction,
  slots,
  slotProps,
  children,
}: MenuPopupProps) {
  const { anchorRef, host, direction: inheritedDirection } = usePortalContainer(container, open, keepMounted);
  const Surface = slots?.list ?? slots?.paper;
  const combinedSurfaceProps = mergeSlotProps<'div'>(slotProps?.paper ?? {}, slotProps?.list);
  const surfaceRef = mergeSlotRefs(slotProps?.paper?.ref, slotProps?.list?.ref);
  const [keyboardNavigation, setKeyboardNavigation] = useState(false);
  const resolvedDirection =
    combinedSurfaceProps.dir ?? slotProps?.positioner?.dir ?? slotProps?.root?.dir ?? direction ?? inheritedDirection;
  const presentationClasses = [
    variant === 'vibrant' ? menuClasses.variantVibrant : menuClasses.variantStandard,
    layout === 'grouped' ? menuClasses.layoutGrouped : menuClasses.layoutStandard,
    densityClasses[density],
  ].join(' ');
  const rootProps = mergeSlotProps<'div'>(
    { className: `${menuPortal} ${menuClasses.root}`, dir: resolvedDirection },
    slotProps?.root,
  );
  const positionerProps = mergeSlotProps<'div'>(
    { className: `${menuPositioner} ${menuClasses.positioner} ${presentationClasses}` },
    slotProps?.positioner,
  );
  const surfaceProps = mergeSlotProps<'div'>(
    {
      onBlur: (event) => {
        const { currentTarget, relatedTarget, nativeEvent } = event;
        const portal = currentTarget.closest('[data-base-ui-portal]');

        if (
          !open ||
          !onFocusExit ||
          !(relatedTarget instanceof Element) ||
          event.defaultPrevented ||
          relatedTarget.id === labelledBy ||
          relatedTarget.hasAttribute('data-base-ui-focus-guard') ||
          portal?.contains(relatedTarget) ||
          relatedTarget.closest('[data-md3-menu]')
        ) {
          return;
        }

        // The portal handles its own focus guards. A direct focus transfer can bypass them.
        queueMicrotask(() => {
          if (currentTarget.hasAttribute('data-open') && currentTarget.ownerDocument.activeElement === relatedTarget) {
            onFocusExit(nativeEvent);
          }
        });
      },
      onKeyDown: (event) => {
        if (event.key === 'Tab' && !event.shiftKey && !event.defaultPrevented) {
          onForwardTab?.(event.nativeEvent);
        }
      },
      onKeyDownCapture: (event) => {
        rememberTab(event.nativeEvent);
        setKeyboardNavigation(true);
      },
      onPointerDownCapture: () => setKeyboardNavigation(false),
      onPointerMoveCapture: () => setKeyboardNavigation(false),
      className: [
        Surface ? menuSurface : undefined,
        menuPopup,
        menuClasses.paper,
        menuClasses.list,
        presentationClasses,
      ]
        .filter(Boolean)
        .join(' '),
    },
    combinedSurfaceProps,
  );
  const backdropProps = mergeSlotProps<'div'>(
    { className: `${menuBackdrop} ${menuClasses.backdrop}` },
    slotProps?.backdrop,
  );

  if (slots?.paper && slots.list && slots.paper !== slots.list) {
    throw new TypeError(
      'Menu paper and list share one element; supply one replacement or the same component for both.',
    );
  }

  return (
    <>
      <span hidden ref={anchorRef} />
      {host && (
        <BaseMenu.Portal
          {...rootProps}
          container={host}
          keepMounted={keepMounted}
          render={slotRender(slots?.root ? createElement(slots.root) : undefined)}
        >
          {(slots?.backdrop || slotProps?.backdrop) && (
            <BaseMenu.Backdrop
              {...backdropProps}
              aria-hidden="true"
              role="presentation"
              data-md3-menu-backdrop=""
              render={slotRender(slots?.backdrop ? createElement(slots.backdrop) : undefined)}
            />
          )}
          <BaseMenu.Positioner
            {...positionerProps}
            anchor={anchorEl}
            side={side}
            align={align}
            sideOffset={offset}
            collisionPadding={collisionPadding}
            positionMethod={positionMethod}
            data-md3-menu-layout={layout}
            render={slotRender(slots?.positioner ? createElement(slots.positioner) : undefined)}
          >
            <BaseMenu.Popup
              {...surfaceProps}
              ref={surfaceRef}
              render={slotRender(
                Surface ? createElement(Surface) : <MenuSurface variant={variant} density={density} layout={layout} />,
              )}
              finalFocus={finalFocus}
              dir={resolvedDirection}
              role="menu"
              tabIndex={-1}
              aria-labelledby={surfaceProps['aria-labelledby'] ?? (surfaceProps['aria-label'] ? undefined : labelledBy)}
              data-md3-menu=""
              data-md3-menu-keyboard={keyboardNavigation ? '' : undefined}
              data-nested={nested}
              data-md3-menu-surface=""
              data-variant={variant}
              data-density={density}
              data-layout={layout}
            >
              {children}
            </BaseMenu.Popup>
          </BaseMenu.Positioner>
        </BaseMenu.Portal>
      )}
    </>
  );
}
