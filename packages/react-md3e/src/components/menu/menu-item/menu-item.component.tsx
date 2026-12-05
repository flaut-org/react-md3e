import { MenuItemControl } from '../menu-item-control/menu-item-control.component';
import type { MenuItemProps } from '../menu.types';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { menuItemClasses } from './menu-item.classes';
import { menuItemAction } from './menu-item.styles';

const classNames = { ...menuItemClasses, root: `${menuItemAction} ${menuItemClasses.root}` };

export function MenuItem(props: MenuItemProps) {
  return <MenuItemControl {...props} kind="action" classNames={classNames} />;
}

registerSlotComponent(MenuItem, 'root');
