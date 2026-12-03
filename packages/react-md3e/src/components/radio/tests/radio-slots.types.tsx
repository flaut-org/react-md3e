import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Radio } from '../radio.component';
import type { RadioProps, RadioSlotProps, RadioSlots } from '../radio.types';

function NativeRoot(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

export const slots: RadioSlots = { root: NativeRoot, indicator: 'span', ripple: 'span' };
export const slotProps: RadioSlotProps = {
  root: (state) => ({
    'className': `radio-${state.value}-${state.checked}`,
    'aria-label': state.value,
    'data-effective': `${state.disabled}-${state.readOnly}-${state.required}`,
    'ref': createRef<HTMLSpanElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
  indicator: (state) => ({ 'data-checked': state.checked, 'data-error': state.error }),
  ripple: (state) => ({ 'data-disabled': state.disableRipple, 'ref': createRef<HTMLSpanElement>() }),
  input: { id: 'cabin-economy', ref: createRef<HTMLInputElement>(), required: true, disabled: false, readOnly: false },
};
export const composition = <Radio value="economy" slots={slots} slotProps={slotProps} />;
// @ts-expect-error Native className belongs to the root slot.
export const invalidClass: RadioProps = { value: 'economy', className: 'legacy' };
// @ts-expect-error Native visible root refs belong to the root slot.
export const invalidRef: RadioProps = { value: 'economy', ref: createRef<HTMLSpanElement>() };
// @ts-expect-error Native id belongs to a named slot.
export const invalidId: RadioProps = { value: 'economy', id: 'legacy' };
// @ts-expect-error Native ARIA belongs to the root slot.
export const invalidAria: RadioProps = { 'value': 'economy', 'aria-label': 'Legacy' };
// @ts-expect-error Generic native keyboard events belong to the root slot.
export const invalidEvent: RadioProps = { value: 'economy', onKeyDown: () => {} };
// @ts-expect-error Direction belongs to the root slot.
export const invalidDir: RadioProps = { value: 'economy', dir: 'rtl' };
// @ts-expect-error RadioGroup owns checked state.
export const invalidChecked: RadioProps = { value: 'economy', checked: true };
// @ts-expect-error RadioGroup owns selected-value changes.
export const invalidChange: RadioProps = { value: 'economy', onChange: () => {} };
// @ts-expect-error Base UI has no replaceable registered input part.
export const invalidInputReplacement: RadioSlots = { input: 'input' };
// @ts-expect-error Only supported static input routes are exposed.
export const invalidInputCallback: RadioSlotProps = { input: () => ({ id: 'native' }) };
// @ts-expect-error RadioGroup owns the shared native input name.
export const invalidInputName: RadioSlotProps = { input: { name: 'cabin' } };
// @ts-expect-error RadioGroup owns the shared form association.
export const invalidInputForm: RadioSlotProps = { input: { form: 'booking' } };
// @ts-expect-error Required own value is the selection identity; no inert duplicate input value.
export const invalidInputValue: RadioSlotProps = { input: { value: 'business' } };
// @ts-expect-error Input native events have no functional route through this Base UI input.
export const invalidInputEvent: RadioSlotProps = { input: { onChange: () => {} } };
// @ts-expect-error Decoration cannot replace indicator content.
export const invalidChildren: RadioSlotProps = { indicator: { children: 'Text' } };
// @ts-expect-error Raw HTML cannot replace owned slot content.
export const invalidRawHtml: RadioSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Text' } } };
