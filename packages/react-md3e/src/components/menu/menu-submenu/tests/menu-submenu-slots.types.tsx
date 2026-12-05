import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuSubmenu } from '../menu-submenu.component';
import { menuSubmenuClasses } from '../menu-submenu.classes';
import type { MenuSubmenuClassKey } from '../menu-submenu.classes';
import { menuSubmenuTokens } from '../menu-submenu.tokens';
import type { MenuSubmenuTokenKey } from '../menu-submenu.tokens';
import type { MenuSubmenuOwnerState, MenuSubmenuProps, MenuSubmenuSlotProps, MenuSubmenuSlots } from '../../menu.types';

function Trigger(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots = {
  root: 'section',
  backdrop: 'div',
  positioner: 'div',
  paper: 'div',
  list: 'div',
  trigger: Trigger,
  content: 'span',
  leadingIcon: 'span',
  label: 'strong',
  trailing: 'span',
  arrow: 'svg',
} satisfies MenuSubmenuSlots;

export const slotProps = {
  paper: (state: MenuSubmenuOwnerState) => ({
    'aria-label': 'Export formats',
    'dir': 'rtl',
    'ref': createRef<HTMLDivElement>(),
    'data-open': state.open,
    'data-disabled': state.disabled,
    'data-appearance': `${state.variant}:${state.density}:${state.layout}`,
    'data-position': `${state.offset}:${state.collisionPadding}:${state.positionMethod}`,
  }),
  list: { className: menuSubmenuClasses.list, style: { minWidth: 200 } },
  trigger: {
    id: 'export-trigger',
    ref: createRef<HTMLDivElement>(),
    style: { [menuSubmenuTokens.fontSize]: '18px', [menuSubmenuTokens.arrowSize]: '24px' },
    onKeyDown: (event) => event.currentTarget.focus(),
  },
  content: { 'data-testid': 'export-body' },
  leadingIcon: { title: 'Export icon' },
  label: { id: 'export-label' },
  trailing: { className: 'export-arrow-wrapper' },
  arrow: (state) => ({ 'ref': createRef<SVGSVGElement>(), 'data-open': state.open }),
} satisfies MenuSubmenuSlotProps;

export const submenu = (
  <MenuSubmenu label="Export" leading="☆" slots={slots} slotProps={slotProps}>
    PDF
  </MenuSubmenu>
);

export const nativeClassKey: MenuSubmenuClassKey = 'paper';
export const nativeStateKey: MenuSubmenuClassKey = 'disabled';
export const tokenKey: MenuSubmenuTokenKey = 'disabledTrailingColor';
// @ts-expect-error Class maps are readonly literal values.
menuSubmenuClasses.trigger = 'other-trigger';
// @ts-expect-error Token maps are readonly literal values.
menuSubmenuTokens.arrowSize = '--other-arrow-size';
// @ts-expect-error Open is primitive-owned; no speculative styling class is exported.
export const absentClass: MenuSubmenuClassKey = 'open';
// @ts-expect-error Popup geometry is delegated to Menu tokens, not a duplicate submenu token.
export const absentToken: MenuSubmenuTokenKey = 'maxWidth';
// @ts-expect-error Ordinary native style property names remain checked.
export const invalidStyle: MenuSubmenuSlotProps = { trigger: { style: { fontSzie: '18px' } } };

// @ts-expect-error Native popup classes belong in paper/list.
export const nativeClass: MenuSubmenuProps = { label: 'Export', className: 'legacy' };
// @ts-expect-error Native styles belong in paper/list.
export const nativeStyle: MenuSubmenuProps = { label: 'Export', style: { color: 'red' } };
// @ts-expect-error Native refs belong in paper/list or trigger.
export const nativeRef: MenuSubmenuProps = { label: 'Export', ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native IDs belong in a corresponding slot.
export const nativeId: MenuSubmenuProps = { label: 'Export', id: 'export' };
// @ts-expect-error Native ARIA belongs in a corresponding slot.
export const nativeAria: MenuSubmenuProps = { 'label': 'Export', 'aria-label': 'Export formats' };
// @ts-expect-error Generic native events belong in a corresponding slot.
export const nativeEvent: MenuSubmenuProps = { label: 'Export', onKeyDown: () => {} };
// @ts-expect-error Generic native direction belongs in a corresponding slot.
export const nativeDirection: MenuSubmenuProps = { label: 'Export', dir: 'rtl' };
// @ts-expect-error The submenu owns its label contents.
export const replacedChildren: MenuSubmenuSlotProps = { label: { children: 'Other label' } };
// @ts-expect-error The submenu owns its arrow contents.
export const unsafeContent: MenuSubmenuSlotProps = { arrow: { dangerouslySetInnerHTML: { __html: 'Other arrow' } } };
// @ts-expect-error There is no Grow-compatible transition adapter.
export const unsupportedTransition: MenuSubmenuSlots = { transition: 'div' };
// @ts-expect-error No supporting-text feature exists on this trigger.
export const absentSlot: MenuSubmenuSlots = { supportingText: 'span' };
// @ts-expect-error Base UI highlight state is private.
export const privateState: MenuSubmenuSlotProps = { trigger: (state) => ({ title: String(state.highlighted) }) };
