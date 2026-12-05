import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Switch } from '../switch.component';
import { switchClasses, switchTokens } from '..';
import type { SwitchClassKey, SwitchTokenKey } from '..';
import type { SwitchInputSlotProps, SwitchOwnerState, SwitchProps, SwitchSlots } from '../switch.types';

function ForwardingSpan(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

export const slots = {
  root: ForwardingSpan,
  switchBase: ForwardingSpan,
  thumb: ForwardingSpan,
  track: ForwardingSpan,
} satisfies SwitchSlots;

export const input = {
  id: 'notifications-input',
  ref: createRef<HTMLInputElement>(),
  name: 'notifications',
  value: 'yes',
  form: 'preferences',
  required: true,
  disabled: false,
  readOnly: false,
} satisfies SwitchInputSlotProps;

export const example = (
  <Switch
    slots={slots}
    slotProps={{
      input,
      root: (state: SwitchOwnerState) => ({
        'ref': createRef<HTMLSpanElement>(),
        'aria-label': 'Notifications',
        'className': state.checked ? 'checked' : 'unchecked',
        'data-disabled': state.disabled,
        'style': {
          cursor: state.readOnly ? 'default' : 'pointer',
          [switchTokens.trackColor]: 'rebeccapurple',
          [switchTokens.thumbColor]: 'white',
          [switchTokens.iconSize]: '12px',
        },
        'onKeyDown': (event) => event.currentTarget.focus(),
      }),
      switchBase: (state) => ({ 'data-icon': state.hasIcon, 'ref': createRef<HTMLSpanElement>() }),
      thumb: (state) => ({ title: String(state.required), ref: createRef<HTMLSpanElement>() }),
      track: (state) => ({ 'data-ripple': !state.disableRipple, 'ref': createRef<HTMLSpanElement>() }),
    }}
  />
);

// @ts-expect-error Native root refs belong to slotProps.root.
export const topRef = <Switch ref={createRef<HTMLSpanElement>()} />;
// @ts-expect-error Native ids belong to the intended root/input slot.
export const topId = <Switch id="notifications" />;
// @ts-expect-error Native direction belongs to slotProps.root.
export const topDir = <Switch dir="rtl" />;
// @ts-expect-error Native classes belong to slotProps.root.
export const topClass = <Switch className="notifications" />;
// @ts-expect-error Native inline styles belong to slotProps.root.
export const topStyle = <Switch style={{ opacity: 0.5 }} />;
// @ts-expect-error Generic events belong to slotProps.root.
export const topEvent = <Switch onClick={() => {}} />;
// @ts-expect-error Top-level props intentionally exclude raw ARIA attributes.
export const topAria = { 'aria-label': 'Notifications' } satisfies SwitchProps;
// @ts-expect-error Native data attributes belong to the intended slot.
export const topData = { 'data-testid': 'notifications' } satisfies SwitchProps;
// @ts-expect-error Switch owns slot content.
export const slotChildren = <Switch slotProps={{ thumb: { children: 'Notifications' } }} />;
// @ts-expect-error Switch owns slot markup.
export const slotHtml = <Switch slotProps={{ track: { dangerouslySetInnerHTML: { __html: 'track' } } }} />;
// @ts-expect-error Base UI does not expose its hidden native input as a replaceable slot.
export const inputReplacement = <Switch slots={{ input: 'input' }} />;
// @ts-expect-error Only actually supported native input routes are public.
export const inputClass = <Switch slotProps={{ input: { className: 'native-input' } }} />;
// @ts-expect-error Native input events cannot be installed through Base UI Switch 1.9.
export const inputEvent = <Switch slotProps={{ input: { onChange: () => {} } }} />;
// @ts-expect-error Input props are deliberately static; callbacks on visual parts see actual Base UI state.
export const inputCallback = <Switch slotProps={{ input: () => ({ id: 'notifications' }) }} />;
// @ts-expect-error Checked state is an own component feature.
export const inputChecked = <Switch slotProps={{ input: { checked: true } }} />;
// @ts-expect-error Native input value routing retains Switch's explicit string value contract.
export const numericInputValue = <Switch slotProps={{ input: { value: 42 } }} />;

export const nativeClassKey: SwitchClassKey = 'thumb';
export const inheritedTokenKey: SwitchTokenKey = 'disabledCheckedThumbColor';
// @ts-expect-error Stable maps expose readonly literal members.
switchClasses.thumb = 'consumer-thumb';
// @ts-expect-error Token maps expose readonly literal members.
switchTokens.thumbColor = '--consumer-thumb';
