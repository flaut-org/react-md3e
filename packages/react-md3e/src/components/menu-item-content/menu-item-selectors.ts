import { autocompleteClasses } from '../autocomplete/autocomplete.classes';
import { menuCheckboxItemClasses } from '../menu/menu-checkbox-item/menu-checkbox-item.classes';
import { menuItemClasses } from '../menu/menu-item/menu-item.classes';
import { menuRadioItemClasses } from '../menu/menu-radio-item/menu-radio-item.classes';
import { menuSubmenuClasses } from '../menu/menu-submenu/menu-submenu.classes';

/** Build-time-only native row identity; portal anchors and focus guards are not visual rows. */
export const menuItemRoots = `:is(.${menuItemClasses.root}, .${menuCheckboxItemClasses.root}, .${menuRadioItemClasses.root}, .${menuSubmenuClasses.trigger}, .${autocompleteClasses.option})`;
