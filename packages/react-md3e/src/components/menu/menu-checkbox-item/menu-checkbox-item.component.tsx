import { MenuItemControl } from '../menu-item-control/menu-item-control.component';
import type { MenuCheckboxItemProps } from '../menu.types';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';

export function MenuCheckboxItem(props: MenuCheckboxItemProps) {
  return <MenuItemControl {...props} kind="checkbox" />;
}

registerSlotComponent(MenuCheckboxItem, 'root');
