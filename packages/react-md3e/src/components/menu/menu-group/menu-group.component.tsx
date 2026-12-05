'use client';

import { Menu as BaseMenu } from '@base-ui/react/menu';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { menuItemBody } from '../../menu-item-content/menu-item-content.styles';
import { menuGroup, menuGroupLabel } from '../menu.styles';
import type { MenuGroupOwnerState, MenuGroupProps } from '../menu.types';
import { menuGroupClasses } from './menu-group.classes';

export function MenuGroup({ label, children, slots, slotProps }: MenuGroupProps) {
  const ownerState: MenuGroupOwnerState = { label, children };
  const rootProps = mergeSlotProps<'div'>(
    { className: `${menuGroupClasses.root} ${menuGroup}` },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const labelProps = mergeSlotProps<'div'>(
    { className: `${menuGroupClasses.label} ${menuGroupLabel}` },
    resolveSlotProps(slotProps?.label, ownerState),
  );

  return (
    <BaseMenu.Group
      {...rootProps}
      role="group"
      data-md3-menu-group=""
      render={(primitiveProps) =>
        createSlotElement(slots?.root ?? 'div', {
          ...primitiveProps,
          'role': 'group',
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
    </BaseMenu.Group>
  );
}

registerSlotComponent(MenuGroup);
