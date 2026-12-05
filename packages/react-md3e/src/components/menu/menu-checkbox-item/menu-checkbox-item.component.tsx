import { MenuItemControl } from '../menu-item-control/menu-item-control.component';
import type { MenuCheckboxItemProps } from '../menu.types';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { menuCheckboxItemClasses } from './menu-checkbox-item.classes';
import { menuCheckboxItem } from './menu-checkbox-item.styles';

const classNames = { ...menuCheckboxItemClasses, root: `${menuCheckboxItem} ${menuCheckboxItemClasses.root}` };

export function MenuCheckboxItem(props: MenuCheckboxItemProps) {
  return <MenuItemControl {...props} kind="checkbox" classNames={classNames} />;
}

registerSlotComponent(MenuCheckboxItem, 'root');
