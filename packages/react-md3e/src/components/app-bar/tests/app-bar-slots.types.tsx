import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { AppBar } from '../app-bar.component';
import type { AppBarOwnerState, AppBarProps, AppBarSlotProps, AppBarSlots } from '../app-bar.types';
import { appBarClasses, appBarTokens } from '..';
import type { AppBarClassKey, AppBarTokenKey } from '..';

function ForwardedHeader(props: ComponentPropsWithRef<'header'>) {
  return <header {...props} />;
}

export const slots: AppBarSlots = {
  root: ForwardedHeader,
  navigationIcon: 'aside',
  actions: 'section',
  title: 'h1',
  subtitle: 'p',
};

export const slotProps: AppBarSlotProps = {
  root: (state) => ({
    'id': `${state.variant}-${state.scrollBehavior}`,
    'dir': 'rtl',
    'aria-label': state.position,
    'data-subtitle': state.hasSubtitle,
    'ref': createRef<HTMLElement>(),
    'onPointerDown': (event) => event.currentTarget.focus(),
  }),
  title: { className: 'title', style: { margin: 0 }, ref: createRef<HTMLDivElement>() },
  subtitle: (state: AppBarOwnerState) => ({ 'data-scrolled': state.scrolled }),
  navigationIcon: { title: 'Navigation' },
  actions: { 'aria-label': 'Actions' },
};

export const bar = <AppBar title="Library" slots={slots} slotProps={slotProps} scrollBehavior="pinned" />;
export const customizedBar = (
  <AppBar
    title="Collection"
    slotProps={{
      root: { className: 'custom-header', style: { [appBarTokens.titleFontSize]: '1.5rem' } },
      title: { className: appBarClasses.title },
    }}
  />
);
export const exactRootClass: 'md3e-AppBar-root' = appBarClasses.root;
export const exactTitleToken: '--md-comp-app-bar-title-font-size' = appBarTokens.titleFontSize;
export const semanticClassKey: AppBarClassKey = 'scrollFrame';
export const designTokenKey: AppBarTokenKey = 'containerHeight';

// @ts-expect-error Semantic classes are readonly public identifiers.
appBarClasses.root = 'replacement';
// @ts-expect-error Component tokens are readonly public identifiers.
appBarTokens.titleFontSize = '--replacement';
// @ts-expect-error Unknown CSS properties do not become accepted through custom-property support.
export const invalidSlotStyle: AppBarSlotProps = { root: { style: { fontSzie: '1.5rem' } } };

// @ts-expect-error Native attributes are nested under a named slot.
export const oldNative: AppBarProps = { id: 'root' };
// @ts-expect-error Native styles are nested under a named slot.
export const oldStyle: AppBarProps = { style: { color: 'red' } };
// @ts-expect-error The native ref targets the actual header slot.
export const oldRef: AppBarProps = { ref: createRef<HTMLElement>() };
// @ts-expect-error The static AppBar does not invent a transition slot.
export const nonexistent: AppBarSlots = { transition: 'div' };
// @ts-expect-error Title content belongs to the own title prop.
export const injected: AppBarSlotProps = { title: { children: 'Wrong' } };
// @ts-expect-error Raw HTML cannot replace component-owned content.
export const html: AppBarSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Wrong' } } };

type Assert<Condition extends true> = Condition;
type NativeKeys = 'className' | 'style' | 'ref' | 'id' | 'dir' | 'onClick' | 'aria-label';
export type OwnPropsOnly = Assert<Extract<keyof AppBarProps, NativeKeys> extends never ? true : false>;
