'use client';

import { useContext, useMemo, useState } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { MenuContext } from '../contexts/menu.context';
import { menuItemBody } from '../../menu-item-content/menu-item-content.styles';
import { menuGroup, menuGroupLabel } from '../menu.styles';
import type { MenuRadioGroupOwnerState, MenuRadioGroupProps } from '../menu.types';
import { menuRadioGroupClasses } from './menu-radio-group.classes';

export function MenuRadioGroup({
  label,
  value,
  defaultValue,
  disabled = false,
  onChange,
  children,
  slots,
  slotProps,
}: MenuRadioGroupProps) {
  const parent = useContext(MenuContext);
  const context = useMemo(() => ({ ...parent, disabled: disabled || parent.disabled }), [parent, disabled]);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const ownerState: MenuRadioGroupOwnerState = {
    label,
    children,
    ...(defaultValue === undefined ? {} : { defaultValue }),
    ...(onChange === undefined ? {} : { onChange }),
    value: value ?? uncontrolledValue,
    disabled: context.disabled,
  };
  const rootProps = mergeSlotProps<'div'>(
    { className: `${menuRadioGroupClasses.root} ${menuGroup}` },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const labelProps = mergeSlotProps<'div'>(
    { className: `${menuRadioGroupClasses.label} ${menuGroupLabel}` },
    resolveSlotProps(slotProps?.label, ownerState),
  );

  return (
    <MenuContext.Provider value={context}>
      <BaseMenu.RadioGroup
        {...rootProps}
        value={value}
        defaultValue={defaultValue}
        disabled={context.disabled}
        role="group"
        aria-disabled={context.disabled || undefined}
        data-md3-menu-group=""
        onValueChange={(next: string, details) => {
          const prevented = details.event.defaultPrevented;

          if (onChange?.(details.event, next) === false || (!prevented && details.event.defaultPrevented)) {
            details.cancel();
          }

          if (!details.isCanceled) {
            setUncontrolledValue(next);
          }
        }}
        render={(primitiveProps) =>
          createSlotElement(slots?.root ?? 'div', {
            ...primitiveProps,
            'role': 'group',
            'aria-disabled': context.disabled || undefined,
            'aria-labelledby':
              rootProps['aria-labelledby'] ?? (rootProps['aria-label'] ? undefined : primitiveProps['aria-labelledby']),
            'data-md3-menu-group': '',
          })
        }
      >
        {label != null && (
          <BaseMenu.GroupLabel
            {...labelProps}
            aria-hidden="true"
            render={(primitiveProps) =>
              createSlotElement(slots?.label ?? 'div', { ...primitiveProps, 'aria-hidden': true })
            }
          >
            <span className={menuItemBody}>{label}</span>
          </BaseMenu.GroupLabel>
        )}
        {children}
      </BaseMenu.RadioGroup>
    </MenuContext.Provider>
  );
}

registerSlotComponent(MenuRadioGroup);
