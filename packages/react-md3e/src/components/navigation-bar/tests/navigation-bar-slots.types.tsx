import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { NavigationBar } from '../navigation-bar.component';
import type {
  NavigationBarOwnerState,
  NavigationBarProps,
  NavigationBarRootSlotProps,
  NavigationBarSlotProps,
  NavigationBarSlots,
} from '../navigation-bar.types';

function ForwardedNavigation(props: ComponentPropsWithRef<'nav'>) {
  return <nav {...props} />;
}

export const slots: NavigationBarSlots = { root: ForwardedNavigation, items: 'section' };
export const namedRoot: NavigationBarRootSlotProps = {
  'aria-labelledby': 'destinations',
  'id': 'primary',
  'dir': 'rtl',
  'ref': createRef<HTMLElement>(),
  'onPointerDown': (event) => event.currentTarget.focus(),
};
export const slotProps: NavigationBarSlotProps = {
  root: (state: NavigationBarOwnerState) => ({
    ...namedRoot,
    'data-variant': state.variant,
    'data-position': state.position,
    'data-configured-selection': state.value ?? state.defaultValue ?? undefined,
  }),
  items: (state) => ({
    className: 'items',
    style: { gap: state.iconPosition === 'start' ? 8 : 4 },
    ref: createRef<HTMLDivElement>(),
  }),
};
export const navigation = (
  <NavigationBar
    slots={slots}
    slotProps={slotProps}
    defaultValue="home"
    onChange={(event, nextValue) => {
      event.preventDefault();

      return nextValue !== 'locked';
    }}
  >
    Destinations
  </NavigationBar>
);

// @ts-expect-error The actual root requires an accessible landmark name.
export const missingRoot: NavigationBarProps = {};
// @ts-expect-error A root's native attrs cannot omit its accessible name.
export const unnamedRoot: NavigationBarRootSlotProps = { id: 'primary' };
// @ts-expect-error The callback must return a named root too.
export const unnamedCallback: NavigationBarSlotProps = { root: () => ({ id: 'primary' }) };
// @ts-expect-error Generic native props belong to the root slot.
export const nativeTop: NavigationBarProps = { slotProps, id: 'primary' };
// @ts-expect-error Native refs belong to the root slot.
export const refTop: NavigationBarProps = { slotProps, ref: createRef<HTMLElement>() };
// @ts-expect-error Roles remain navigation semantics rather than an optional consumer override.
export const wrongRole: NavigationBarRootSlotProps = { 'aria-label': 'Primary', 'role': 'tablist' };
// @ts-expect-error NavigationItem owns its label; the bar has no phantom label slot.
export const phantomLabel: NavigationBarSlots = { label: 'span' };
// @ts-expect-error Bar does not add header/footer features from other navigation layouts.
export const phantomHeader: NavigationBarSlots = { header: 'header' };
// @ts-expect-error Slot props cannot replace component-owned children.
export const injectedItems: NavigationBarSlotProps = { root: namedRoot, items: { children: 'Other' } };
// @ts-expect-error Raw HTML cannot replace the navigation content.
export const injectedHtml: NavigationBarSlotProps = { root: { ...namedRoot, dangerouslySetInnerHTML: { __html: '' } } };

type Assert<Condition extends true> = Condition;
type NativeKeys = 'className' | 'style' | 'ref' | 'id' | 'dir' | 'onClick' | 'aria-label' | 'aria-labelledby';
export type OwnPropsOnly = Assert<Extract<keyof NavigationBarProps, NativeKeys> extends never ? true : false>;
