'use client';

import { createElement, useContext, useId, useRef, useState } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useMenuTabExit } from '../../../internal/hooks/use-menu-tab-exit.hook';
import { useRipple } from '../../../internal/hooks/use-ripple.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent, slotRender } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { MenuContext } from '../contexts/menu.context';
import { menuItemPresentation } from '../menu-item-control/menu-item-presentation';
import { MenuPopup } from '../menu-popup/menu-popup.component';
import { menuTextValue } from '../menu.helpers';
import { menuArrow } from '../menu.styles';
import type { MenuSubmenuOwnerState, MenuSubmenuProps } from '../menu.types';
import { nativeSubmenuTriggerProps } from './menu-submenu.helpers';
import { menuSubmenuClasses as classes } from './menu-submenu.classes';
import { menuSubmenuTrigger } from './menu-submenu.styles';
import { SubmenuContextProvider } from './submenu-context-provider/submenu-context-provider.component';

export function MenuSubmenu(inProps: MenuSubmenuProps) {
  const { slots, slotProps, ...ownProps } = inProps;
  const {
    label,
    leading,
    textValue,
    open,
    defaultOpen,
    onOpenChange,
    onClose,
    disabled = false,
    loopFocus = true,
    variant,
    density,
    layout = 'standard',
    offset = 4,
    collisionPadding = 8,
    positionMethod = 'fixed',
    keepMounted = true,
    ...popupProps
  } = ownProps;
  const parent = useContext(MenuContext);
  const id = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const canceledOpenEvents = useRef<WeakSet<Event> | null>(null);
  const effectiveVariant = variant ?? parent.variant;
  const effectiveDensity = density ?? parent.density;
  const isDisabled = disabled || parent.disabled;
  const { actionsRef, closeOnTab, changeMenuOpen, rememberTab, approveForwardTab } = useMenuTabExit(
    { disabled: isDisabled, onOpenChange, onClose },
    parent.closeOnTab,
  );
  const ownerState: MenuSubmenuOwnerState = {
    ...ownProps,
    variant: effectiveVariant,
    density: effectiveDensity,
    disabled: isDisabled,
    open: open ?? uncontrolledOpen,
    loopFocus,
    layout,
    offset,
    collisionPadding,
    positionMethod,
    keepMounted,
  };
  const { ref: rippleRef, handlers } = useRipple(isDisabled);
  const triggerSlotProps = resolveSlotProps(slotProps?.trigger, ownerState);
  const arrowProps = resolveSlotProps(slotProps?.arrow, ownerState);
  const arrow = createSlotElement(
    slots?.arrow ?? 'svg',
    {
      ...mergeSlotProps<'svg'>({ className: `${menuArrow} ${classes.arrow}` }, arrowProps),
      'data-md3-menu-arrow': '',
      'viewBox': '0 0 20 20',
      'aria-hidden': true,
      'focusable': false,
      'tabIndex': arrowProps?.tabIndex === undefined ? undefined : -1,
    },
    <path d="m7 5 5 5-5 5Z" />,
  );
  const presentation = menuItemPresentation({
    ownerState,
    children: label,
    leading,
    trailing: arrow,
    slots: {
      ...(slots?.content ? { content: slots.content } : {}),
      ...(slots?.leadingIcon ? { leadingIcon: slots.leadingIcon } : {}),
      ...(slots?.label ? { label: slots.label } : {}),
      ...(slots?.trailing ? { trailing: slots.trailing } : {}),
    },
    slotProps: {
      root: {
        'aria-label': triggerSlotProps?.['aria-label'],
        'aria-labelledby': triggerSlotProps?.['aria-labelledby'],
        'aria-describedby': triggerSlotProps?.['aria-describedby'],
      },
      ...(slotProps?.content ? { content: slotProps.content } : {}),
      ...(slotProps?.leadingIcon ? { leadingIcon: slotProps.leadingIcon } : {}),
      ...(slotProps?.label ? { label: slotProps.label } : {}),
      ...(slotProps?.trailing ? { trailing: slotProps.trailing } : {}),
    },
    generatedLabelId: `${id}-label`,
    generatedDescriptionId: `${id}-description`,
    rippleRef,
    classNames: classes,
  });
  const triggerId = triggerSlotProps?.id ?? id;
  const triggerProps = mergeSlotProps<'div'>(
    { ...handlers, className: `${menuSubmenuTrigger} ${classes.trigger}` },
    nativeSubmenuTriggerProps(triggerSlotProps),
  );
  const backdropSlotProps = resolveSlotProps(slotProps?.backdrop, ownerState);
  const popupSlotProps = {
    root: mergeSlotProps<'div'>({ className: classes.root }, resolveSlotProps(slotProps?.root, ownerState)),
    backdrop:
      slots?.backdrop || backdropSlotProps
        ? mergeSlotProps<'div'>({ className: classes.backdrop }, backdropSlotProps)
        : undefined,
    positioner: mergeSlotProps<'div'>(
      { className: classes.positioner },
      resolveSlotProps(slotProps?.positioner, ownerState),
    ),
    paper: mergeSlotProps<'div'>({ className: classes.paper }, resolveSlotProps(slotProps?.paper, ownerState)),
    list: mergeSlotProps<'div'>({ className: classes.list }, resolveSlotProps(slotProps?.list, ownerState)),
  };
  const direction =
    popupSlotProps.list?.dir ??
    popupSlotProps.paper?.dir ??
    popupSlotProps.positioner?.dir ??
    popupSlotProps.root?.dir ??
    triggerProps.dir;
  const submenu = (
    <BaseMenu.SubmenuRoot
      actionsRef={actionsRef}
      open={open}
      defaultOpen={defaultOpen}
      disabled={isDisabled}
      loopFocus={loopFocus}
      onOpenChange={(next, details) => {
        if (next && canceledOpenEvents.current?.has(details.event)) {
          details.cancel();

          return;
        }

        changeMenuOpen(next, details);

        if (!details.isCanceled) {
          setUncontrolledOpen(next);
        } else if (next) {
          canceledOpenEvents.current ??= new WeakSet();
          canceledOpenEvents.current.add(details.event);
        }
      }}
    >
      <BaseMenu.SubmenuTrigger
        {...triggerProps}
        className={(state) => `${triggerProps.className}${state.disabled ? ` ${classes.disabled}` : ''}`}
        {...presentation.ariaProps}
        id={triggerId}
        dir={direction}
        disabled={isDisabled}
        label={menuTextValue(label, textValue)}
        nativeButton={slots?.trigger === 'button'}
        data-md3-menu-item=""
        data-md3-menu-submenu-trigger=""
        render={slotRender(slots?.trigger ? createElement(slots.trigger) : undefined)}
      >
        {presentation.content()}
      </BaseMenu.SubmenuTrigger>
      <SubmenuContextProvider
        variant={effectiveVariant}
        density={effectiveDensity}
        disabled={isDisabled}
        closeOnTab={closeOnTab}
      >
        <MenuPopup
          rememberTab={rememberTab}
          onForwardTab={approveForwardTab}
          {...popupProps}
          open={ownerState.open}
          direction={direction}
          variant={effectiveVariant}
          density={effectiveDensity}
          layout={layout}
          offset={offset}
          collisionPadding={collisionPadding}
          positionMethod={positionMethod}
          keepMounted={keepMounted}
          slots={slots}
          slotProps={popupSlotProps}
          labelledBy={triggerId}
          side="inline-end"
          align="start"
          nested
        />
      </SubmenuContextProvider>
    </BaseMenu.SubmenuRoot>
  );

  if (direction === 'ltr' || direction === 'rtl') {
    return <DirectionProvider direction={direction}>{submenu}</DirectionProvider>;
  }

  return submenu;
}

registerSlotComponent(MenuSubmenu, 'paper');
