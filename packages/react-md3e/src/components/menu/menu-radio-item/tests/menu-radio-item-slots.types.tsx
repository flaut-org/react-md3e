import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuRadioItem } from '../menu-radio-item.component';
import { menuRadioItemClasses, menuRadioItemTokens } from '../..';
import type { MenuRadioItemClassKey, MenuRadioItemTokenKey } from '../..';
import type {
  MenuRadioItemOwnerState,
  MenuRadioItemProps,
  MenuRadioItemSlotProps,
  MenuRadioItemSlots,
} from '../../menu.types';

export const radioClass: MenuRadioItemClassKey = 'supportingTextContainer';
export const radioToken: MenuRadioItemTokenKey = 'disabledLabelColor';
export const customized = (
  <MenuRadioItem
    value="customized"
    slotProps={{
      root: {
        className: menuRadioItemClasses.root,
        style: { [menuRadioItemTokens.fontSize]: '18px', [menuRadioItemTokens.checkedLabelColor]: 'purple' },
      },
    }}
  >
    Customized choice
  </MenuRadioItem>
);

// @ts-expect-error The semantic map is readonly.
menuRadioItemClasses.checked = 'application-checked';
// @ts-expect-error The token map is readonly.
menuRadioItemTokens.fontSize = '--md-comp-menu-radio-item-other-size';
// @ts-expect-error Highlight remains a primitive CSS input rather than a public state class.
export const privateHighlight: MenuRadioItemClassKey = 'highlighted';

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
} satisfies MenuRadioItemSlots;

export const slotProps = {
  root: (state: MenuRadioItemOwnerState) => ({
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
} satisfies MenuRadioItemSlotProps;

export const item = (
  <MenuRadioItem
    value="metric"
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
  >
    Details
  </MenuRadioItem>
);

// @ts-expect-error Native class names belong to root.
export const nativeClass: MenuRadioItemProps = { value: 'metric', className: 'legacy' };
// @ts-expect-error Native styles belong to root.
export const nativeStyle: MenuRadioItemProps = { value: 'metric', style: { color: 'red' } };
// @ts-expect-error Native refs belong to root.
export const nativeRef: MenuRadioItemProps = { value: 'metric', ref: createRef<HTMLElement>() };
// @ts-expect-error Native ids belong to root.
export const nativeId: MenuRadioItemProps = { value: 'metric', id: 'details' };
// @ts-expect-error Native direction belongs to root.
export const nativeDirection: MenuRadioItemProps = { value: 'metric', dir: 'rtl' };
// @ts-expect-error Generic events belong to root; onClick is intentional behavior.
export const nativeEvent: MenuRadioItemProps = { value: 'metric', onKeyDown: () => {} };
// @ts-expect-error Raw ARIA belongs to the corresponding native slot.
export const nativeAria: MenuRadioItemProps = { 'value': 'metric', 'aria-label': 'Details' };
// @ts-expect-error The radio menu item has no navigation API.
export const nativeHref: MenuRadioItemProps = { value: 'metric', href: '/details' };
// @ts-expect-error This menu item does not render a separate native radio input.
export const unsupportedInput: MenuRadioItemSlots = { input: 'input' };
// @ts-expect-error Item contents remain owned by the component.
export const slotChildren: MenuRadioItemSlotProps = { label: { children: 'Replace' } };
// @ts-expect-error Arbitrary inner HTML cannot replace component content.
export const unsafeHtml: MenuRadioItemSlotProps = { content: { dangerouslySetInnerHTML: { __html: 'Replace' } } };
// @ts-expect-error Base UI highlighted state is private.
export const privateState: MenuRadioItemSlotProps = { root: (state) => ({ title: String(state.highlighted) }) };
// @ts-expect-error Slot configuration is not part of owner state.
export const recursiveState: MenuRadioItemSlotProps = { label: (state) => ({ title: String(state.slotProps) }) };

// @ts-expect-error A radio item requires its group value.
export const missingValue = <MenuRadioItem>Details</MenuRadioItem>;
