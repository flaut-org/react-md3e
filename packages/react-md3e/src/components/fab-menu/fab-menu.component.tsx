'use client';

import { useState } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { FabButton } from '../fab-button/fab-button.component';
import { Menu } from '../menu/menu.component';
import { fabMenuClasses } from './fab-menu.classes';
import { fabMenuItems, indexFabMenuItems } from './fab-menu.helpers';
import { mergeFabMenuPopupProps, resolveFabMenuSlots } from './fab-menu-slots';
import { fabMenuRoot, fabMenuToggle, fabMenuIcons, fabMenuPopup } from './fab-menu.styles';
import type { FabMenuOwnerState, FabMenuProps } from './fab-menu.types';

const sizeClasses = {
  regular: fabMenuClasses.sizeRegular,
  medium: fabMenuClasses.sizeMedium,
  large: fabMenuClasses.sizeLarge,
} satisfies Record<FabMenuOwnerState['size'], string>;

const colorClasses = {
  primary: fabMenuClasses.colorPrimary,
  secondary: fabMenuClasses.colorSecondary,
  tertiary: fabMenuClasses.colorTertiary,
} satisfies Record<FabMenuOwnerState['color'], string>;

const itemCountClasses = [
  fabMenuClasses.itemCount2,
  fabMenuClasses.itemCount3,
  fabMenuClasses.itemCount4,
  fabMenuClasses.itemCount5,
  fabMenuClasses.itemCount6,
] as const;

export function FabMenu({
  children,
  icon,
  label,
  closeLabel = 'Close menu',
  color = 'primary',
  size = 'regular',
  lowered = false,
  disabled = false,
  fabProps,
  menuProps,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onClose,
  slots,
  slotProps,
}: FabMenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = (controlledOpen ?? uncontrolledOpen) && !disabled;
  const items = fabMenuItems(children);

  if (items.length < 2 || items.length > 6) {
    throw new RangeError('FabMenu requires two to six FabMenuItem actions.');
  }

  const ownerState: FabMenuOwnerState = {
    children,
    icon,
    label,
    closeLabel,
    color,
    size,
    lowered,
    disabled,
    open,
    itemCount: items.length,
  };
  const stateClasses = [
    sizeClasses[size],
    colorClasses[color],
    itemCountClasses[items.length - 2],
    open ? fabMenuClasses.open : fabMenuClasses.closed,
    lowered && fabMenuClasses.lowered,
    disabled && fabMenuClasses.disabled,
  ]
    .filter(Boolean)
    .join(' ');
  const selected = resolveFabMenuSlots(slots, slotProps, ownerState, menuProps);
  const { disableRipple: legacyDisableRipple, id: legacyFabId, ...legacyFabProps } = fabProps ?? {};
  const { disableRipple: selectedDisableRipple, id: selectedFabId, ...selectedFabProps } = selected.fab ?? {};
  const nativeFabProps = mergeSlotProps<'button'>(legacyFabProps, selectedFabProps);

  for (const name of [
    'type',
    'disabled',
    'aria-label',
    'aria-labelledby',
    'aria-controls',
    'aria-haspopup',
    'aria-expanded',
    'aria-pressed',
  ]) {
    Reflect.deleteProperty(nativeFabProps, name);
  }

  const fabRootProps = {
    ...nativeFabProps,
    'ref': mergeSlotRefs(legacyFabProps.ref, selectedFabProps.ref),
    'type': 'button' as const,
    'aria-label': open ? closeLabel : label,
    'aria-labelledby': undefined,
    'aria-pressed': undefined,
    'className': [fabMenuToggle, fabMenuClasses.fab, stateClasses, nativeFabProps.className].filter(Boolean).join(' '),
    'data-md3-fab-menu-toggle': '',
    'data-fab-menu-color': color,
    'data-popup-open': open ? '' : undefined,
  };
  const { slotProps: legacySlotProps, ...menuOptions } = menuProps ?? {};
  const ActionIcon = slots?.icon ?? 'span';
  const OpenIcon = slots?.openIcon ?? 'svg';
  const Icons = slots?.icons ?? 'span';
  const Root = slots?.root ?? 'div';
  const content = createSlotElement(
    Icons,
    {
      ...mergeSlotProps<'span'>({ className: `${fabMenuIcons} ${fabMenuClasses.icons}` }, selected.icons),
      ...(selected.icons?.tabIndex === undefined && Icons === 'span' ? {} : { tabIndex: -1 }),
    },
    createSlotElement(
      ActionIcon,
      {
        ...mergeSlotProps<'span'>({ className: fabMenuClasses.icon }, selected.icon),
        'data-fab-menu-icon': 'action',
        ...(selected.icon?.tabIndex === undefined && ActionIcon === 'span' ? {} : { tabIndex: -1 }),
      },
      icon,
    ),
    createSlotElement(
      OpenIcon,
      {
        ...mergeSlotProps<'svg'>({ className: fabMenuClasses.openIcon }, selected.openIcon),
        'data-fab-menu-icon': 'close',
        'viewBox': '0 0 24 24',
        'focusable': false,
        'aria-hidden': true,
        ...(selected.openIcon?.tabIndex === undefined && OpenIcon === 'svg' ? {} : { tabIndex: -1 }),
      },
      <path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z" />,
    ),
  );

  return createSlotElement(
    Root,
    {
      ...mergeSlotProps<'div'>({ className: `${fabMenuRoot} ${fabMenuClasses.root} ${stateClasses}` }, selected.root),
      'data-md3-fab-menu': '',
      'data-fab-size': size,
      'data-open': open,
    },
    <Menu
      modal={false}
      offset={8}
      collisionPadding={16}
      {...menuOptions}
      placement="top-end"
      disabled={disabled}
      open={open}
      {...(onClose && { onClose })}
      onOpenChange={(next, event) => {
        const prevented = event.defaultPrevented;
        const cancelled = onOpenChange?.(next, event) === false;

        if (cancelled || (!prevented && event.defaultPrevented)) {
          return false;
        }

        if (controlledOpen === undefined) {
          setUncontrolledOpen(next);
        }

        return true;
      }}
      slots={selected.menuSlots}
      slotProps={{
        ...selected.menuSlotProps,
        trigger: (state) => {
          const legacyTrigger = resolveSlotProps(legacySlotProps?.trigger, state);
          const triggerId = selectedFabId ?? legacyTrigger?.id ?? legacyFabId;

          return {
            ...legacyTrigger,
            ...(triggerId !== undefined ? { id: triggerId } : {}),
            ...(selected.root?.dir !== undefined && legacyTrigger?.dir === undefined ? { dir: selected.root.dir } : {}),
          };
        },
        paper: (state) => ({
          ...mergeFabMenuPopupProps(
            { 'className': `${fabMenuPopup} ${stateClasses}`, 'aria-label': label },
            resolveSlotProps(selected.menuSlotProps.paper, state),
          ),
          'data-md3-fab-menu-popup': '',
          'data-fab-menu-color': color,
          'data-item-count': items.length,
        }),
      }}
      trigger={
        <FabButton
          type="button"
          iconOnly
          size={size}
          color={`${color}Container`}
          lowered={lowered}
          disabled={disabled}
          disableRipple={selectedDisableRipple ?? legacyDisableRipple ?? false}
          rootComponent={slots?.fab}
          rootProps={fabRootProps}
        >
          {content}
        </FabButton>
      }
    >
      {indexFabMenuItems(items)}
    </Menu>,
  );
}

registerSlotComponent(FabMenu);
