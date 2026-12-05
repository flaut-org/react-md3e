import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuCheckboxItem } from '../menu-checkbox-item.component';
import { menuCheckboxItemClasses } from '../menu-checkbox-item.classes';
import type { MenuCheckboxItemClassKey } from '../menu-checkbox-item.classes';
import { menuCheckboxItemTokens } from '../menu-checkbox-item.tokens';
import type { MenuCheckboxItemTokenKey } from '../menu-checkbox-item.tokens';
import type {
  MenuCheckboxItemOwnerState,
  MenuCheckboxItemProps,
  MenuCheckboxItemSlotProps,
  MenuCheckboxItemSlots,
} from '../../menu.types';

export const checkboxClass: MenuCheckboxItemClassKey = 'supportingTextContainer';
export const checkboxToken: MenuCheckboxItemTokenKey = 'disabledLabelColor';
export const customized = (
  <MenuCheckboxItem
    slotProps={{
      root: {
        className: menuCheckboxItemClasses.root,
        style: { [menuCheckboxItemTokens.fontSize]: '18px', [menuCheckboxItemTokens.checkedLabelColor]: 'purple' },
      },
    }}
  >
    Customized setting
  </MenuCheckboxItem>
);

// @ts-expect-error The semantic map is readonly.
menuCheckboxItemClasses.checked = 'application-checked';
// @ts-expect-error The token map is readonly.
menuCheckboxItemTokens.fontSize = '--md-comp-menu-checkbox-item-other-size';
// @ts-expect-error Highlight remains a primitive CSS input rather than a public state class.
export const privateHighlight: MenuCheckboxItemClassKey = 'highlighted';

function Root(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots = {
  root: Root,
  content: 'span',
  leadingIcon: 'span',
  label: 'strong',
  supportingText: 'span',
  trailing: 'span',
} satisfies MenuCheckboxItemSlots;

export const slotProps = {
  root: (state: MenuCheckboxItemOwnerState) => ({
    'id': 'show-details',
    'dir': 'rtl',
    'ref': createRef<HTMLElement>(),
    'className': 'setting',
    'style': { marginInlineStart: state.checked ? 8 : 0 },
    'aria-label': 'Show details',
    'data-disabled': state.disabled,
    'data-close': state.closeOnClick,
    'data-ripple': state.disableRipple,
    'onPointerDown': (event) => event.currentTarget.focus(),
  }),
  content: (state) => ({ 'ref': createRef<HTMLSpanElement>(), 'data-checked': state.checked }),
  leadingIcon: (state) => ({ 'ref': createRef<HTMLSpanElement>(), 'data-checked': state.checked }),
  label: (state) => ({ id: 'show-details-label', title: state.checked ? 'Enabled' : 'Disabled' }),
  supportingText: { id: 'show-details-description', ref: createRef<HTMLSpanElement>() },
  trailing: { title: 'Keyboard shortcut' },
} satisfies MenuCheckboxItemSlotProps;

export const item = (
  <MenuCheckboxItem
    checked={false}
    defaultChecked
    disabled={false}
    disableRipple
    closeOnClick={false}
    textValue="Details"
    leading="☆"
    trailing="⌘D"
    supportingText="Show detailed information"
    slots={slots}
    slotProps={slotProps}
    onClick={(event) => {
      event.preventDefault();

      return false;
    }}
    onChange={(event: Event, checked: boolean) => checked && event.defaultPrevented}
  >
    Details
  </MenuCheckboxItem>
);

// @ts-expect-error Native class names belong to root.
export const nativeClass: MenuCheckboxItemProps = { className: 'legacy' };
// @ts-expect-error Native styles belong to root.
export const nativeStyle = <MenuCheckboxItem style={{ color: 'red' }}>Details</MenuCheckboxItem>;
// @ts-expect-error Native refs belong to root.
export const nativeRef = <MenuCheckboxItem ref={createRef<HTMLElement>()}>Details</MenuCheckboxItem>;
// @ts-expect-error Native ids belong to root.
export const nativeId = <MenuCheckboxItem id="details">Details</MenuCheckboxItem>;
// @ts-expect-error Native direction belongs to root.
export const nativeDirection = <MenuCheckboxItem dir="rtl">Details</MenuCheckboxItem>;
// @ts-expect-error Generic events belong to root; onClick is intentional behavior.
export const nativeEvent = <MenuCheckboxItem onKeyDown={() => {}}>Details</MenuCheckboxItem>;
// @ts-expect-error Raw ARIA belongs to the corresponding native slot.
export const nativeAria: MenuCheckboxItemProps = { 'aria-label': 'Details' };
// @ts-expect-error The checkbox item has no navigation API.
export const nativeHref = <MenuCheckboxItem href="/details">Details</MenuCheckboxItem>;
// @ts-expect-error This menu item does not render a separate native checkbox input.
export const unsupportedInput: MenuCheckboxItemSlots = { input: 'input' };
// @ts-expect-error Item contents remain owned by the component.
export const slotChildren: MenuCheckboxItemSlotProps = { label: { children: 'Replace' } };
// @ts-expect-error Arbitrary inner HTML cannot replace component content.
export const unsafeHtml: MenuCheckboxItemSlotProps = { content: { dangerouslySetInnerHTML: { __html: 'Replace' } } };
// @ts-expect-error Base UI highlighted state is private.
export const privateState: MenuCheckboxItemSlotProps = { root: (state) => ({ title: String(state.highlighted) }) };
// @ts-expect-error Slot configuration is not part of owner state.
export const recursiveState: MenuCheckboxItemSlotProps = { label: (state) => ({ title: String(state.slotProps) }) };
