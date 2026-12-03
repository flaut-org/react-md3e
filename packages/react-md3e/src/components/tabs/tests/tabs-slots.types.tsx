import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Tabs } from '../tabs.component';
import type { TabsOwnerState, TabsProps, TabsSlotProps, TabsSlots } from '../tabs.types';

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: TabsSlots = { root: ForwardingRoot };
export const slotProps: TabsSlotProps = {
  root: (state) => {
    const variant: 'primary' | 'secondary' = state.variant;
    const orientation: 'horizontal' = state.orientation;
    const supplied: string | number | null | undefined = state.value;

    return {
      'id': 'travel-tabs',
      'dir': 'rtl',
      'className': variant,
      'data-direction': orientation,
      'data-supplied-value': supplied ?? '',
      'style': { padding: 8 },
      'ref': createRef<HTMLDivElement>(),
      'onKeyDown': (event) => event.currentTarget.focus(),
    };
  },
};
export const composed = (
  <Tabs value={null} slots={slots} slotProps={slotProps}>
    Content
  </Tabs>
);
export const nativeRoot = <Tabs slots={{ root: 'section' }} slotProps={{ root: { 'aria-label': 'Travel views' } }} />;
export const configuration: TabsOwnerState = {
  variant: 'primary',
  value: undefined,
  defaultValue: 0,
  children: 'Content',
  onChange: undefined,
  orientation: 'horizontal',
};

// @ts-expect-error Generic native class names belong in slotProps.root.
export const topClassName: TabsProps = { className: 'legacy' };
// @ts-expect-error Generic native refs belong in slotProps.root.
export const topRef: TabsProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native direction belongs in slotProps.root.
export const topDirection: TabsProps = { dir: 'rtl' };
// @ts-expect-error Native events belong in slotProps.root.
export const topFocus: TabsProps = { onFocus: () => {} };
// @ts-expect-error Generic native IDs belong in slotProps.root.
export const topId: TabsProps = { id: 'legacy' };
// @ts-expect-error Native naming belongs in slotProps.root.
export const topAria: TabsProps = { 'aria-label': 'legacy' };
// @ts-expect-error No broad native data-attribute index is inherited.
export const topData: TabsProps = { 'data-testid': 'legacy' };
// @ts-expect-error Tabs does not support vertical MD3 layouts.
export const vertical: TabsProps = { orientation: 'vertical' };
// @ts-expect-error List anatomy belongs to the separate TabList component.
export const inertList: TabsSlots = { list: ForwardingRoot };
// @ts-expect-error The root cannot replace owner-rendered children.
export const content: TabsSlotProps = { root: { children: 'Override' } };
// @ts-expect-error The root cannot replace owned content with raw HTML.
export const rawHtml: TabsSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Override' } } };
