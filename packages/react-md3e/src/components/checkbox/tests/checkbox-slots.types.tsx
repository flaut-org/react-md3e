import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Checkbox } from '../checkbox.component';
import type { CheckboxProps, CheckboxSlotProps, CheckboxSlots } from '../checkbox.types';

function Root(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

export const slots: CheckboxSlots = { root: Root, indicator: 'span', ripple: 'span' };
export const slotProps: CheckboxSlotProps = {
  root: (state) => ({
    'id': 'visible-control',
    'aria-label': 'Travel updates',
    'data-checked': state.checked,
    'data-required': state.required,
    'data-readonly': state.readOnly,
    'className': state.error ? 'error-control' : 'control',
    'ref': createRef<HTMLSpanElement>(),
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
  indicator: (state) => ({
    'data-mixed': state.indeterminate,
    'className': state.disabled ? 'disabled-box' : 'box',
    'ref': createRef<HTMLSpanElement>(),
  }),
  ripple: (state) => ({ 'data-enabled': !state.disableRipple, 'ref': createRef<HTMLSpanElement>() }),
  input: {
    id: 'native-checkbox',
    name: 'updates',
    value: 'yes',
    form: 'preferences',
    required: true,
    disabled: false,
    readOnly: false,
    ref: createRef<HTMLInputElement>(),
  },
};
export const composition = <Checkbox slots={slots} slotProps={slotProps} />;
export const ownProps: CheckboxProps = {
  checked: false,
  defaultChecked: true,
  indeterminate: true,
  disabled: false,
  readOnly: true,
  required: true,
  error: true,
  disableRipple: true,
  name: 'updates',
  value: 'yes',
  form: 'preferences',
  inputRef: createRef<HTMLInputElement>(),
  onChange: (event, checked) => {
    event.preventDefault();

    return checked;
  },
  slots,
  slotProps,
};
// @ts-expect-error Native attributes belong in a slot.
export const topLevelId: CheckboxProps = { id: 'native' };
// @ts-expect-error Visible refs belong in slotProps.root.
export const topLevelRef: CheckboxProps = { ref: createRef<HTMLSpanElement>() };
// @ts-expect-error Native styles belong in slotProps.root.
export const topLevelStyle: CheckboxProps = { style: { color: 'red' } };
// @ts-expect-error Generic DOM handlers belong in slotProps.root.
export const topLevelClick: CheckboxProps = { onClick: () => {} };
// @ts-expect-error Raw ARIA is a native slot decoration.
export const topLevelAria: CheckboxProps = { 'aria-label': 'Updates' };
// @ts-expect-error No catch-all HTML/data props on the component.
export const topLevelData: CheckboxProps = { 'data-testid': 'updates' };
// @ts-expect-error Base UI owns the generated sibling input; there is no replaceable input slot.
export const inputReplacement: CheckboxSlots = { input: 'input' };
// @ts-expect-error Base UI's native input exposes only documented static routes.
export const inputCallback: CheckboxSlotProps = { input: () => ({ id: 'native' }) };
// @ts-expect-error Arbitrary native input props have no Base UI route.
export const inputClass: CheckboxSlotProps = { input: { className: 'native' } };
// @ts-expect-error Component-owned content cannot be replaced through slotProps.
export const slotChildren: CheckboxSlotProps = { root: { children: 'Label' } };
// @ts-expect-error Raw HTML cannot replace protected control anatomy.
export const slotHtml: CheckboxSlotProps = { indicator: { dangerouslySetInnerHTML: { __html: 'Label' } } };
