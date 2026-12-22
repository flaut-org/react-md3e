import { autocompleteClasses } from '../autocomplete/autocomplete.classes';
import { menuCheckboxItemClasses } from '../menu/menu-checkbox-item/menu-checkbox-item.classes';
import { menuItemClasses } from '../menu/menu-item/menu-item.classes';
import { menuRadioItemClasses } from '../menu/menu-radio-item/menu-radio-item.classes';
import { menuSubmenuClasses } from '../menu/menu-submenu/menu-submenu.classes';

export const menuItemFocus = '&:focus-visible, &[data-focus-visible], &:focus:where([data-md3-menu-keyboard] *)';

/** Build-time-only native row identity; portal anchors and focus guards are not visual rows. */
export const menuItemRoots = `:is(.${menuItemClasses.root}, .${menuCheckboxItemClasses.root}, .${menuRadioItemClasses.root}, .${menuSubmenuClasses.trigger}, .${autocompleteClasses.option})`;

export const menuItemRows =
  `:where(.${menuItemClasses.content}, .${menuCheckboxItemClasses.content}, .${menuRadioItemClasses.content})` as const;
export const menuItemText =
  `:where(.${menuItemClasses.text}, .${menuCheckboxItemClasses.text}, .${menuRadioItemClasses.text})` as const;
export const menuItemTrailing =
  `:where(.${menuItemClasses.trailingContainer}, .${menuCheckboxItemClasses.trailingContainer}, .${menuRadioItemClasses.trailingContainer})` as const;
