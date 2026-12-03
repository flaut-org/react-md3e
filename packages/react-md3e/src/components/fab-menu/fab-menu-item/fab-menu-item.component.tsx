import { MenuItem } from '../../menu/menu-item/menu-item.component';
import { registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { fabMenuItemSlots, fabMenuItemSlotProps } from './fab-menu-item-slots';
import type { FabMenuItemProps } from '../fab-menu.types';

export function FabMenuItem({ icon, children, slots = {}, slotProps = {}, ...props }: FabMenuItemProps) {
  return (
    <MenuItem
      {...props}
      leading={icon}
      slots={fabMenuItemSlots(slots)}
      slotProps={fabMenuItemSlotProps({ ...props, children, icon }, slotProps)}
    >
      {children}
    </MenuItem>
  );
}

registerSlotComponent(FabMenuItem);
