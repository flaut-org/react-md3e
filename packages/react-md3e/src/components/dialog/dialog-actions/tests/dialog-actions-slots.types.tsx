import { createRef } from 'react';
import { DialogActions } from '../dialog-actions.component';
import type { DialogActionsProps, DialogActionsSlotProps, DialogActionsSlots } from '../dialog-actions.types';

export const slots: DialogActionsSlots = { root: 'section' };
export const slotProps: DialogActionsSlotProps = {
  root: ({ children, stacked }) => ({
    'id': 'dialog-actions',
    'dir': 'rtl',
    'className': stacked ? 'vertical-actions' : 'horizontal-actions',
    'style': { gap: 12 },
    'aria-label': 'Dialog commands',
    'data-has-content': children !== undefined,
    'ref': createRef<HTMLDivElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
};
export const actions = (
  <DialogActions stacked slots={slots} slotProps={slotProps}>
    <button type="button">Cancel</button>
    <button type="button">Confirm</button>
  </DialogActions>
);
// @ts-expect-error Native styling belongs in slotProps.root.
export const topStyle: DialogActionsProps = { style: { gap: 12 } };
// @ts-expect-error Native className belongs in slotProps.root.
export const topClass: DialogActionsProps = { className: 'legacy' };
// @ts-expect-error Native IDs belong in slotProps.root.
export const topId: DialogActionsProps = { id: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const topRef: DialogActionsProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Generic native handlers belong in slotProps.root.
export const topHandler: DialogActionsProps = { onClick: () => {} };
// @ts-expect-error Native ARIA belongs in slotProps.root.
export const topAria: DialogActionsProps = { 'aria-label': 'legacy' };
// @ts-expect-error Only the actual root can be replaced.
export const unknownSlot: DialogActionsSlots = { action: 'button' };
// @ts-expect-error DialogActions owns its children.
export const overriddenChildren: DialogActionsSlotProps = { root: { children: 'override' } };
// @ts-expect-error Raw HTML cannot replace component-owned content.
export const rawHtml: DialogActionsSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'override' } } };
// @ts-expect-error MUI disableSpacing is not part of this existing MD3 layout contract.
export const unsupportedSpacing: DialogActionsProps = { disableSpacing: true };
