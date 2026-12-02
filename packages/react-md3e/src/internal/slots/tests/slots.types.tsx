import type { SlotProps, SlotPropsMap, Slots } from '../slots.types';

interface Elements {
  readonly root: 'div';
  readonly input: 'input';
}

export const slots = { root: 'section', input: 'input' } satisfies Slots<Elements>;
export const props = {
  root: { 'dir': 'rtl', 'data-count': 3 },
  input: { type: 'email', required: true, onChange: (event) => event.currentTarget.value },
} satisfies SlotPropsMap<Elements>;

// @ts-expect-error Native props follow the default element for each named slot.
export const invalidRoot: SlotProps<'div'> = { href: '/home' };
// @ts-expect-error Slot content belongs to its component.
export const invalidChildren: SlotProps<'div'> = { children: 'Override' };
// @ts-expect-error Raw HTML cannot replace component-owned content.
export const invalidHtml: SlotProps<'div'> = { dangerouslySetInnerHTML: { __html: 'Override' } };
// @ts-expect-error Only declared semantic slot names are accepted.
export const invalidSlot: Slots<Elements> = { div: 'div' };
