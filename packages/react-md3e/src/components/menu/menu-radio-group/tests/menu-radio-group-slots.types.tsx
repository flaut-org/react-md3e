import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { MenuRadioGroup } from '../menu-radio-group.component';
import type { MenuRadioGroupProps, MenuRadioGroupSlotProps, MenuRadioGroupSlots } from '../../menu.types';

function ForwardRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: MenuRadioGroupSlots = { root: ForwardRoot, label: 'div' };
export const slotProps: MenuRadioGroupSlotProps = {
  root: (state) => ({
    'id': state.value ?? 'unselected',
    'data-disabled': state.disabled,
    'aria-label': 'Options',
    'ref': createRef<HTMLDivElement>(),
    'onKeyDown': (event) => event.currentTarget.getAttribute('role'),
  }),
  label: (state) => ({ className: state.disabled ? 'locked' : 'available', ref: createRef<HTMLDivElement>() }),
};
export const group = (
  <MenuRadioGroup defaultValue="first" label="Options" slots={slots} slotProps={slotProps}>
    Children
  </MenuRadioGroup>
);
export const own: MenuRadioGroupProps = { label: 'Label', value: 'first', disabled: true, onChange: () => false };

// @ts-expect-error Native root ids belong in slotProps.root.
export const nativeId: MenuRadioGroupProps = { id: 'old' };
// @ts-expect-error Native class names belong in slotProps.root.
export const nativeClass: MenuRadioGroupProps = { className: 'old' };
// @ts-expect-error Root refs belong in slotProps.root.
export const nativeRef: MenuRadioGroupProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Generic native handlers belong in slotProps.root.
export const nativeKey: MenuRadioGroupProps = { onKeyDown: () => {} };
// @ts-expect-error Generic ARIA attributes belong in slotProps.root.
export const nativeName: MenuRadioGroupProps = { 'aria-label': 'old' };
// @ts-expect-error There is no native catch-all index at component level.
export const nativeData: MenuRadioGroupProps = { 'data-testid': 'old' };
// @ts-expect-error Selection values remain string-based.
export const numberValue: MenuRadioGroupProps = { value: 12 };
// @ts-expect-error Owner-rendered label content cannot be replaced through native props.
export const replacedChildren: MenuRadioGroupSlotProps = { label: { children: 'wrong' } };
// @ts-expect-error Raw HTML is not a slot-prop escape hatch.
export const rawHtml: MenuRadioGroupSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'wrong' } } };
// @ts-expect-error This group has no paper/transition part of its own.
export const missingSlot: MenuRadioGroupSlots = { paper: 'div' };
