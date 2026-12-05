import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { navigationBarClasses, navigationBarTokens } from '..';
import type { NavigationBarClassKey, NavigationBarTokenKey } from '..';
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
  'className': navigationBarClasses.root,
  'style': { [navigationBarTokens.minHeight]: '72px', '--authored-navigation-spacing': 2 },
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

export const classKey: NavigationBarClassKey = 'iconPositionAuto';
export const tokenKey: NavigationBarTokenKey = 'indicatorHeight';
export const literalClass: 'md3e-NavigationBar-items' = navigationBarClasses.items;
export const literalToken: '--md-comp-navigation-bar-min-height' = navigationBarTokens.minHeight;
// @ts-expect-error The semantic class map is readonly.
navigationBarClasses.root = 'other';
// @ts-expect-error The token map is readonly.
navigationBarTokens.minHeight = '--other';
// @ts-expect-error Browser focus is CSS-owned, not a mirrored render-state class.
export const unsupportedClass: NavigationBarClassKey = 'focused';
// @ts-expect-error Tokens expose controls, not arbitrary styling identifiers.
export const unsupportedToken: NavigationBarTokenKey = 'arbitrary';
// @ts-expect-error Slot styles keep ordinary React property validation with custom properties.
export const misspelledStyle: NavigationBarSlotProps = { root: { ...namedRoot, style: { minHeigth: '72px' } } };
