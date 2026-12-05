import { createRef } from 'react';
import { navigationDrawerClasses, navigationDrawerTokens } from '..';
import type { NavigationDrawerClassKey, NavigationDrawerTokenKey } from '..';
import { NavigationDrawer } from '../navigation-drawer.component';
import { Button } from '../../button/button.component';
import type {
  NavigationDrawerOwnerState,
  NavigationDrawerPaperSlotProps,
  NavigationDrawerProps,
  NavigationDrawerRootSlotProps,
  NavigationDrawerSlotProps,
  NavigationDrawerSlots,
} from '../navigation-drawer.types';

export const root: NavigationDrawerRootSlotProps = {
  'aria-labelledby': 'drawer-heading',
  'dir': 'rtl',
  'ref': createRef<HTMLElement>(),
  'data-testid': 'drawer',
  'onKeyDown': (event) => event.currentTarget.focus(),
  'className': navigationDrawerClasses.root,
  'style': { [navigationDrawerTokens.itemMinHeight]: '64px', '--consumer-drawer-spacing': 2 },
};
export const slots: NavigationDrawerSlots = {
  root: 'aside',
  header: 'header',
  items: 'section',
  footer: 'footer',
  portal: 'div',
  backdrop: 'div',
  viewport: 'div',
  paper: 'article',
  content: 'section',
};
export const paper: NavigationDrawerPaperSlotProps = {
  id: 'drawer-dialog',
  style: { maxInlineSize: '90vw', [navigationDrawerTokens.width]: '320px' },
  ref: createRef<HTMLDivElement>(),
};
export const slotProps: NavigationDrawerSlotProps = {
  root: (state: NavigationDrawerOwnerState) => ({ ...root, 'data-variant': state.variant }),
  header: { title: 'Destinations' },
  items: { style: { gap: 8 } },
  footer: { 'data-footer': true },
  portal: (state) => ({ 'data-initial-open': state.defaultOpen }),
  backdrop: { 'data-testid': 'scrim' },
  viewport: { dir: 'rtl' },
  paper,
  content: { ref: createRef<HTMLDivElement>() },
  trigger: { id: 'toggle-drawer', onClick: (event) => event.currentTarget.focus() },
};
export const standard = (
  <NavigationDrawer
    variant="standard"
    slots={slots}
    slotProps={slotProps}
    header="Mail"
    footer="Settings"
    defaultValue="inbox"
  >
    Destinations
  </NavigationDrawer>
);
export const modal = (
  <NavigationDrawer
    slots={slots}
    slotProps={slotProps}
    trigger={<Button>Open navigation</Button>}
    defaultOpen
    keepMounted
    disableEscapeKeyDown
    disableSwipe
    initialFocus={createRef<HTMLButtonElement>()}
    finalFocus={false}
    onChange={(event, value) => {
      event.preventDefault();

      return value !== 'locked';
    }}
    onClose={(_event, reason) => reason !== 'swipe'}
  />
);

// @ts-expect-error All variants need a named navigation root.
export const missingRoot: NavigationDrawerProps = {};
// @ts-expect-error Native name is required in the root object.
export const unnamedRoot: NavigationDrawerRootSlotProps = { id: 'drawer' };
// @ts-expect-error A root callback must return an accessible name.
export const unnamedCallback: NavigationDrawerSlotProps = { root: () => ({ id: 'drawer' }) };
// @ts-expect-error Native attributes belong in slotProps.root.
export const nativeId: NavigationDrawerProps = { slotProps, id: 'drawer' };
// @ts-expect-error Native direction belongs in slotProps.root.
export const nativeDirection: NavigationDrawerProps = { slotProps, dir: 'rtl' };
// @ts-expect-error Native classes belong in slotProps.root.
export const nativeClass: NavigationDrawerProps = { slotProps, className: 'drawer' };
// @ts-expect-error Native style belongs in slotProps.root.
export const nativeStyle: NavigationDrawerProps = { slotProps, style: { padding: 8 } };
// @ts-expect-error Native refs belong in slotProps.root.
export const nativeRef: NavigationDrawerProps = { slotProps, ref: createRef<HTMLElement>() };
// @ts-expect-error Generic DOM events belong in native slots.
export const nativeHandler: NavigationDrawerProps = { slotProps, onClick: () => undefined };
// @ts-expect-error Native accessible name belongs in slotProps.root.
export const nativeName: NavigationDrawerProps = { slotProps, 'aria-label': 'Mail' };
// @ts-expect-error No native catch-all or data index exists.
export const nativeData: NavigationDrawerProps = { slotProps, 'data-test': true };
// @ts-expect-error Root retains navigation semantics.
export const invalidRootRole: NavigationDrawerRootSlotProps = { ...root, role: 'presentation' };
// @ts-expect-error Actual popup retains dialog semantics.
export const invalidPaperRole: NavigationDrawerPaperSlotProps = { role: 'presentation' };
// @ts-expect-error Dialog accessible name comes from the named landmark.
export const invalidPaperName: NavigationDrawerPaperSlotProps = { 'aria-label': 'Other' };
// @ts-expect-error CSS owns motion; there is no transition wrapper.
export const phantomTransition: NavigationDrawerSlots = { transition: 'div' };
// @ts-expect-error Standard nav has no separate docked host.
export const phantomDocked: NavigationDrawerSlots = { docked: 'div' };
// @ts-expect-error Use own trigger element for replacement.
export const phantomTrigger: NavigationDrawerSlots = { trigger: 'button' };
// @ts-expect-error Owned children cannot be replaced through slots.
export const injectedContent: NavigationDrawerSlotProps = { root, items: { children: 'Other' } };
// @ts-expect-error Standard mode has no modal open state.
export const invalidStandard: NavigationDrawerProps = { variant: 'standard', slotProps, open: true };

type Assert<Condition extends true> = Condition;
type NativeKeys = 'id' | 'dir' | 'className' | 'style' | 'ref' | 'onClick' | 'aria-label' | 'aria-labelledby';
export type OwnPropsOnly = Assert<Extract<keyof NavigationDrawerProps, NativeKeys> extends never ? true : false>;

export const classKey: NavigationDrawerClassKey = 'trigger';
export const tokenKey: NavigationDrawerTokenKey = 'modalShape';
export const literalClass: 'md3e-NavigationDrawer-paper' = navigationDrawerClasses.paper;
export const literalToken: '--md-comp-navigation-drawer-width' = navigationDrawerTokens.width;
// @ts-expect-error Stable semantic class maps are readonly.
navigationDrawerClasses.root = 'other';
// @ts-expect-error Public design token maps are readonly.
navigationDrawerTokens.width = '--other';
// @ts-expect-error Focus remains owned by native CSS state.
export const unsupportedClass: NavigationDrawerClassKey = 'focused';
// @ts-expect-error Design controls are explicit keys, not arbitrary names.
export const unsupportedToken: NavigationDrawerTokenKey = 'arbitrary';
// @ts-expect-error Custom properties do not bypass ordinary native CSS property validation.
export const misspelledStyle: NavigationDrawerSlotProps = { root: { ...root, style: { minHeigth: '64px' } } };
