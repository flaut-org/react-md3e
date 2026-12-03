import { MenuItemControl } from '../menu-item-control/menu-item-control.component';
import type { MenuItemProps } from '../menu.types';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';

export function MenuItem(props: MenuItemProps) {
  return <MenuItemControl {...props} kind="action" />;
}

registerSlotComponent(MenuItem, 'root');
