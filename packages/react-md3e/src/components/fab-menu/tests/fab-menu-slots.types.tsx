import { createRef } from 'react';
import { FabMenu } from '../fab-menu.component';
import type { FabMenuProps, FabMenuSlots, FabMenuSlotProps } from '../fab-menu.types';
import { fabMenuClasses, fabMenuTokens } from '..';
import type { FabMenuClassKey, FabMenuTokenKey } from '..';

const children = (
  <>
    <span>Document</span>
    <span>Folder</span>
  </>
);

export const slots: FabMenuSlots = {
  root: 'section',
  fab: 'button',
  icons: 'span',
  icon: 'span',
  openIcon: 'svg',
  portal: 'div',
  backdrop: 'div',
  positioner: 'div',
  actions: 'div',
  paper: 'div',
  list: 'div',
};
export const slotProps: FabMenuSlotProps = {
  root: (state) => ({ 'data-open': state.open, 'id': 'fab-menu', 'ref': createRef<HTMLDivElement>() }),
  fab: (state) => ({
    title: state.label,
    disableRipple: state.disabled,
    ref: createRef<HTMLButtonElement>(),
    onClick: (event) => event.currentTarget.focus(),
  }),
  icons: { ref: createRef<HTMLSpanElement>() },
  icon: (state) => ({ 'data-color': state.color }),
  openIcon: { ref: createRef<SVGSVGElement>(), strokeWidth: 2 },
  portal: (state) => ({ 'data-count': state.itemCount }),
  backdrop: { 'data-testid': 'backdrop' },
  positioner: { id: 'positioner' },
  actions: { 'aria-label': 'Actions' },
  paper: { ref: createRef<HTMLDivElement>() },
  list: { 'aria-describedby': 'help' },
};
export const composition = (
  <FabMenu label="Create" icon="+" slots={slots} slotProps={slotProps}>
    {children}
  </FabMenu>
);
export const legacy = (
  <FabMenu
    label="Create"
    icon="+"
    fabProps={{ ref: createRef<HTMLButtonElement>(), disableRipple: true }}
    menuProps={{ slotProps: { paper: { 'aria-label': 'Commands' } } }}
  >
    {children}
  </FabMenu>
);
// @ts-expect-error Native attributes belong to root slots.
export const nativeId: FabMenuProps = { children, label: 'Create', icon: '+', id: 'legacy' };
// @ts-expect-error Native refs belong to the actual slot.
export const nativeRef: FabMenuProps = { children, label: 'Create', icon: '+', ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native styles belong to root slots.
export const nativeStyle: FabMenuProps = { children, label: 'Create', icon: '+', style: { margin: 1 } };
// @ts-expect-error Native events belong to root slots.
export const nativeEvent: FabMenuProps = { children, label: 'Create', icon: '+', onKeyDown: () => {} };
// @ts-expect-error No generic string index exists on own props.
export const nativeData: FabMenuProps = { children, 'label': 'Create', 'icon': '+', 'data-id': 'legacy' };
// @ts-expect-error The toggle relationship is component-owned.
export const toggleSemantics: FabMenuSlotProps = { fab: { 'aria-expanded': true } };
// @ts-expect-error No RTG-compatible transition exists.
export const transition: FabMenuSlots = { transition: 'div' };
// @ts-expect-error The component owns icon contents.
export const replacedContents: FabMenuSlotProps = { icon: { children: 'Other' } };

export const customization: FabMenuSlotProps = {
  root: { className: fabMenuClasses.root, style: { [fabMenuTokens.reservedSize]: '72px' } },
  fab: { style: { [fabMenuTokens.openContainerSize]: '48px', [fabMenuTokens.openIconSize]: '20px' } },
  actions: { style: { [fabMenuTokens.actionsGap]: '8px', [fabMenuTokens.actionsFilter]: 'none' } },
};
export const tokenKey: FabMenuTokenKey = 'openContainerColor';
export const classKey: FabMenuClassKey = 'actions';
// @ts-expect-error Class maps are readonly.
fabMenuClasses.open = 'changed';
// @ts-expect-error Token maps are readonly.
fabMenuTokens.openColor = '--changed';
// @ts-expect-error Only documented token keys are public.
export const unknownToken: FabMenuTokenKey = 'runtimeStyle';
// @ts-expect-error Native CSS misspellings remain rejected alongside token values.
export const misspelledStyle: FabMenuSlotProps = { root: { style: { paddng: 4 } } };
