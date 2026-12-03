import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Dialog } from '../dialog.component';
import type { DialogOwnerState, DialogProps, DialogSlotProps, DialogSlots } from '../dialog.types';

function ForwardingPaper(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots = { root: 'div', backdrop: 'div', container: 'div', paper: ForwardingPaper } satisfies DialogSlots;
export const slotProps = {
  root: { 'id': 'modal-root', 'data-testid': 'modal-root', 'ref': createRef<HTMLDivElement>() },
  backdrop: { className: 'scrim' },
  container: { dir: 'rtl' },
  paper: (ownerState: DialogOwnerState) => ({
    'title': ownerState.open ? 'Open surface' : 'Closed surface',
    'data-full-screen': ownerState.fullScreen,
    'ref': createRef<HTMLDivElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
} satisfies DialogSlotProps;
export const example = (
  <Dialog open slots={slots} slotProps={slotProps}>
    Content
  </Dialog>
);
export const validNative: DialogProps = {
  open: true,
  slotProps: { paper: { className: 'surface', ref: createRef<HTMLDivElement>() } },
};

// @ts-expect-error Native classes belong to the corresponding slot.
export const invalidTopLevelClass: DialogProps = { open: true, className: 'legacy' };
// @ts-expect-error Native refs belong to the corresponding slot.
export const invalidTopLevelRef = <Dialog open ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Native event handlers belong to the corresponding slot.
export const invalidTopLevelEvent = <Dialog open onClick={() => {}} />;

// @ts-expect-error The paper slot is a div-compatible surface.
export const invalidPaper: DialogSlotProps = { paper: { href: '/collection' } };
// @ts-expect-error Children belong to Dialog rather than to a slot-prop object.
export const invalidChildren: DialogSlotProps = { paper: { children: 'Override' } };
// @ts-expect-error A transition lifecycle adapter is deliberately not advertised.
export const invalidTransition: DialogSlots = { transition: 'div' };
// @ts-expect-error Base UI details do not become public ownerState.
export const invalidState: DialogSlotProps = { paper: (state) => ({ title: state.transitionStatus }) };
// @ts-expect-error Native slot refs retain their actual div type.
export const invalidRef: DialogSlotProps = { root: { ref: createRef<SVGSVGElement>() } };
