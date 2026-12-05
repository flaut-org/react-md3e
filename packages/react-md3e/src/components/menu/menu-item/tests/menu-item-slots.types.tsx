import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuItem } from '../menu-item.component';
import { menuItemClasses } from '../menu-item.classes';
import type { MenuItemClassKey } from '../menu-item.classes';
import { menuItemTokens } from '../menu-item.tokens';
import type { MenuItemTokenKey } from '../menu-item.tokens';
import type {
  MenuItemBaseProps,
  MenuItemOwnerState,
  MenuItemProps,
  MenuItemSlotProps,
  MenuItemSlots,
} from '../../menu.types';

export const actionClass: MenuItemClassKey = 'labelContainer';
export const actionToken: MenuItemTokenKey = 'disabledLabelColor';
export const customized = (
  <MenuItem
    slotProps={{
      root: {
        className: menuItemClasses.root,
        style: { [menuItemTokens.fontSize]: '18px', [menuItemTokens.selectedLabelColor]: 'rebeccapurple' },
      },
    }}
  >
    Customized command
  </MenuItem>
);

// @ts-expect-error The literal token map is readonly.
menuItemTokens.fontSize = '--md-comp-menu-item-other-size';
// @ts-expect-error The literal semantic map is readonly.
menuItemClasses.labelContainer = 'application-label';
// @ts-expect-error Base UI highlight state remains primitive-owned rather than a public class key.
export const privateHighlight: MenuItemClassKey = 'highlighted';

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
} satisfies MenuItemSlots;

export const slotProps = {
  root: (state: MenuItemOwnerState) => ({
    'id': 'save-command',
    'ref': createRef<HTMLAnchorElement>(),
    'dir': 'rtl',
    'className': 'command',
    'style': { marginInlineStart: state.selected ? 8 : 0 },
    'aria-label': 'Save',
    'data-disabled': state.disabled,
    'data-close': state.closeOnClick,
    'data-ripple': state.disableRipple,
    'onPointerDown': (event) => event.currentTarget.focus(),
  }),
  content: { 'ref': createRef<HTMLSpanElement>(), 'data-testid': 'command-content' },
  leadingIcon: { 'ref': createRef<HTMLSpanElement>(), 'aria-hidden': true },
  label: { id: 'command-label', ref: createRef<HTMLSpanElement>() },
  supportingText: { id: 'command-description' },
  trailing: { title: 'Keyboard shortcut' },
} satisfies MenuItemSlotProps;

export const action = (
  <MenuItem
    href="/documents"
    target="_blank"
    rel="noopener"
    download="document.txt"
    selected
    disabled={false}
    disableRipple
    closeOnClick={false}
    textValue="Save"
    leading="☆"
    trailing="⌘S"
    supportingText="Save the current document"
    slots={slots}
    slotProps={slotProps}
    onClick={(event) => {
      event.preventDefault();

      return false;
    }}
  >
    Save
  </MenuItem>
);

// @ts-expect-error Native classes belong to root.
export const nativeClass: MenuItemProps = { className: 'legacy' };
// @ts-expect-error Native styles belong to root.
export const nativeStyle = <MenuItem style={{ color: 'red' }}>Save</MenuItem>;
// @ts-expect-error Native refs belong to root.
export const nativeRef = <MenuItem ref={createRef<HTMLElement>()}>Save</MenuItem>;
// @ts-expect-error Native ids belong to root.
export const nativeId = <MenuItem id="save">Save</MenuItem>;
// @ts-expect-error Native direction belongs to root.
export const nativeDirection = <MenuItem dir="rtl">Save</MenuItem>;
// @ts-expect-error Generic events belong to root; onClick is an explicit behavior callback.
export const nativeEvent = <MenuItem onKeyDown={() => {}}>Save</MenuItem>;
// @ts-expect-error ARIA props belong to the corresponding native slot.
export const nativeAria: MenuItemProps = { 'aria-label': 'Save' };
// @ts-expect-error The shared public own contract does not inherit DOM attributes.
export const nativeBase: MenuItemBaseProps = { title: 'Save' };
// @ts-expect-error The item owns its content.
export const slotChildren: MenuItemSlotProps = { label: { children: 'Replace' } };
// @ts-expect-error Slot props cannot replace component-owned inner HTML.
export const unsafeContent: MenuItemSlotProps = { content: { dangerouslySetInnerHTML: { __html: 'Replace' } } };
// @ts-expect-error href is an explicit own navigation feature.
export const nativeHref: MenuItemSlotProps = { root: { href: '/documents' } };
// @ts-expect-error A transition adapter is not implemented.
export const unsupportedSlot: MenuItemSlots = { transition: 'span' };
// @ts-expect-error Base UI interaction state is private.
export const privateState: MenuItemSlotProps = { root: (state) => ({ title: String(state.highlighted) }) };
