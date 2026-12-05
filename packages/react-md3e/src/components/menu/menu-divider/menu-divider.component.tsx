'use client';

import { Menu as BaseMenu } from '@base-ui/react/menu';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { menuDivider } from '../menu.styles';
import type { MenuDividerOwnerState, MenuDividerProps } from '../menu.types';
import { menuDividerClasses } from './menu-divider.classes';

export function MenuDivider({ slots, slotProps }: MenuDividerProps) {
  const ownerState: MenuDividerOwnerState = { orientation: 'horizontal' };
  const rootProps = mergeSlotProps<'div'>(
    { className: `${menuDivider} ${menuDividerClasses.root}` },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return (
    <BaseMenu.Separator
      {...rootProps}
      role="separator"
      orientation="horizontal"
      aria-orientation="horizontal"
      tabIndex={undefined}
      data-md3-menu-divider=""
      render={(primitiveProps) =>
        createSlotElement(slots?.root ?? 'div', {
          ...primitiveProps,
          'role': 'separator',
          'aria-orientation': 'horizontal',
          'data-orientation': 'horizontal',
          'tabIndex': undefined,
          'data-md3-menu-divider': '',
        })
      }
    />
  );
}

registerSlotComponent(MenuDivider);
