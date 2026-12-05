import { createRef } from 'react';
import { navigationRailClasses, navigationRailTokens } from '..';
import type { NavigationRailClassKey, NavigationRailTokenKey } from '..';
import { NavigationRail } from '../navigation-rail.component';
import { Button } from '../../button/button.component';
import type {
  NavigationRailOwnerState,
  NavigationRailPaperSlotProps,
  NavigationRailProps,
  NavigationRailRootSlotProps,
  NavigationRailSlotProps,
  NavigationRailSlots,
} from '../navigation-rail.types';

export const namedRoot: NavigationRailRootSlotProps = {
  'aria-labelledby': 'navigation-heading',
  'id': 'rail',
  'dir': 'rtl',
  'ref': createRef<HTMLElement>(),
  'onKeyDown': (event) => event.currentTarget.focus(),
  'className': navigationRailClasses.root,
  'style': { [navigationRailTokens.itemMinHeight]: '72px', '--consumer-rail-spacing': 2 },
};
export const slots: NavigationRailSlots = {
  root: 'aside',
  header: 'header',
  items: 'section',
  footer: 'footer',
  portal: 'div',
  backdrop: 'div',
  viewport: 'section',
  paper: 'article',
  content: 'div',
};
export const paper: NavigationRailPaperSlotProps = {
  id: 'dialog',
  style: { maxInlineSize: '90vw', [navigationRailTokens.expandedWidth]: '280px' },
  ref: createRef<HTMLDivElement>(),
};
export const slotProps: NavigationRailSlotProps = {
  root: (state: NavigationRailOwnerState) => ({ ...namedRoot, 'data-expanded': state.expanded }),
  header: (state) => ({ 'data-appearance': state.appearance }),
  items: { style: { gap: 8 }, onClick: (event) => event.currentTarget.focus() },
  footer: { ref: createRef<HTMLDivElement>() },
  portal: (state) => ({ 'data-variant': state.variant }),
  backdrop: { 'data-testid': 'scrim' },
  viewport: { dir: 'rtl' },
  paper,
  content: { 'aria-describedby': 'help' },
  trigger: { id: 'open-navigation', onClick: (event) => event.currentTarget.focus() },
};
export const standard = (
  <NavigationRail
    slots={slots}
    slotProps={slotProps}
    expanded
    alignment="center"
    indicator="fullWidth"
    header="Heading"
    footer="Footer"
    defaultValue="home"
    onChange={(event, value) => {
      event.preventDefault();

      return value !== 'locked';
    }}
  >
    Destinations
  </NavigationRail>
);
export const modal = (
  <NavigationRail
    variant="modal"
    slotProps={slotProps}
    trigger={<Button>Open navigation</Button>}
    defaultOpen
    keepMounted
    disableEscapeKeyDown
    disableSwipe
    initialFocus={createRef<HTMLElement>()}
    finalFocus={false}
    onClose={(_event, reason) => reason !== 'swipe'}
  />
);

// @ts-expect-error Every rail requires a named root slot.
export const missingRoot: NavigationRailProps = {};
// @ts-expect-error A native root must include the landmark name.
export const unnamedRoot: NavigationRailRootSlotProps = { id: 'rail' };
// @ts-expect-error A callback must return the landmark name too.
export const unnamedCallback: NavigationRailSlotProps = { root: () => ({ id: 'rail' }) };
// @ts-expect-error Native attributes belong to their slot.
export const nativeTop: NavigationRailProps = { slotProps, id: 'rail' };
// @ts-expect-error Native handlers belong to their slot.
export const handlerTop: NavigationRailProps = { slotProps, onClick: () => undefined };
// @ts-expect-error Native refs belong to their slot.
export const refTop: NavigationRailProps = { slotProps, ref: createRef<HTMLElement>() };
// @ts-expect-error The root owns navigation semantics.
export const invalidRole: NavigationRailRootSlotProps = { 'aria-label': 'Primary', 'role': 'tablist' };
// @ts-expect-error The actual paper always remains a dialog.
export const invalidPaperRole: NavigationRailPaperSlotProps = { role: 'presentation' };
// @ts-expect-error The dialog receives the landmark's required accessible name.
export const invalidPaperName: NavigationRailPaperSlotProps = { 'aria-label': 'Other' };
// @ts-expect-error No transition wrapper exists in the actual CSS-driven rail.
export const phantomTransition: NavigationRailSlots = { transition: 'div' };
// @ts-expect-error Trigger replacement is supplied by the own trigger element.
export const phantomTrigger: NavigationRailSlots = { trigger: 'button' };
// @ts-expect-error Slot props cannot replace component-owned children.
export const injectedItems: NavigationRailSlotProps = { root: namedRoot, items: { children: 'Other' } };
// @ts-expect-error Modal rail is always expanded and uses open/defaultOpen.
export const invalidModalExpansion: NavigationRailProps = { variant: 'modal', slotProps, expanded: true };
// @ts-expect-error Baseline rail has no modal appearance.
export const invalidBaselineModal: NavigationRailProps = { variant: 'modal', slotProps, appearance: 'baseline' };

type Assert<Condition extends true> = Condition;
type NativeKeys = 'id' | 'dir' | 'className' | 'style' | 'ref' | 'onClick' | 'aria-label' | 'aria-labelledby';
export type OwnPropsOnly = Assert<Extract<keyof NavigationRailProps, NativeKeys> extends never ? true : false>;

export const classKey: NavigationRailClassKey = 'indicatorFullWidth';
export const tokenKey: NavigationRailTokenKey = 'expandedWidth';
export const literalClass: 'md3e-NavigationRail-paper' = navigationRailClasses.paper;
export const literalToken: '--md-comp-navigation-rail-expanded-width' = navigationRailTokens.expandedWidth;
// @ts-expect-error Stable semantic classes are readonly.
navigationRailClasses.root = 'other';
// @ts-expect-error Public design tokens are readonly.
navigationRailTokens.expandedWidth = '--other';
// @ts-expect-error Browser focus remains CSS-owned, not mirrored render state.
export const unsupportedClass: NavigationRailClassKey = 'focused';
// @ts-expect-error Design tokens are explicit, not arbitrary style names.
export const unsupportedToken: NavigationRailTokenKey = 'arbitrary';
// @ts-expect-error Ordinary styles retain native property validation.
export const misspelledStyle: NavigationRailSlotProps = { root: { ...namedRoot, style: { minHeigth: '72px' } } };
