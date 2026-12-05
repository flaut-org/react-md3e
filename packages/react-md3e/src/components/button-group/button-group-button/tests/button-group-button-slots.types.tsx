import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ButtonGroupButton } from '../button-group-button.component';
import { buttonGroupButtonClasses } from '../button-group-button.classes';
import type { ButtonGroupButtonClassKey } from '../button-group-button.classes';
import { buttonGroupButtonTokens } from '../button-group-button.tokens';
import type { ButtonGroupButtonTokenKey } from '../button-group-button.tokens';
import { buttonTokens } from '../../../button/button.tokens';
import type {
  ButtonGroupButtonOwnerState,
  ButtonGroupButtonProps,
  ButtonGroupButtonSlotProps,
  ButtonGroupButtonSlots,
} from '../../button-group.types';

function ForwardingButton(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

export const slots: ButtonGroupButtonSlots = {
  root: ForwardingButton,
  startIcon: 'i',
  endIcon: 'i',
  label: 'strong',
  loadingIndicator: 'span',
};
export const slotProps: ButtonGroupButtonSlotProps = {
  root: (state) => {
    const value: string = state.value;
    const selected: boolean | undefined = state.selected;
    const disabled: boolean = state.disabled;
    const mode: 'single' | 'multiple' | 'none' = state.selectionMode;

    return {
      'id': value,
      'className': mode,
      'style': { opacity: disabled ? 0.4 : 1 },
      'ref': createRef<HTMLButtonElement>(),
      'dir': 'rtl',
      'type': 'button',
      'name': 'appearance',
      'aria-label': value,
      'data-selected-copy': selected,
      'onClick': (event) => event.currentTarget.focus(),
    };
  },
  startIcon: { ref: createRef<HTMLSpanElement>(), title: 'Start icon' },
  endIcon: (state) => ({ 'data-value-copy': state.value }),
  label: { className: 'content' },
  loadingIndicator: (state) => ({ 'data-loading-copy': state.loading }),
};
export const composed = (
  <ButtonGroupButton value="light" loading slots={slots} slotProps={slotProps}>
    Light
  </ButtonGroupButton>
);
export const ownState: ButtonGroupButtonOwnerState = {
  value: 'light',
  selectionMode: 'single',
  variant: 'tonal',
  size: 'small',
  shape: 'round',
  disabled: false,
  loading: false,
  fullWidth: false,
  disableRipple: false,
  selected: true,
};

export const classKey: ButtonGroupButtonClassKey = 'root';
export const delegatedSkin: ButtonGroupButtonSlotProps = {
  root: { className: buttonGroupButtonClasses.root, style: { [buttonTokens.height]: '64px' } },
};
type AssertNever<Value extends never> = Value;
export type NoIndependentTokens = AssertNever<ButtonGroupButtonTokenKey>;

// @ts-expect-error The class map remains readonly.
buttonGroupButtonClasses.root = 'consumer-root';
// @ts-expect-error Transparent children have no independent height token; use buttonTokens.
buttonGroupButtonTokens.height = '--md-comp-button-group-button-height';

// @ts-expect-error Every child retains a required unique string value.
export const missingValue: ButtonGroupButtonProps = {};
// @ts-expect-error Group values are strings rather than arbitrary MUI object values.
export const objectValue: ButtonGroupButtonProps = { value: {} };
// @ts-expect-error Group context owns appearance.
export const variant: ButtonGroupButtonProps = { value: 'light', variant: 'filled' };
// @ts-expect-error Group context owns size.
export const size: ButtonGroupButtonProps = { value: 'light', size: 'large' };
// @ts-expect-error Group selection owns selected.
export const selected: ButtonGroupButtonProps = { value: 'light', selected: true };
// @ts-expect-error A grouped action is not a navigation component.
export const href: ButtonGroupButtonProps = { value: 'light', href: '/' };
// @ts-expect-error Root replacement uses slots.root.
export const component: ButtonGroupButtonProps = { value: 'light', component: 'button' };
// @ts-expect-error Generic native click handling belongs to slotProps.root.
export const click: ButtonGroupButtonProps = { value: 'light', onClick: () => {} };
// @ts-expect-error Native classes belong to slotProps.root.
export const className: ButtonGroupButtonProps = { value: 'light', className: 'legacy' };
// @ts-expect-error Native style belongs to slotProps.root.
export const style: ButtonGroupButtonProps = { value: 'light', style: { opacity: 0.4 } };
// @ts-expect-error Native IDs belong to slotProps.root.
export const id: ButtonGroupButtonProps = { value: 'light', id: 'legacy' };
// @ts-expect-error Native direction belongs to slotProps.root.
export const direction: ButtonGroupButtonProps = { value: 'light', dir: 'rtl' };
// @ts-expect-error Native refs belong to slotProps.root.
export const ref: ButtonGroupButtonProps = { value: 'light', ref: createRef<HTMLButtonElement>() };
// @ts-expect-error Native form button type belongs to slotProps.root.
export const type: ButtonGroupButtonProps = { value: 'light', type: 'button' };
// @ts-expect-error No catch-all native ARIA inheritance is exposed.
export const aria: ButtonGroupButtonProps = { 'value': 'light', 'aria-label': 'Light' };
// @ts-expect-error No catch-all native data-attribute index is exposed.
export const data: ButtonGroupButtonProps = { 'value': 'light', 'data-testid': 'light' };
// @ts-expect-error MUI grouped is styling of this component, not a wrapper slot.
export const grouped: ButtonGroupButtonSlots = { grouped: 'span' };
// @ts-expect-error Component content is not a native slot override.
export const slotChildren: ButtonGroupButtonSlotProps = { root: { children: 'Override' } };
// @ts-expect-error Native slots cannot inject raw HTML.
export const rawHtml: ButtonGroupButtonSlotProps = { label: { dangerouslySetInnerHTML: { __html: 'Override' } } };
