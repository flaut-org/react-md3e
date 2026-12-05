import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Button } from '../../button/button.component';
import { Popover } from '../popover.component';
import type { PopoverOwnerState, PopoverProps, PopoverSlotProps, PopoverSlots } from '../popover.types';
import { popoverClasses, popoverTokens } from '..';
import type { PopoverClassKey, PopoverTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const paperClass: 'md3e-Popover-paper' = popoverClasses.paper;
export const paddingToken: '--md-comp-popover-padding' = popoverTokens.padding;
export const classKey: PopoverClassKey = 'matchAnchorWidth';
export const tokenKey: PopoverTokenKey = 'dismissFocusRingColor';
export const tokenStyle: ComponentStyle = {
  [popoverTokens.width]: '360px',
  [popoverTokens.padding]: '20px',
  [popoverTokens.zIndex]: 1500,
  borderRadius: '12px',
};

export const customized = (
  <Popover
    matchAnchorWidth
    disablePadding
    trigger={<Button>Customized options</Button>}
    slotProps={{
      root: { style: tokenStyle },
      paper: ({ disablePadding }) => ({
        'aria-label': 'Customized options',
        'className': popoverClasses.paper,
        'style': { [popoverTokens.padding]: disablePadding ? '8px' : '16px' },
      }),
    }}
  />
);

// @ts-expect-error Public semantic keys are finite; Base UI owns presence state.
export const unknownClass: PopoverClassKey = 'open';
// @ts-expect-error Only consumed design controls are exported.
export const unknownToken: PopoverTokenKey = 'unusedOffset';
// @ts-expect-error Public semantic classes are readonly literals.
popoverClasses.paper = 'generated-hash';
// @ts-expect-error Public custom property names are readonly literals.
popoverTokens.padding = '--other-padding';
// @ts-expect-error Native properties remain checked alongside CSS custom properties.
export const invalidTokenStyle: ComponentStyle = { paddding: '10px' };

function ForwardingPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots = {
  root: ForwardingPart,
  backdrop: ForwardingPart,
  positioner: 'div',
  paper: ForwardingPart,
  dismiss: 'button',
} satisfies PopoverSlots;

export const slotProps = {
  trigger: { 'id': 'slot-trigger', 'ref': createRef<HTMLButtonElement>(), 'data-trigger': true },
  root: { className: 'portal', ref: createRef<HTMLDivElement>() },
  backdrop: { 'data-backdrop': true, 'style': { backgroundColor: 'transparent' } },
  positioner: { 'data-testid': 'positioner', 'dir': 'rtl' },
  paper: (state: PopoverOwnerState) => ({
    'aria-label': 'Popover options',
    'ref': createRef<HTMLDivElement>(),
    'className': 'surface',
    'style': { minWidth: state.matchAnchorWidth ? 120 : 200 },
    'data-open': state.open,
    'onKeyDown': (event) => event.currentTarget.focus(),
  }),
  dismiss: { ref: createRef<HTMLButtonElement>(), title: 'Localized dismiss action' },
} satisfies PopoverSlotProps;

export const popover = (
  <Popover trigger={<Button>Open</Button>} slots={slots} slotProps={slotProps} placement="bottom-start">
    <button type="button">Interactive content</button>
  </Popover>
);

export const labelled = (
  <Popover trigger={<button type="button">Open</button>} slotProps={{ paper: { 'aria-labelledby': 'options-title' } }}>
    <h2 id="options-title">Options</h2>
  </Popover>
);
// @ts-expect-error The paper needs a label or labelledby even when supplied through a callback.
export const unnamed = <Popover trigger={<button type="button">Open</button>} slotProps={{ paper: () => ({}) }} />;
// @ts-expect-error Raw ARIA belongs in the paper slot.
export const rawAria: PopoverProps = { 'trigger': <Button>Open</Button>, slotProps, 'aria-label': 'Legacy' };
// @ts-expect-error Native classes belong in paper or the relevant explicit slot.
export const invalidClass: PopoverProps = { trigger: <Button>Open</Button>, slotProps, className: 'legacy' };
// @ts-expect-error Native style belongs in the relevant slot.
export const invalidStyle = <Popover trigger={<Button>Open</Button>} slotProps={slotProps} style={{ color: 'red' }} />;
export const invalidRef: PopoverProps = {
  trigger: <Button>Open</Button>,
  slotProps,
  // @ts-expect-error Native refs belong in paper or another explicit slot.
  ref: createRef<HTMLDivElement>(),
};
// @ts-expect-error Generic native events belong in the relevant slot.
export const invalidEvent = <Popover trigger={<Button>Open</Button>} slotProps={slotProps} onKeyDown={() => {}} />;
// @ts-expect-error Native IDs belong in the paper slot.
export const invalidId = <Popover trigger={<Button>Open</Button>} slotProps={slotProps} id="legacy" />;
// @ts-expect-error Native direction belongs in the paper or another explicit slot.
export const invalidDir = <Popover trigger={<Button>Open</Button>} slotProps={slotProps} dir="rtl" />;
// @ts-expect-error The trigger element is already its replacement API.
export const invalidTrigger: PopoverSlots = { trigger: 'button' };
// @ts-expect-error CSS/Base UI owns presence; no inert transition adapter is advertised.
export const invalidTransition: PopoverSlots = { transition: 'div' };
// @ts-expect-error The surface is div-compatible.
export const invalidPaper: PopoverSlotProps = { paper: { 'aria-label': 'Options', 'href': '/next' } };
// @ts-expect-error Component-owned dialog role cannot be overridden.
export const invalidRole: PopoverSlotProps = { paper: { 'aria-label': 'Options', 'role': 'menu' } };
// @ts-expect-error Slot content belongs to the component.
export const invalidChildren: PopoverSlotProps = { paper: { 'aria-label': 'Options', 'children': 'Override' } };
export const invalidTriggerRef: PopoverSlotProps = {
  paper: { 'aria-label': 'Options' },
  // @ts-expect-error The trigger ref is button-compatible.
  trigger: { ref: createRef<HTMLDivElement>() },
};
// @ts-expect-error Private presence status is not public owner state.
export const invalidOwnerState: PopoverSlotProps = { paper: (state) => ({ 'aria-label': state.transitionStatus }) };
