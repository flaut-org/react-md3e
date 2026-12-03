import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuSubmenu } from '../menu-submenu.component';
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
  list: { className: 'formats', style: { minWidth: 200 } },
  trigger: {
    id: 'export-trigger',
    ref: createRef<HTMLDivElement>(),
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
