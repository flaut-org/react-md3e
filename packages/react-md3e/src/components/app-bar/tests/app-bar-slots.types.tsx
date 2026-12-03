import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { AppBar } from '../app-bar.component';
import type { AppBarOwnerState, AppBarProps, AppBarSlotProps, AppBarSlots } from '../app-bar.types';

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
