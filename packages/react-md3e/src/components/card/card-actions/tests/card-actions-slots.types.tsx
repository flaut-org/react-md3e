import { createRef } from 'react';
import { CardActions } from '../card-actions.component';
import type { CardActionsProps, CardActionsSlotProps, CardActionsSlots } from '../card-actions.types';

export const slots: CardActionsSlots = { root: 'section' };
export const slotProps: CardActionsSlotProps = {
  root: (state) => ({
    'className': state.disableSpacing ? 'compact-actions' : 'spaced-actions',
    'data-has-content': state.children !== undefined,
    'style': { paddingInline: 24 },
    'dir': 'rtl',
    'id': 'trip-actions',
    'aria-label': 'Trip actions',
    'ref': createRef<HTMLDivElement>(),
    'onClick': (event) => event.currentTarget.dataset,
  }),
};
export const composition = (
  <CardActions disableSpacing slots={slots} slotProps={slotProps}>
    Actions
  </CardActions>
);
// @ts-expect-error Native className belongs in slotProps.root.
export const topLevelClass: CardActionsProps = { className: 'legacy' };
// @ts-expect-error Native id belongs in slotProps.root.
export const topLevelId: CardActionsProps = { id: 'legacy' };
// @ts-expect-error Native style belongs in slotProps.root.
export const topLevelStyle: CardActionsProps = { style: { padding: 20 } };
// @ts-expect-error Native handlers belong in slotProps.root.
export const topLevelClick: CardActionsProps = { onClick: () => {} };
// @ts-expect-error Native refs belong in slotProps.root.
export const topLevelRef: CardActionsProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native ARIA belongs in slotProps.root.
export const topLevelAria: CardActionsProps = { 'aria-label': 'Legacy' };
// @ts-expect-error Slot content stays owned by CardActions.
export const replacedChildren: CardActionsSlotProps = { root: { children: 'Replacement' } };
// @ts-expect-error Raw HTML cannot replace owned content.
export const unsafeContent: CardActionsSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Replacement' } } };
// @ts-expect-error No separate action item slot exists in this passive container.
export const absentPart: CardActionsSlots = { action: 'button' };
