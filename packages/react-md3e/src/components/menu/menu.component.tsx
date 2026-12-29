'use client';

import { useId, useMemo, useState } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useInheritedDirection } from '../../internal/hooks/use-inherited-direction.hook';
import { useMenuTabExit } from '../../internal/hooks/use-menu-tab-exit.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { getSlotElementId, renderSlotElement, resolveSlotElement } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { MenuContext } from './contexts/menu.context';
import { MenuPopup } from './menu-popup/menu-popup.component';
import { menuClasses } from './menu.classes';
import { menuTrigger } from './menu.styles';
import type { MenuOwnerState, MenuProps } from './menu.types';

export function Menu(inProps: MenuProps) {
  const { slots, slotProps, ...ownProps } = inProps;
  const {
    trigger: triggerElement,
    open,
    defaultOpen,
    onOpenChange,
    onClose,
    disabled = false,
    loopFocus = true,
    modal = true,
    variant = 'standard',
    density = 0,
    layout = 'standard',
    placement = 'bottom-start',
    offset = 4,
    collisionPadding = 8,
    positionMethod = 'fixed',
    keepMounted = true,
    anchorEl,
    ...surfaceProps
  } = ownProps;
  const trigger = resolveSlotElement(triggerElement);
  const id = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isDisabled = disabled || Boolean(trigger.props.disabled);
  const ownerState: MenuOwnerState = {
    ...ownProps,
    trigger,
    open: open ?? uncontrolledOpen,
    disabled: isDisabled,
    loopFocus,
    modal,
    variant,
    density,
    layout,
    placement,
    offset,
    collisionPadding,
    positionMethod,
    keepMounted,
  };
  const triggerProps = mergeSlotProps<'button'>(
    { className: [menuTrigger, menuClasses.trigger, isDisabled && menuClasses.disabled].filter(Boolean).join(' ') },
    resolveSlotProps(slotProps?.trigger, ownerState),
  );
  const popupSlotProps = {
    root: resolveSlotProps(slotProps?.root, ownerState),
    backdrop: resolveSlotProps(slotProps?.backdrop, ownerState),
    positioner: resolveSlotProps(slotProps?.positioner, ownerState),
    paper: resolveSlotProps(slotProps?.paper, ownerState),
    list: resolveSlotProps(slotProps?.list, ownerState),
  };
  const triggerId = triggerProps.id ?? getSlotElementId(trigger) ?? id;
  const { anchorRef, direction } = useInheritedDirection(
    popupSlotProps.list?.dir ??
      popupSlotProps.paper?.dir ??
      popupSlotProps.positioner?.dir ??
      popupSlotProps.root?.dir ??
      triggerProps.dir,
  );
  const [side, align = 'center'] = placement.split('-');
  const { actionsRef, closeOnTab, changeMenuOpen, rememberTab } = useMenuTabExit({
    disabled: isDisabled,
    onOpenChange,
    onClose,
  });
  const context = useMemo(
    () => ({ variant, density, disabled: isDisabled, closeOnTab }),
    [variant, density, isDisabled, closeOnTab],
  );

  if (typeof trigger.type === 'string' && trigger.type !== 'button') {
    throw new TypeError('Menu trigger must be a native button or a component rendering one.');
  }

  return (
    <DirectionProvider direction={direction === 'rtl' ? 'rtl' : 'ltr'}>
      <MenuContext.Provider value={context}>
        <BaseMenu.Root
          actionsRef={actionsRef}
          open={open}
          defaultOpen={defaultOpen}
          triggerId={triggerId}
          defaultTriggerId={triggerId}
          modal={modal}
          disabled={isDisabled}
          loopFocus={loopFocus}
          onOpenChange={(next, details) => {
            changeMenuOpen(next, details);

            if (!details.isCanceled) {
              setUncontrolledOpen(next);
            }
          }}
        >
          <span hidden ref={anchorRef} />
          <BaseMenu.Trigger
            {...triggerProps}
            id={triggerId}
            disabled={isDisabled}
            aria-haspopup="menu"
            aria-expanded={ownerState.open}
            render={(primitiveProps) => renderSlotElement(trigger, primitiveProps)}
          />
          <MenuPopup
            rememberTab={rememberTab}
            onFocusExit={closeOnTab}
            {...surfaceProps}
            open={ownerState.open}
            direction={direction}
            variant={variant}
            density={density}
            layout={layout}
            offset={offset}
            collisionPadding={collisionPadding}
            positionMethod={positionMethod}
            keepMounted={keepMounted}
            slots={slots}
            slotProps={popupSlotProps}
            labelledBy={triggerId}
            anchorEl={anchorEl}
            side={side as 'top' | 'bottom' | 'left' | 'right'}
            align={align as 'start' | 'end' | 'center'}
          />
        </BaseMenu.Root>
      </MenuContext.Provider>
    </DirectionProvider>
  );
}
