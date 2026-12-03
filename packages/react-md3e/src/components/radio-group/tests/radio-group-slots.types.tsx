import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { RadioGroup } from '../radio-group.component';
import type { RadioGroupProps, RadioGroupSlots, RadioGroupSlotProps } from '../radio-group.types';

function CustomRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: RadioGroupSlots = { root: CustomRoot };
export const slotProps: RadioGroupSlotProps = {
  root: (state) => ({
    'id': 'cabin',
    'dir': state.row ? 'rtl' : 'ltr',
    'className': state.disabled ? 'disabled' : 'enabled',
    'ref': createRef<HTMLDivElement>(),
    'aria-label': 'Cabin',
    'data-configured-value': state.value ?? state.defaultValue,
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
};
export const composition = (
  <RadioGroup value={null} defaultValue="economy" name="cabin" form="booking" row slots={slots} slotProps={slotProps} />
);
// @ts-expect-error Native styling belongs in slotProps.root.
export const invalidClassName: RadioGroupProps = { className: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const invalidRef: RadioGroupProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native IDs belong in slotProps.root.
export const invalidId: RadioGroupProps = { id: 'legacy' };
// @ts-expect-error Direction belongs in slotProps.root.
export const invalidDir: RadioGroupProps = { dir: 'rtl' };
// @ts-expect-error Generic native events belong in slotProps.root.
export const invalidEvent: RadioGroupProps = { onKeyDown: () => {} };
// @ts-expect-error Raw ARIA belongs in slotProps.root.
export const invalidAria: RadioGroupProps = { 'aria-label': 'Cabin' };
// @ts-expect-error The group owns its children.
export const invalidChildren: RadioGroupSlotProps = { root: { children: 'Replaced' } };
// @ts-expect-error Raw HTML cannot replace group contents.
export const invalidHtml: RadioGroupSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Replaced' } } };
// @ts-expect-error There are no interior group slots in this anatomy.
export const invalidSlot: RadioGroupSlots = { input: 'input' };
