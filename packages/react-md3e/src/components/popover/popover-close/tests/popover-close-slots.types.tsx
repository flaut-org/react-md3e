import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { PopoverClose } from '../popover-close.component';
import type { PopoverCloseProps, PopoverCloseSlots, PopoverCloseSlotProps } from '../popover-close.types';
import { popoverCloseClasses } from '../popover-close.classes';
import type { PopoverCloseClassKey } from '../popover-close.classes';
import { popoverCloseTokens } from '../popover-close.tokens';
import type { PopoverCloseTokenKey } from '../popover-close.tokens';
import { buttonTokens } from '../../../button/button.tokens';

export const rootClass: 'md3e-PopoverClose-root' = popoverCloseClasses.root;
export const classKey: PopoverCloseClassKey = 'loadingIndicator';
export const noIndependentSkin: Readonly<Record<PopoverCloseTokenKey, string>> = popoverCloseTokens;
type AssertNever<Value extends never> = Value;
export type NoPopoverCloseToken = AssertNever<PopoverCloseTokenKey>;
export const buttonAppearance: PopoverCloseSlotProps = {
  root: { style: { [buttonTokens.labelFontSize]: '1.125rem' }, className: popoverCloseClasses.root },
};

// @ts-expect-error Transparent close behavior does not invent independent design controls.
export const unsupportedToken: PopoverCloseTokenKey = 'containerColor';
// @ts-expect-error Finite appearance states are delegated to Button rather than duplicate close classes.
export const unsupportedClass: PopoverCloseClassKey = 'filled';

function NativeButton(props: ComponentPropsWithRef<'button'>) {
  return <button {...props} type="button" />;
}

export const slots: PopoverCloseSlots = {
  root: NativeButton,
  label: 'span',
  startIcon: 'i',
  endIcon: 'i',
  loadingIndicator: 'span',
};
export const slotProps: PopoverCloseSlotProps = {
  root: (state) => ({
    'aria-label': state.loading ? 'Closing' : 'Close options',
    'className': `variant-${state.variant}`,
    'type': 'button',
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.preventDefault(),
    'data-close': true,
  }),
  label: (state) => ({ title: state.disabled ? 'Unavailable' : 'Available' }),
  startIcon: { className: 'leading-close-icon' },
  endIcon: { className: 'trailing-close-icon' },
  loadingIndicator: { ref: createRef<HTMLSpanElement>() },
};
export const composition = (
  <PopoverClose slots={slots} slotProps={slotProps}>
    Done
  </PopoverClose>
);
export const link = (
  <PopoverClose component="a" href="/done" slotProps={{ root: { target: '_blank' } }}>
    Done
  </PopoverClose>
);

// @ts-expect-error Generic native classes belong in root slot props.
export const nativeClass: PopoverCloseProps = { className: 'legacy' };
// @ts-expect-error Native root IDs belong in root slot props.
export const nativeId: PopoverCloseProps = { id: 'legacy' };
// @ts-expect-error Native events belong in root slot props.
export const nativeClick: PopoverCloseProps = { onClick: () => {} };
// @ts-expect-error Native root refs belong in root slot props.
export const nativeRef: PopoverCloseProps = { ref: createRef<HTMLButtonElement>() };
// @ts-expect-error Native ARIA naming belongs in root slot props.
export const nativeAria: PopoverCloseProps = { 'aria-label': 'Legacy close' };
// @ts-expect-error Native data fields do not create a catch-all own prop interface.
export const nativeData: PopoverCloseProps = { 'data-close': true };
// @ts-expect-error Contents remain component owned.
export const replacedLabel: PopoverCloseSlotProps = { label: { children: 'Other' } };
// @ts-expect-error No inert transition slot is added to the close control.
export const unsupportedSlot: PopoverCloseSlots = { transition: 'div' };

// @ts-expect-error MD3 text actions do not support selected toggle state.
export const invalidTextSelection: PopoverCloseProps = { variant: 'text', selected: true };
