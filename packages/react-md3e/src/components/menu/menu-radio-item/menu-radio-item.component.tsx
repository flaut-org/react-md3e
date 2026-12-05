import { MenuItemControl } from '../menu-item-control/menu-item-control.component';
import type { MenuRadioItemProps } from '../menu.types';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { menuRadioItemClasses } from './menu-radio-item.classes';
import { menuRadioItem } from './menu-radio-item.styles';

const classNames = { ...menuRadioItemClasses, root: `${menuRadioItem} ${menuRadioItemClasses.root}` };

export function MenuRadioItem(props: MenuRadioItemProps) {
  return <MenuItemControl {...props} kind="radio" classNames={classNames} />;
}

registerSlotComponent(MenuRadioItem, 'root');
