import { createRef } from 'react';
import type { ComponentStyle } from '../../../../styles/component-style.types';
import { cardActionsClasses } from '../card-actions.classes';
import type { CardActionsClassKey } from '../card-actions.classes';
import { CardActions } from '../card-actions.component';
import { cardActionsTokens } from '../card-actions.tokens';
import type { CardActionsTokenKey } from '../card-actions.tokens';
import type { CardActionsProps, CardActionsSlotProps, CardActionsSlots } from '../card-actions.types';

export const slots: CardActionsSlots = { root: 'section' };
export const classKey: CardActionsClassKey = 'disableSpacing';
export const tokenKey: CardActionsTokenKey = 'justifyContent';
export const rootClass: 'md3e-CardActions-root' = cardActionsClasses.root;
export const gapToken: '--md-comp-card-actions-gap' = cardActionsTokens.gap;
export const actionStyle: ComponentStyle = {
  [cardActionsTokens.padding]: '12px 20px',
  [cardActionsTokens.gap]: '0.5rem',
  [cardActionsTokens.alignItems]: 'baseline',
  [cardActionsTokens.justifyContent]: 'space-between',
  paddingInline: 24,
};
export const slotProps: CardActionsSlotProps = {
  root: (state) => ({
    'className': state.disableSpacing ? 'compact-actions' : 'spaced-actions',
    'data-has-content': state.children !== undefined,
    'style': actionStyle,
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
// @ts-expect-error Stable class maps are readonly.
cardActionsClasses.root = 'consumer-actions';
// @ts-expect-error Token maps are readonly.
cardActionsTokens.gap = '--consumer-gap';
// @ts-expect-error Passive CardActions has no disabled state class.
export const unavailableClass: CardActionsClassKey = 'disabled';
// @ts-expect-error Only implemented design controls are exposed.
export const unconsumedToken: CardActionsTokenKey = 'color';
// @ts-expect-error Ordinary CSS property names remain checked.
export const misspelledStyle: ComponentStyle = { paddding: '12px' };
