import { MenuItemControl } from '../menu-item-control/menu-item-control.component';
import type { MenuRadioItemProps } from '../menu.types';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';

export function MenuRadioItem(props: MenuRadioItemProps) {
  return <MenuItemControl {...props} kind="radio" />;
}

registerSlotComponent(MenuRadioItem);
