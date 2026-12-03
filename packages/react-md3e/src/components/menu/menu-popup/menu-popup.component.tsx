'use client';

import { createElement } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { slotRender } from '../../../internal/slots/render-slot-element';
import { usePortalContainer } from '../../../internal/hooks/use-portal-container.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { MenuSurface } from '../../menu-surface/menu-surface.component';
import { menuSurface } from '../../menu-surface/menu-surface.styles';
import { menuPortal, menuPositioner, menuPopup } from '../menu.styles';
import type { MenuPopupSlotProps, MenuPopupSlots, MenuProps, MenuSurfaceProps } from '../menu.types';

interface MenuPopupProps extends MenuSurfaceProps {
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
  const { anchorRef, host, direction: inheritedDirection } = usePortalContainer(container);
  const Surface = slots?.list ?? slots?.paper;
  const combinedSurfaceProps = mergeSlotProps<'div'>(slotProps?.paper ?? {}, slotProps?.list);
  const surfaceRef = mergeSlotRefs(slotProps?.paper?.ref, slotProps?.list?.ref);
  const resolvedDirection =
    combinedSurfaceProps.dir ?? slotProps?.positioner?.dir ?? slotProps?.root?.dir ?? direction ?? inheritedDirection;
  const rootProps = mergeSlotProps<'div'>({ className: menuPortal, dir: resolvedDirection }, slotProps?.root);
  const positionerProps = mergeSlotProps<'div'>({ className: menuPositioner }, slotProps?.positioner);
  const surfaceProps = mergeSlotProps<'div'>(
    { className: [Surface ? menuSurface : undefined, menuPopup].filter(Boolean).join(' ') },
    combinedSurfaceProps,
  );
  const backdropProps = mergeSlotProps<'div'>(
    { style: { position: 'fixed', inset: 0, pointerEvents: 'none' } },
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
