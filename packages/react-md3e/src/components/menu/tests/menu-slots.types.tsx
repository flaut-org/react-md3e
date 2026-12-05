import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Menu } from '../menu.component';
import type { MenuOwnerState, MenuProps, MenuSlotProps, MenuSlots } from '../menu.types';
import { menuClasses } from '../menu.classes';
import type { MenuClassKey } from '../menu.classes';
import { menuTokens } from '../menu.tokens';
import type { MenuTokenKey } from '../menu.tokens';

function ForwardingSurface(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots = {
  root: 'div',
  backdrop: 'div',
  positioner: 'div',
  paper: ForwardingSurface,
  list: ForwardingSurface,
} satisfies MenuSlots;

export const slotProps = {
  trigger: { 'id': 'commands-trigger', 'ref': createRef<HTMLButtonElement>(), 'data-trigger': true },
  root: { className: 'portal', ref: createRef<HTMLDivElement>() },
  backdrop: { style: { backgroundColor: 'transparent' } },
  positioner: { 'data-testid': 'positioner' },
  paper: (state: MenuOwnerState) => ({
    'dir': 'rtl',
    'ref': createRef<HTMLDivElement>(),
    'data-current-open': state.open,
    'style': { minWidth: state.variant === 'vibrant' ? 200 : 150 },
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
  list: { 'aria-label': 'Commands', 'id': 'commands', 'ref': createRef<HTMLDivElement>() },
} satisfies MenuSlotProps;

export const menu = (
  <Menu trigger={<button type="button">Open commands</button>} slots={slots} slotProps={slotProps}>
    Commands
  </Menu>
);

export const customization = {
  root: { style: { [menuTokens.zIndex]: 1500, [menuTokens.gap]: '6px' } },
  paper: { className: menuClasses.paper, style: { [menuTokens.containerShape]: '20px' } },
  trigger: { style: { [menuTokens.triggerOpenStateLayer]: 'none' } },
} satisfies MenuSlotProps;
export const classKey: MenuClassKey = 'layoutGrouped';
export const tokenKey: MenuTokenKey = 'groupedPadding';

// @ts-expect-error Stable class maps are readonly versioned identifiers.
menuClasses.paper = 'consumer-paper';
// @ts-expect-error Token maps are readonly versioned identifiers.
menuTokens.padding = '--consumer-padding';
// @ts-expect-error Undocumented speculative slots are not public classes.
export const invalidClassKey: MenuClassKey = 'transition';
// @ts-expect-error Public tokens describe actual Menu skin, not a runtime styling language.
export const invalidTokenKey: MenuTokenKey = 'sx';

// @ts-expect-error Generic native classes belong to the paper slot.
export const invalidClass: MenuProps = { trigger: <button type="button">Open</button>, className: 'legacy' };
// @ts-expect-error Generic native styles belong to the paper slot.
export const invalidStyle = <Menu trigger={<button type="button">Open</button>} style={{ color: 'red' }} />;
// @ts-expect-error Generic refs belong to paper; the trigger has its own ref slot.
export const invalidRef = <Menu trigger={<button type="button">Open</button>} ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Generic native handlers belong to the corresponding slot.
export const invalidEvent = <Menu trigger={<button type="button">Open</button>} onKeyDown={() => {}} />;
// @ts-expect-error Native ids belong to the paper slot.
export const invalidId = <Menu trigger={<button type="button">Open</button>} id="commands" />;
// @ts-expect-error Native direction belongs to the paper or list slot.
export const invalidDirection = <Menu trigger={<button type="button">Open</button>} dir="rtl" />;
// @ts-expect-error The existing trigger element is the trigger replacement API.
export const invalidTriggerSlot: MenuSlots = { trigger: 'button' };
// @ts-expect-error CSS/Base UI owns presence; no inert transition adapter is advertised.
export const invalidTransition: MenuSlots = { transition: 'div' };
// @ts-expect-error The popup is div-compatible.
export const invalidPaper: MenuSlotProps = { paper: { href: '/next' } };
// @ts-expect-error The trigger is button-compatible.
export const invalidTrigger: MenuSlotProps = { trigger: { ref: createRef<HTMLDivElement>() } };
// @ts-expect-error The component owns its children.
export const invalidChildren: MenuSlotProps = { list: { children: 'Override' } };
// @ts-expect-error Base UI transition details are not public owner state.
export const invalidOwnerState: MenuSlotProps = { paper: (state) => ({ title: state.transitionStatus }) };
